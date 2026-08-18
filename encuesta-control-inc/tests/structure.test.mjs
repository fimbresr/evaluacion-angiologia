import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const htmlUrl = new URL('../index.html', import.meta.url);

test('contiene la estructura de la encuesta original', async () => {
  const html = await readFile(htmlUrl, 'utf8');
  assert.match(html, /ENCUESTA[\s\S]*SATISFACCIÓN/i);
  assert.match(html, /FUMIGACIÓN|FUMIGACION/i);
  assert.match(html, /TERMONEBULIZACIÓN/i);
  assert.equal((html.match(/name="rating-[1-7]"/g) || []).length, 35);
  assert.equal((html.match(/name="yes-no-[89]"/g) || []).length, 4);
  assert.equal((html.match(/name="portfolio-[1-6]"/g) || []).length, 12);
  assert.match(html, /id="feedback"/);
});

test('incluye los tres controles solicitados', async () => {
  const html = await readFile(htmlUrl, 'utf8');
  assert.match(html, /id="print-button"/);
  assert.match(html, /id="save-pdf-button"/);
  assert.match(html, /id="clear-button"/);
});

test('separa la fecha en día, mes y año', async () => {
  const html = await readFile(htmlUrl, 'utf8');
  assert.match(html, /<input id="fecha-dia" name="fecha-dia" type="text">/);
  assert.match(html, /<input id="fecha-mes" name="fecha-mes" type="text">/);
  assert.match(html, /<input id="fecha-anio" name="fecha-anio" type="text">/);
  assert.match(html, new RegExp('<label for="fecha-dia">Día</label>'));
  assert.match(html, new RegExp('<label for="fecha-mes">Mes</label>'));
  assert.match(html, new RegExp('<label for="fecha-anio">Año</label>'));
});
