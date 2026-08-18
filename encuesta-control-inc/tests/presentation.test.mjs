import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const cssUrl = new URL('../styles.css', import.meta.url);

test('define hoja carta y matrices', async () => {
  const css = await readFile(cssUrl, 'utf8');
  assert.match(css, /\.survey-page\s*\{[\s\S]*width:\s*8\.5in;[\s\S]*min-height:\s*11in;/);
  assert.match(css, /\.rating-grid\s*\{[\s\S]*grid-template-columns:/);
  assert.match(css, /\.binary-row\s*\{[\s\S]*grid-template-columns:/);
});

test('imprime en carta sin acciones', async () => {
  const css = await readFile(cssUrl, 'utf8');
  assert.match(css, /@page\s*\{[\s\S]*size:\s*letter;/);
  assert.match(css, /@media\s+print\s*\{[\s\S]*\.form-actions[\s\S]*display:\s*none/);
});

test('centra las respuestas sí y no dentro de sus columnas', async () => {
  const css = await readFile(cssUrl, 'utf8');
  assert.match(css, /\.binary-row > label\s*\{[\s\S]*justify-content:\s*center;/);
  assert.match(css, /\.binary-row > label\s*\{[\s\S]*gap:\s*4px;/);
});
