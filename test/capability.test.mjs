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
