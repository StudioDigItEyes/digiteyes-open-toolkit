/* Dependency-free structural checks; no browser or GPU claims. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const modules = ['living-eye','logo-studio','lume-beauty-mirror','technical-toolkit'];
const html = read('index.html');
const readme = read('README.md');
for (const slug of modules) {
  assert.ok(fs.statSync(path.join(root,slug,'index.html')).size > 0, slug);
  assert.ok(fs.existsSync(path.join(root,slug,'README.md')), slug);
  assert.ok(html.includes('href="'+slug+'/index.html"'), 'missing launch link: '+slug);
  assert.ok(readme.includes(']('+slug+'/)'), 'missing README module: '+slug);
  assert.ok(fs.existsSync(path.join(root,'presentation',slug+'.svg')), 'missing artwork: '+slug);
  console.log('PASS module:',slug);
}
for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  const ref = match[1];
  if (/^(?:https?:|mailto:|#)/i.test(ref)) continue;
  const target = path.resolve(root,ref.split(/[?#]/)[0]);
  assert.ok(target.startsWith(root+path.sep), 'out-of-repository reference: '+ref);
  assert.ok(fs.existsSync(target),'broken portal link: '+ref);
}
assert.ok(fs.existsSync(path.join(root,'technical-toolkit','assets','studio-living-eye-from-logo-studio-v5.html')));
assert.ok(fs.existsSync(path.join(root,'technical-toolkit','tests','core.test.cjs')));
console.log('PASS all local launch-portal links and required module files');
