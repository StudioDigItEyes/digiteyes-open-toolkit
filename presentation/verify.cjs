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
  const media = {'living-eye':'living-eye-preview-v383.png','logo-studio':'logo-studio-preview.webp','lume-beauty-mirror':'lume-preview-20261031.webp','technical-toolkit':'technical-toolkit-preview.webp'};
  assert.ok(html.includes('src="presentation/studio/'+media[slug]+'"'), 'missing local studio preview: '+slug);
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

const originals = ["logo-original.png","living-eye-preview-v383.png","logo-studio-preview.webp","technical-toolkit-preview.webp","lume-preview-20261031.webp"];
for (const name of originals) {
  const relative = 'presentation/studio/' + name;
  const bytes = fs.readFileSync(path.join(root, relative));
  assert.ok(bytes.length > 1024, 'empty or truncated preview: '+name);
  if (name.endsWith('.png')) {
    assert.equal(bytes.subarray(0,8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(bytes.subarray(12,16).toString(), 'IHDR');
  } else {
    assert.equal(bytes.subarray(0,4).toString(), 'RIFF');
    assert.equal(bytes.subarray(8,12).toString(), 'WEBP');
  }
  assert.ok(html.includes('src="'+relative+'"'), 'unreferenced preview: '+name);
  assert.ok(readme.includes(relative), 'missing README preview: '+name);
  console.log('PASS local original:', name);
}
assert.ok(!/<img\b[^>]*\bsrc="https?:/i.test(html), 'portal images must be local');
console.log('PASS all five original studio images are bundled');
