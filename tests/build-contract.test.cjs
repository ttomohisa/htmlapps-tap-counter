const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const read = path => readFileSync(resolve(__dirname, '..', path), 'utf8').replace(/\r\n/g, '\n');

test('canonical verification runs regressions against the freshly built readable output', () => {
  const script = read('scripts/check-repository.ps1');
  assert.match(script, /\$env:TAP_COUNTER_HTML\s*=\s*Join-Path \$Root \$config\.build\.output/);
  assert.match(script, /& node --test @testFiles/);
  assert.match(script, /if \(\$LASTEXITCODE -ne 0\) \{ throw/);
  assert.match(script, /finally\s*\{[\s\S]*?\$env:TAP_COUNTER_HTML\s*=\s*\$previousHtml/);
});

test('Pages build installs the same Node version as build and preview gates', () => {
  for (const workflow of ['build-standalone.yml', 'deploy-pages.yml', 'preview.yml']) {
    const source = read(`.github/workflows/${workflow}`);
    assert.match(source, /uses: actions\/setup-node@(?:v6|249970729cb0ef3589644e2896645e5dc5ba9c38)/);
    assert.match(source, /node-version: 24/);
    assert.match(source, /check-repository\.ps1/);
  }
});

test('the configured patch version matches the specification and changelog, not a header badge', () => {
  const { version } = JSON.parse(read('app.config.json'));
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.ok(read('APP_SPEC.md').includes(`**Version:** ${version}\n`));
  assert.ok(read('CHANGELOG.md').split('\n').some(line => line === `## ${version}` || line.startsWith(`## ${version} `)));
  const header = read('src/index.template.html').match(/<header\b[^>]*>[\s\S]*?<\/header>/)[0];
  assert.doesNotMatch(header, /versionBadge|\bv?\d+\.\d+\.\d+\b/);
});
