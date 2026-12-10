import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

function read(relative) {
  return fs.readFileSync(path.join(root, relative), 'utf8');
}

function wordCount(text) {
  return text.split(/\s+/).filter((token) => /[A-Za-z0-9]/.test(token)).length;
}

const docs = [
  'docs/01-modelfile-basics.md',
  'docs/02-parameters-system-prompts-templates.md',
  'docs/03-testing-building-sharing.md',
];

test('three real docs exist', () => {
  for (const doc of docs) {
    assert.ok(fs.existsSync(path.join(root, doc)), `${doc} exists`);
  }
});

test('docs contain 3000+ words combined', () => {
  const total = docs.reduce((sum, doc) => sum + wordCount(read(doc)), 0);
  assert.ok(total >= 3000, `expected >= 3000 words, got ${total}`);
});

test('each doc is substantive (400+ words)', () => {
  for (const doc of docs) {
    const count = wordCount(read(doc));
    assert.ok(count >= 400, `${doc} has ${count} words, expected >= 400`);
  }
});

test('docs have working local links to each other', () => {
  const one = read(docs[0]);
  const two = read(docs[1]);
  const three = read(docs[2]);
  assert.ok(one.includes('./02-parameters-system-prompts-templates.md'), 'doc 1 links to doc 2');
  assert.ok(one.includes('./03-testing-building-sharing.md'), 'doc 1 links to doc 3');
  assert.ok(two.includes('./01-modelfile-basics.md'), 'doc 2 links to doc 1');
  assert.ok(two.includes('./03-testing-building-sharing.md'), 'doc 2 links to doc 3');
  assert.ok(three.includes('./01-modelfile-basics.md'), 'doc 3 links to doc 1');
  assert.ok(three.includes('./02-parameters-system-prompts-templates.md'), 'doc 3 links to doc 2');
  for (const doc of docs) {
    for (const target of docs) {
      if (doc === target) continue;
      const targetPath = path.join(root, path.dirname(doc), path.basename(target));
      assert.ok(fs.existsSync(targetPath), `link target ${target} exists`);
    }
  }
});

test('README exists with a Usage section and copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^## Usage/m.test(readme), 'README has a Usage heading');
  assert.ok(readme.includes('```'), 'README contains code fences');
  assert.ok(readme.includes('ollama create'), 'README includes an ollama create command');
  assert.ok(readme.includes('cat docs/'), 'README includes a docs reading command');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README credits Asdale Dynamics, LLC');
});

test('LICENSE is MIT with the exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(license.includes('MIT License'), 'LICENSE names MIT');
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE has exact copyright line');
});

test('site HTML files exist', () => {
  for (const file of ['site/index.html', 'site/basics.html', 'site/parameters.html', 'site/testing.html', 'site/style.css']) {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} exists`);
  }
});

test('site internal links resolve to existing files', () => {
  const pages = ['site/index.html', 'site/basics.html', 'site/parameters.html', 'site/testing.html'];
  for (const page of pages) {
    const pageHtml = read(page);
    const hrefs = [...pageHtml.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    for (const href of hrefs) {
      const targetPath = path.join(root, path.dirname(page), href);
      assert.ok(fs.existsSync(targetPath), `${page} link ${href} resolves to ${targetPath}`);
    }
  }
});

test('no stubs, TODOs, or placeholder content in docs, README, or site', () => {
  const files = [...docs, 'README.md', 'site/index.html', 'site/basics.html', 'site/parameters.html', 'site/testing.html'];
  const banned = /TODO|FIXME|STUB|placeholder|XXX|lipsum|lorem ipsum/gi;
  for (const file of files) {
    const text = read(file);
    assert.ok(!banned.test(text), `${file} contains stub/placeholder text`);
  }
});

test('Asdale Dynamics, LLC appears in site footer credit', () => {
  assert.ok(read('site/index.html').includes('Asdale Dynamics, LLC'));
});

test('site pages link to their Markdown sources', () => {
  const pairs = [
    ['site/basics.html', '../docs/01-modelfile-basics.md'],
    ['site/parameters.html', '../docs/02-parameters-system-prompts-templates.md'],
    ['site/testing.html', '../docs/03-testing-building-sharing.md'],
  ];
  for (const [page, expectedHref] of pairs) {
    const pageHtml = read(page);
    assert.ok(pageHtml.includes(`href="${expectedHref}"`), `${page} links to ${expectedHref}`);
    const targetPath = path.join(root, path.dirname(page), expectedHref);
    assert.ok(fs.existsSync(targetPath), `${expectedHref} resolves to ${targetPath}`);
  }
});

test('guide is offline-first and API-key-free', () => {
  const readme = read('README.md');
  assert.ok(/offline/i.test(readme), 'README describes the guide as offline-first');
  assert.ok(/No API keys/i.test(readme), 'README states no API keys are required');
  for (const doc of docs) {
    assert.ok(/offline/i.test(read(doc)), `${doc} mentions offline operation`);
  }
});