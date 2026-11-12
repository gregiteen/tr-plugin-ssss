import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'plugin.json'), 'utf8'));
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const operations = manifest.cli.subcommands.map(command => command.name);
const chunkDir = path.join(root, 'ui', 'chunks');
const chunkFiles = fs.readdirSync(chunkDir).filter(file => file.endsWith('.md'));

// Each verified output field, from the owner source that produces it (see the audit's field table).
const verified = {
  status: ['/ok', '/version', '/specVersion', '/skill/ok', '/skill/files', '/skill/path', '/skill/error',
    '/scaffold/ok', '/scaffold/files', '/scaffold/path', '/scaffold/error', '/error', '/checkedAt'],
  repair: ['/ok', '/version', '/specVersion', '/skill/ok', '/skill/files', '/skill/path', '/skill/error',
    '/scaffold/ok', '/scaffold/files', '/scaffold/path', '/scaffold/error', '/recoveredFrom',
    '/replacedLink/path', '/replacedLink/target', '/error', '/checkedAt'],
  validate: ['/ok', '/valid', '/type', '/errors', '/warnings', '/error', '/checkedAt'],
  registry: ['/ok', '/valid', '/expected_integrity', '/actual_integrity', '/specVersion', '/error', '/checkedAt'],
  scaffold: ['/ok', '/directory', '/files', '/version', '/error', '/checkedAt'],
  conformance: ['/ok', '/exitCode', '/signal', '/output', '/error', '/checkedAt'],
};

function list(value) {
  const inner = value.trim().replace(/^\[|\]$/g, '');
  return inner.trim() ? inner.split(',').map(item => item.trim().replace(/^"|"$/g, '')) : [];
}

function parse(source) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  assert.ok(match, 'chunk needs YAML frontmatter');
  const fields = {};
  for (const line of match[1].split('\n')) {
    const at = line.indexOf(': ');
    assert.ok(at > 0, 'unexpected frontmatter line: ' + line);
    fields[line.slice(0, at)] = line.slice(at + 2);
  }
  return { fields, body: match[2] };
}

test('manifest declares the native Home, root design and Auth owner', () => {
  assert.equal(manifest.ui.design_tokens, 'DESIGN.md');
  assert.equal(manifest.ui.home, 'home');
  const home = manifest.ui.elements.find(element => element.id === 'home');
  assert.equal(home.kind, 'panel');
  assert.equal(home.tag, 'tr-ssss-home');
  assert.ok(fs.existsSync(path.join(root, home.module)));
  assert.ok(manifest.ui.elements.every(element => element.kind !== 'card'));
  assert.deepEqual(manifest.auth, { plugin: 'auth', methods: ['passkey', 'google-oauth2'], session_verification: true });
  assert.ok(pkg.files.includes('DESIGN.md') && pkg.files.includes('ui/'));
});

