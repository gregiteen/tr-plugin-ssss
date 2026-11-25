import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { canonicalToolchain, scaffoldProject } from '../capability/index.mjs';
import installation from '../runtime/installation.cjs';

const cli = fileURLToPath(new URL('../cli.mjs', import.meta.url));

function workspace(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ssss-plugin-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  return root;
}

test('a full canonical project runs its conformance and preserves an occupied target', t => {
  const directory = path.join(workspace(t), 'app');
  const result = scaffoldProject({ directory, git: false });
  assert.equal(result.ok, true);
  assert.ok(result.files.includes('.gitignore'));
  assert.equal(result.files.length, installation.inspectSource().scaffoldFiles);
  const nodeModules = path.join(directory, 'node_modules', '@gregiteen');
  fs.mkdirSync(nodeModules, { recursive: true });
  fs.symlinkSync(canonicalToolchain().root, path.join(nodeModules, 'ssss-cli'), 'dir');
  const conformance = spawnSync(process.execPath, ['--test'], {
    cwd: directory, encoding: 'utf8', env: { PATH: '/nonexistent' }, timeout: 30000,
  });
  assert.equal(conformance.status, 0, conformance.stderr || conformance.stdout);
  assert.throws(() => scaffoldProject({ directory, git: false }), /empty directory/);
  assert.ok(fs.existsSync(path.join(directory, 'test/ssss-conformance.test.mjs')));
});

test('installation checks completeness, preserves a wrapper and repairs missing managed files', t => {
  const root = workspace(t);
  const brainDir = path.join(root, 'skills', 'total-recall');
  const skill = path.join(root, 'skills', 'ssss');
  fs.mkdirSync(skill, { recursive: true });
  const wrapper = '---\nname: ssss\n---\n\nRepository-specific guidance.\n';
  fs.writeFileSync(path.join(skill, 'SKILL.md'), wrapper);
  const report = installation.ensureInstallation({ brainDir });
  assert.equal(report.ok, true);
  const installedWrapper = fs.readFileSync(path.join(skill, 'SKILL.md'), 'utf8');
  assert.ok(installedWrapper.startsWith(wrapper));
  assert.match(installedWrapper, /core\/SKILL\.md/);
  assert.equal(installation.ensureInstallation({ brainDir }).ok, true);
  const missing = path.join(report.scaffold.path, 'test/ssss-conformance.test.mjs');
  fs.rmSync(missing);
  assert.equal(installation.inspectInstallation({ brainDir }).scaffold.ok, false);
  assert.throws(() => installation.ensureInstallation({ brainDir }), /Missing SSSS file/);
  assert.equal(installation.ensureInstallation({ brainDir, repair: true }).ok, true);
  fs.appendFileSync(missing, '\n// Local edit\n');
  assert.throws(() => installation.ensureInstallation({ brainDir, repair: true }), /SSSS file changed/);
  assert.match(fs.readFileSync(missing, 'utf8'), /Local edit/);
});

test('a template upgrade preserves independent skills and rejects a redirected destination', t => {
  const root = workspace(t);
  const brainDir = path.join(root, 'skills', 'total-recall');
  const report = installation.ensureInstallation({ brainDir });
  const receiptFile = path.join(report.scaffold.path, '.ssss-scaffold.json');
  const receipt = JSON.parse(fs.readFileSync(receiptFile, 'utf8'));
  fs.writeFileSync(receiptFile, JSON.stringify({ ...receipt, version: '0.0.1' }));
  assert.equal(installation.inspectInstallation({ brainDir }).ok, false);
  assert.equal(installation.ensureInstallation({ brainDir }).ok, true);
  assert.equal(JSON.parse(fs.readFileSync(receiptFile, 'utf8')).version, report.version);
  const otherBrain = path.join(root, 'other', 'total-recall');
  fs.mkdirSync(otherBrain, { recursive: true });
  fs.symlinkSync(path.dirname(report.scaffold.path), path.join(otherBrain, 'scaffolds'), 'dir');
  assert.throws(() => installation.ensureInstallation({ brainDir: otherBrain }), /Unsafe SSSS install directory/);
});

