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

test('usa un solo selector de fecha con calendario', async () => {
  const html = await readFile(htmlUrl, 'utf8');
  assert.match(html, /<label for="survey-date">FECHA<\/label>/);
  assert.match(html, /<input id="survey-date" name="survey-date" type="date">/);
  assert.doesNotMatch(html, /id="fecha-(dia|mes|anio)"/);
});

test('explica la escala con cinco caritas y numera las columnas de calificación', async () => {
  const html = await readFile(htmlUrl, 'utf8');
  assert.equal((html.match(/class="scale-example"/g) || []).length, 5);
  assert.match(html, /data-score="1"/);
  assert.match(html, /data-score="5"/);
  assert.match(html, />MALO</i);
  assert.match(html, />EXCELENTE</i);
  assert.match(html, /class="ratings-heading"/);
  assert.match(html, /class="rating-number"[^>]*>1</);
  assert.match(html, /class="rating-number"[^>]*>5</);
});

test('incluye una versión autónoma sin recursos externos', async () => {
  const standalone = await readFile(new URL('../encuesta-control-inc-distribuible.html', import.meta.url), 'utf8');
  assert.match(standalone, /<style>[\s\S]+<\/style>/);
  assert.match(standalone, /<script type="module">[\s\S]+<\/script>/);
  assert.match(standalone, /src="data:image\/png;base64,/);
  assert.doesNotMatch(standalone, /<link\s+rel="stylesheet"/);
  assert.doesNotMatch(standalone, /src="assets\//);
  assert.match(standalone, /<input id="survey-date" name="survey-date" type="date">/);
  assert.doesNotMatch(standalone, /id="fecha-(dia|mes|anio)"/);
});