test('root DESIGN.md publishes frontmatter tokens and the named components the UI uses', () => {
  const design = fs.readFileSync(path.join(root, 'DESIGN.md'), 'utf8');
  const frontmatter = design.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(frontmatter, 'DESIGN.md needs YAML frontmatter');
  assert.doesNotMatch(frontmatter[1], /[;<>\\]|url\(|\/\*/, 'token values must be CSS-safe');
  for (const group of ['colors:', 'typography:', 'spacing:', 'rounded:', 'components:']) {
    assert.match(frontmatter[1], new RegExp('^' + group, 'm'));
  }
  const used = new Set();
  for (const file of chunkFiles) {
    for (const [, name] of fs.readFileSync(path.join(chunkDir, file), 'utf8').matchAll(/data-design-component="([^"]+)"/g)) used.add(name);
  }
  for (const name of used) assert.match(frontmatter[1], new RegExp('^  ' + name + ':$', 'm'), 'undefined component ' + name);
});

test('every declared operation has an authored block', () => {
  const bound = chunkFiles.flatMap(file => list(parse(fs.readFileSync(path.join(chunkDir, file), 'utf8')).fields.operations || '[]'));
  assert.deepEqual([...new Set(bound)].sort(), [...operations].sort());
});

for (const file of chunkFiles) {
  test('block ' + file + ' follows the SSSS UI chunk contract', () => {
    const source = fs.readFileSync(path.join(chunkDir, file), 'utf8');
    const { fields, body } = parse(source);
    const id = path.basename(file, '.md');
    assert.deepEqual(Object.keys(fields).sort(),
      ['data', 'description', 'id', 'intents', 'operations', 'panel', 'plugin', 'surfaces', 'timestamp', 'title', 'type']);
    assert.equal(fields.type, 'ui-chunk:chunk');
    assert.equal(fields.plugin, manifest.id);
    assert.equal(fields.id, id);
    assert.match(fields.timestamp, /^'\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z'$/);
    assert.ok(Number.isFinite(Date.parse(fields.timestamp.slice(1, -1))));
    assert.ok(fields.title.length > 0 && fields.title.length <= 120);
    assert.ok(fields.description.length > 0 && fields.description.length <= 600);
    assert.ok(list(fields.intents).length > 0);
    assert.deepEqual(list(fields.surfaces), ['page']);
    assert.equal(fields.panel, 'home');
    const ops = list(fields.operations);
    assert.ok(ops.length && ops.every(operation => operations.includes(operation)));
    const data = list(fields.data);
    assert.ok(data.length > 0 && data.length <= 24 && new Set(data).size === data.length);
    for (const ref of data) {
      const [operation, pointer] = [ref.slice(0, ref.indexOf(':')), ref.slice(ref.indexOf(':') + 1)];
      assert.ok(ops.includes(operation), ref + ' must bind this block\'s operation');
      assert.ok(verified[operation].includes(pointer), ref + ' is not a verified output field');
    }
    assert.ok(body.trimStart().startsWith('<'), 'body must be raw HTML');
    assert.doesNotMatch(body, /```/, 'no fenced code');
    assert.doesNotMatch(body, /<script|<form|<input|<button|<select|<textarea|\son[a-z]+=|javascript:/i, 'blocks are scriptless and control-free');
    assert.doesNotMatch(body, /\sdata-(?!design-component=)[a-z-]+=/i, 'no invented data attributes');
  });
}

test('Home runs validation from click and Enter without a submit event and preserves negative verdicts', async t => {
  const globals = { HTMLElement: globalThis.HTMLElement, customElements: globalThis.customElements, FormData: globalThis.FormData };
  globalThis.HTMLElement = class {};
  globalThis.customElements = { get() {}, define() {} };
  globalThis.FormData = class { constructor(form) { return form.values; } };
  t.after(() => {
    for (const [name, value] of Object.entries(globals)) {
      if (value === undefined) delete globalThis[name];
      else globalThis[name] = value;
    }
  });
  const { SsssHome } = await import('../ui/home.js');
  const button = {};
  let valid = false;
  const form = {
    querySelector: () => button,
    reportValidity: () => valid,
    values: [['file', ' bad.md '], ['extension', '']],
  };
  const outcome = {};
  const calls = [];
  const rejected = { ok: false, valid: false, errors: ['Missing required field: title'] };
  const home = {
    find: id => id === 'validate' ? form : outcome,
    perform: (...args) => calls.push(args),
    host: { async run(operation, args) {
      assert.equal(operation, 'validate');
      assert.deepEqual(args, ['--file', 'bad.md', '--json']);
      throw new Error(JSON.stringify(rejected) + '\nMissing required field: title');
    } },
  };
  const show = () => {};
  SsssHome.prototype.bindForm.call(home, 'validate', 'validate', show);
  button.onclick();
  assert.deepEqual(calls, []);
  valid = true;
  button.onclick();
  let prevented = false;
  form.onkeydown({ key: 'Enter', target: { matches: () => true }, preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
  assert.deepEqual(calls, [
    ['validate', ['--file', 'bad.md'], outcome, show],
    ['validate', ['--file', 'bad.md'], outcome, show],
  ]);
  assert.deepEqual(await SsssHome.prototype.run.call(home, 'validate', calls[0][1]), rejected);
  home.host.run = async () => { throw new Error('network disconnected'); };
  await assert.rejects(SsssHome.prototype.run.call(home, 'validate', []), /network disconnected/);
});