test('repair retains prior updater output and rejects unrelated changes', t => {
  const brainDir = path.join(workspace(t), 'skills', 'total-recall');
  const first = installation.ensureInstallation({ brainDir });
  const scaffold = first.scaffold.path;
  const packageFile = path.join(scaffold, 'package.json');
  const canonical = fs.readFileSync(packageFile, 'utf8');
  const repinned = JSON.parse(canonical);
  repinned.dependencies['@gregiteen/ssss-cli'] = first.version;
  fs.writeFileSync(packageFile, JSON.stringify(repinned, null, 2) + '\n');
  fs.writeFileSync(path.join(scaffold, 'package-lock.json'), '{}\n');
  fs.mkdirSync(path.join(scaffold, 'node_modules/.bin'), { recursive: true });
  fs.symlinkSync('../some-dependency/cli.js', path.join(scaffold, 'node_modules/.bin/ssss'));

  const unrelated = path.join(scaffold, 'README.md');
  const original = fs.readFileSync(unrelated, 'utf8');
  fs.appendFileSync(unrelated, '\nLocal notes.\n');
  assert.throws(() => installation.ensureInstallation({ brainDir, repair: true }), /SSSS file changed/);
  assert.match(fs.readFileSync(unrelated, 'utf8'), /Local notes/);
  fs.writeFileSync(unrelated, original);

  const fixed = installation.ensureInstallation({ brainDir, repair: true });
  assert.equal(fixed.ok, true);
  assert.equal(fs.readFileSync(packageFile, 'utf8'), canonical);
  assert.equal(fs.existsSync(path.join(scaffold, 'node_modules')), false);
  assert.equal(fs.existsSync(path.join(scaffold, 'package-lock.json')), false);
  assert.equal(JSON.parse(fs.readFileSync(path.join(fixed.recoveredFrom, 'package.json'), 'utf8'))
    .dependencies['@gregiteen/ssss-cli'], first.version);
  assert.equal(fs.readlinkSync(path.join(fixed.recoveredFrom, 'node_modules/.bin/ssss')), '../some-dependency/cli.js');
  assert.equal(installation.ensureInstallation({ brainDir }).recoveredFrom, undefined);
});

test('CLI rejects an invalid document and tampered registry despite a launched engine', t => {
  const cwd = workspace(t);
  const native = canonicalToolchain();
  const generated = spawnSync(process.execPath, [native.entry, 'registry', 'lock'], { cwd, encoding: 'utf8' });
  assert.equal(generated.status, 0, generated.stderr);
  const lock = JSON.parse(generated.stdout);
  fs.writeFileSync(path.join(cwd, 'lock.json'), generated.stdout);
  fs.writeFileSync(path.join(cwd, 'bad.md'), '---\ntype: rule\n---\nNo required fields.');
  const run = (...args) => spawnSync(process.execPath, [cli, ...args, '--json'], { cwd, encoding: 'utf8' });
  const good = run('registry', '--lock', 'lock.json');
  assert.equal(good.status, 0, good.stderr);
  assert.equal(JSON.parse(good.stdout).valid, true);
  fs.writeFileSync(path.join(cwd, 'lock.json'), JSON.stringify({ ...lock, integrity: 'wrong' }));
  const bad = run('registry', '--lock', 'lock.json');
  assert.equal(bad.status, 1);
  assert.equal(JSON.parse(bad.stdout).valid, false);
  const document = run('validate', '--file', 'bad.md');
  assert.equal(document.status, 1);
  assert.equal(JSON.parse(document.stdout).valid, false);
});

/** A complete skill somewhere else, the way an older layout linked one in. */
function otherSkill(root, name = 'elsewhere') {
  const brainDir = path.join(root, name, 'skills', 'total-recall');
  installation.ensureInstallation({ brainDir });
  return path.join(root, name, 'skills', 'ssss');
}

function linkAt(root, target, name = 'skills') {
  const link = path.join(root, name, 'ssss');
  fs.mkdirSync(path.dirname(link), { recursive: true });
  fs.symlinkSync(target, link, 'dir');
  return link;
}

const snapshot = dir => Object.fromEntries(fs.readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => { const file = path.join(entry.parentPath, entry.name); return [file, fs.readFileSync(file, 'utf8')]; }));

