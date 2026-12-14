import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { legacyDocuments, legacyRoutes } from '../src/content.mjs';
import { pages } from '../src/pages.mjs';

const dist = new URL('../dist/', import.meta.url);
const address = 'https://website.test';
const read = (path) => readFile(new URL(path, dist), 'utf8');
const routeFile = (route) => route.endsWith('/') || route === '' ? route + 'index.html' : route;
const htmlByPath = new Map();

for (const route of [...Object.keys(pages), ...Object.keys(legacyRoutes)]) {
  const html = await read(routeFile(route));
  assert.match(html, /<html lang="en">/);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, route + ' must have one main heading');
  htmlByPath.set('/' + route, html);
}

for (const [route, html] of htmlByPath) {
  const targets = html.matchAll(/(?:href|src|action)="([^"]+)"/g);
  for (const [, target] of targets) {
    const resolved = new URL(target, address + route);
    if (resolved.origin !== address) continue;
    const pathname = resolved.pathname;
    const asset = decodeURIComponent(pathname.substring(1));
    assert.ok((await stat(new URL(routeFile(asset), dist))).isFile(), route + ': ' + target);
    if (resolved.hash) {
      assert.ok(htmlByPath.get(pathname)?.includes('id="' + resolved.hash.slice(1) + '"'), route + ': missing anchor ' + target);
    }
  }
}

const redirects = await read('_redirects');
for (const [oldPath, file] of Object.entries(legacyDocuments)) {
  const path = 'assets/documents/' + file;
  const pdf = await readFile(new URL(path, dist));
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-', file);
  assert.ok(redirects.includes('/wp-content/uploads/' + oldPath + ' /' + path + ' 301!'));
}
const admissionsPage = htmlByPath.get('/admissions/');
assert.match(admissionsPage, /name="parent"[^>]*required/);
assert.match(admissionsPage, /name="email"[^>]*required/);
if (process.env.ENQUIRY_MODE === 'netlify') {
  assert.match(admissionsPage, /action="\/enquiry-received\/" data-netlify="true"/);
  assert.match(admissionsPage, /name="form-name" value="admissions"/);
} else {
  assert.match(admissionsPage, /data-email-form data-email="gstarachandi@gmail.com"/);
  assert.doesNotMatch(admissionsPage, /data-netlify="true"/);
}
if (process.env.TRANSFER_CERTIFICATE_URL) {
  assert.ok(htmlByPath.get('/tc/').includes(new URL(process.env.TRANSFER_CERTIFICATE_URL).href.replaceAll('&', '&amp;')));
}
console.log('Verified page links, anchors, downloads, legacy redirects and admissions form output.');
