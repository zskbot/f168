import { readFileSync, existsSync } from 'node:fs';

const fail = message => {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
};
const html = readFileSync('index.html', 'utf8');
const js = readFileSync('scripts/ov88-preview.js', 'utf8');
const css = readFileSync('styles/ov88-theme.css', 'utf8');

for (const asset of ['./styles/ov88-theme.css', './scripts/ov88-preview.js']) {
  if (!existsSync(asset.slice(2))) fail(`Missing local asset: ${asset}`);
  if (!html.includes(asset)) fail(`index.html does not reference ${asset}`);
}

const filters = [...html.matchAll(/data-filter="([^"]+)"/g)].map(match => match[1]);
const categories = [...html.matchAll(/data-category="([^"]+)"/g)].map(match => match[1]);
for (const filter of filters) {
  if (filter !== 'all' && !categories.includes(filter)) fail(`Filter has no matching card: ${filter}`);
}
for (const category of categories) {
  if (!filters.includes(category)) fail(`Card category has no filter: ${category}`);
}
if (!html.includes('id="account-notice"')) fail('Account notice dialog is missing');
if (!js.includes('aria-pressed')) fail('Filter accessibility state is missing');
if (!css.includes('.category-tabs button')) fail('Button filter styles are missing');
if (!css.includes('.notice-modal')) fail('Preview notice styles are missing');

if (process.exitCode) process.exit(process.exitCode);
console.log('OV88 Preview checks passed: local assets, lobby filters, dialog, and control styles.');