for (const repair of [false, true]) {
  const how = repair ? 'repair' : 'update';

  test(`${how} replaces a stale global link with a real folder and leaves its target alone`, t => {
    const root = workspace(t);
    const old = otherSkill(root);
    fs.appendFileSync(path.join(old, 'core/SKILL.md'), '\nAn older core.\n');
    fs.appendFileSync(path.join(old, 'SKILL.md'), '\nRepository-specific guidance.\n');
    const before = snapshot(old);
    const link = linkAt(root, old);
    const brainDir = path.join(root, 'skills', 'total-recall');
    const harness = path.join(root, 'harness', 'ssss');
    fs.mkdirSync(path.dirname(harness), { recursive: true });
    fs.symlinkSync(link, harness, 'dir');

    const report = installation.ensureInstallation({ brainDir, sharedBrainDir: brainDir, repair });

    assert.equal(report.ok, true);
    assert.deepEqual(report.replacedLink, { path: link, target: old });
    assert.equal(fs.lstatSync(link).isDirectory(), true, 'a real folder now');
    assert.deepEqual(snapshot(old), before, 'nothing was written through the link');
    assert.match(fs.readFileSync(path.join(link, 'SKILL.md'), 'utf8'), /Repository-specific guidance/);
    assert.doesNotMatch(fs.readFileSync(path.join(link, 'core/SKILL.md'), 'utf8'), /An older core/);
    assert.ok(fs.existsSync(path.join(harness, 'core/SKILL.md')), 'a harness link to it still resolves');

    const again = installation.ensureInstallation({ brainDir, sharedBrainDir: brainDir, repair });
    assert.equal(again.ok, true);
    assert.equal(again.replacedLink, undefined, 'a second run has nothing to do');
  });

  test(`${how} replaces a dangling link`, t => {
    const root = workspace(t);
    const link = linkAt(root, path.join(root, 'gone'));
    const brainDir = path.join(root, 'skills', 'total-recall');
    const report = installation.ensureInstallation({ brainDir, sharedBrainDir: brainDir, repair });
    assert.equal(report.ok, true);
    assert.equal(fs.lstatSync(link).isDirectory(), true);
    assert.equal(report.replacedLink.target, path.join(root, 'gone'));
  });

  test(`${how} replaces a link to another skill without taking its wrapper`, t => {
    const root = workspace(t);
    const other = path.join(root, 'other');
    fs.mkdirSync(other);
    fs.writeFileSync(path.join(other, 'SKILL.md'), '---\nname: other\n---\nNot this skill.\n');
    const link = linkAt(root, other);
    const brainDir = path.join(root, 'skills', 'total-recall');
    assert.equal(installation.ensureInstallation({ brainDir, sharedBrainDir: brainDir, repair }).ok, true);
    assert.equal(fs.lstatSync(link).isDirectory(), true);
    assert.doesNotMatch(fs.readFileSync(path.join(link, 'SKILL.md'), 'utf8'), /Not this skill/);
    assert.equal(fs.readFileSync(path.join(other, 'SKILL.md'), 'utf8'), '---\nname: other\n---\nNot this skill.\n');
  });

  test(`${how} leaves a link to a complete, current skill in place`, t => {
    const root = workspace(t);
    const current = otherSkill(root);
    const link = linkAt(root, current);
    const brainDir = path.join(root, 'skills', 'total-recall');
    const report = installation.ensureInstallation({ brainDir, sharedBrainDir: brainDir, repair });
    assert.equal(report.ok, true);
    assert.equal(report.replacedLink, undefined);
    assert.equal(fs.lstatSync(link).isSymbolicLink(), true, 'like a linked plugin, it is its owner\'s');
  });

  test(`${how} keeps a project's link to the shared skill and reports a stale shared skill`, t => {
    const root = workspace(t);
    const sharedBrainDir = path.join(root, 'home', 'skills', 'total-recall');
    installation.ensureInstallation({ brainDir: sharedBrainDir, sharedBrainDir });
    const shared = path.join(root, 'home', 'skills', 'ssss');
    const link = linkAt(root, shared, 'project');
    const brainDir = path.join(root, 'project', 'total-recall');

    assert.equal(installation.ensureInstallation({ brainDir, sharedBrainDir, repair }).ok, true);
    assert.equal(fs.lstatSync(link).isSymbolicLink(), true);

    fs.appendFileSync(path.join(shared, 'core/SKILL.md'), '\nStale.\n');
    const before = snapshot(shared);
    assert.throws(() => installation.ensureInstallation({ brainDir, sharedBrainDir, repair }), /portable core is stale/);
    assert.equal(fs.lstatSync(link).isSymbolicLink(), true, 'the project does not take a private copy');
    assert.deepEqual(snapshot(shared), before);
  });

  test(`${how} sees the shared skill through a linked parent folder`, t => {
    const root = workspace(t);
    const realHome = path.join(root, 'real-home');
    const realBrain = path.join(realHome, 'skills', 'total-recall');
    installation.ensureInstallation({ brainDir: realBrain, sharedBrainDir: realBrain });
    const linkedHome = path.join(root, 'linked-home');
    fs.symlinkSync(realHome, linkedHome, 'dir');
    const sharedBrainDir = path.join(linkedHome, 'skills', 'total-recall');
    const link = linkAt(root, path.join(realHome, 'skills', 'ssss'), 'project');
    const brainDir = path.join(root, 'project', 'total-recall');
    fs.appendFileSync(path.join(realHome, 'skills', 'ssss', 'core/SKILL.md'), '\nStale.\n');
    assert.throws(() => installation.ensureInstallation({ brainDir, sharedBrainDir, repair }), /portable core is stale/);
    assert.equal(fs.lstatSync(link).isSymbolicLink(), true);
  });

  test(`${how} treats a link at the shared location itself as replaceable, through a linked parent too`, t => {
    const root = workspace(t);
    const old = otherSkill(root);
    fs.appendFileSync(path.join(old, 'core/SKILL.md'), '\nAn older core.\n');
    const realHome = path.join(root, 'real-home');
    const link = linkAt(root, old, 'real-home/skills');
    const linkedHome = path.join(root, 'linked-home');
    fs.symlinkSync(realHome, linkedHome, 'dir');
    const report = installation.ensureInstallation({
      brainDir: path.join(realHome, 'skills', 'total-recall'),
      sharedBrainDir: path.join(linkedHome, 'skills', 'total-recall'),
      repair,
    });
    assert.equal(report.ok, true);
    assert.equal(fs.lstatSync(link).isDirectory(), true);
  });
}

test('status reports a stale or dangling link as a problem and changes nothing', t => {
  const root = workspace(t);
  const old = otherSkill(root);
  fs.appendFileSync(path.join(old, 'core/SKILL.md'), '\nAn older core.\n');
  const link = linkAt(root, old);
  const brainDir = path.join(root, 'skills', 'total-recall');
  const stale = installation.inspectInstallation({ brainDir, sharedBrainDir: brainDir });
  assert.equal(stale.skill.ok, false);
  assert.match(stale.skill.error, /stale/);
  assert.equal(fs.lstatSync(link).isSymbolicLink(), true);
  fs.rmSync(link);
  fs.symlinkSync(path.join(root, 'gone'), link, 'dir');
  assert.equal(installation.inspectInstallation({ brainDir, sharedBrainDir: brainDir }).skill.ok, false);
  assert.equal(fs.lstatSync(link).isSymbolicLink(), true);
});

// The host carries the pinned engine under an alias, and an unrelated global install of another
// version sits in an ancestor node_modules under the engine's real name.
function shadowedPlugin(t, { alias = true } = {}) {
  const root = fs.realpathSync(workspace(t));
  const plugin = path.join(root, 'host', 'plugin');
  fs.mkdirSync(path.join(plugin, 'capability'), { recursive: true });
  fs.copyFileSync(fileURLToPath(new URL('../capability/toolchain.cjs', import.meta.url)), path.join(plugin, 'capability', 'toolchain.cjs'));
  const { version, root: engine } = canonicalToolchain();
  fs.writeFileSync(path.join(plugin, 'package.json'), JSON.stringify({ dependencies: { '@gregiteen/ssss-cli': version } }));
  if (alias) {
    fs.mkdirSync(path.join(root, 'host', 'node_modules', '@ssss'), { recursive: true });
    fs.cpSync(engine, path.join(root, 'host', 'node_modules', '@ssss', 'cli'), { recursive: true, dereference: true });
  }
  const stray = path.join(root, 'node_modules', '@gregiteen', 'ssss-cli');
  fs.mkdirSync(stray, { recursive: true });
  fs.writeFileSync(path.join(stray, 'package.json'), JSON.stringify({ name: '@gregiteen/ssss-cli', version: '99.0.0' }));
  const run = spawnSync(process.execPath, ['-e', `const t=require(${JSON.stringify(path.join(plugin, 'capability', 'toolchain.cjs'))});try{const r=t.canonicalToolchain();console.log(JSON.stringify({version:r.version,root:r.root}))}catch(e){console.log(JSON.stringify({error:e.message}))}`], { encoding: 'utf8', timeout: 30000 });
  return { version, root, result: JSON.parse(run.stdout) };
}

test('a stray global engine of another version cannot shadow the pinned one', t => {
  const { version, root, result } = shadowedPlugin(t);
  assert.equal(result.error, undefined);
  assert.equal(result.version, version);
  assert.equal(result.root, path.join(root, 'host', 'node_modules', '@ssss', 'cli'));
});

test('without the pinned engine the error names what was found', t => {
  const { version, result } = shadowedPlugin(t, { alias: false });
  assert.match(result.error, new RegExp(`must match ${version.replaceAll('.', '\\.')}`));
  assert.match(result.error, /found @gregiteen\/ssss-cli@99\.0\.0/);
});
