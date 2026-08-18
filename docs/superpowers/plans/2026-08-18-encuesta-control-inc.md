# Encuesta de Satisfacción Control Inc. Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir una digitalización interactiva, imprimible y visualmente fiel de la encuesta tamaño carta de Control Inc.

**Architecture:** La aplicación vivirá aislada en `encuesta-control-inc/` y usará HTML semántico, CSS de hoja fija e impresión, y JavaScript vanilla. La vista conservará la estructura del PDF; JavaScript sólo controlará impresión, guardado mediante el diálogo nativo y limpieza confirmada.

**Tech Stack:** HTML5, CSS3, JavaScript ES2020, `node:test`, Poppler y Chromium.

## Global Constraints

- No modificar la aplicación médica ubicada en la raíz.
- No agregar backend, almacenamiento remoto, analítica ni envío de datos.
- Mantener todos los textos, campos y opciones del PDF en el mismo orden.
- Fijar la impresión a tamaño carta y ocultar los controles auxiliares.
- Conservar la estructura en pantallas pequeñas sin reordenarla.
- Aplicar TDD y observar cada prueba fallar antes de implementar.

---

### Task 1: Estructura completa y recurso de marca

**Files:**
- Create: `encuesta-control-inc/index.html`
- Create: `encuesta-control-inc/assets/control-inc-logo.png`
- Create: `encuesta-control-inc/tests/structure.test.mjs`

**Interfaces:**
- Consumes: `/Users/renefimbres/Documents/encuaets de satisfaccion/Encuesta de Satisfaccion Control Inc.pdf`.
- Produces: formulario `#satisfaction-form`; grupos `rating-1` a `rating-7`, `yes-no-8`, `yes-no-9` y `portfolio-1` a `portfolio-6`; `#feedback`; y botones `#print-button`, `#save-pdf-button`, `#clear-button`.

- [ ] **Step 1: Extraer y revisar el logotipo original**

```bash
mkdir -p encuesta-control-inc/assets
pdfimages -png '/Users/renefimbres/Documents/encuaets de satisfaccion/Encuesta de Satisfaccion Control Inc.pdf' /tmp/control-inc-image
```

Expected: identificar visualmente la imagen principal y copiar sólo ese recurso a `encuesta-control-inc/assets/control-inc-logo.png`.

- [ ] **Step 2: Escribir la prueba estructural**

```js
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
```

- [ ] **Step 3: Ejecutar RED**

Run: `node --test encuesta-control-inc/tests/structure.test.mjs`

Expected: FAIL con `ENOENT` para `index.html`.

- [ ] **Step 4: Crear el HTML completo**

Dentro de `<main class="page-shell">`, crear `<form id="satisfaction-form" class="survey-page">` con `header.survey-header`, `p.intro`, `section.service-rating`, `section.questions-table`, `section.binary-questions`, `section.portfolio`, `section.open-answer` y `footer.survey-footer`, en ese orden. Después del formulario agregar `div.form-actions` con los tres botones y `p#pdf-help.pdf-help[hidden]` con el texto “En el diálogo de impresión selecciona Guardar como PDF”.

Transcribir literalmente los diez reactivos y seis servicios. Usar texto para fecha/cliente/personal/puesto, checkbox para los dos servicios, radio para grupos exclusivos y textarea para la pregunta 10. Todo control lleva `<label>`; los tres botones llevan `type="button"`.

- [ ] **Step 5: Ejecutar GREEN**

Run: `node --test encuesta-control-inc/tests/structure.test.mjs`

Expected: 2 pass, 0 fail.

- [ ] **Step 6: Commit**

```bash
git add encuesta-control-inc/index.html encuesta-control-inc/assets/control-inc-logo.png encuesta-control-inc/tests/structure.test.mjs
git commit -m "feat: add control inc survey structure"
```

---

### Task 2: Fidelidad visual e impresión

**Files:**
- Create: `encuesta-control-inc/styles.css`
- Create: `encuesta-control-inc/tests/presentation.test.mjs`

**Interfaces:**
- Consumes: clases de `index.html`.
- Produces: hoja carta `8.5in × 11in`, matrices alineadas y reglas `@page`/`@media print`.

- [ ] **Step 1: Escribir la prueba CSS**

```js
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
```

- [ ] **Step 2: Ejecutar RED**

Run: `node --test encuesta-control-inc/tests/presentation.test.mjs`

Expected: FAIL con `ENOENT` para `styles.css`.

- [ ] **Step 3: Crear estilos de pantalla e impresión**

Partir de estas reglas y completar encabezado, tablas, bordes, fondos, controles y pie comparando con el PDF:

```css
* { box-sizing: border-box; }
body { margin: 0; background: #eceff1; color: #111; font-family: Arial, Helvetica, sans-serif; }
.page-shell { width: max-content; min-width: 100%; padding: 24px; }
.survey-page { width: 8.5in; min-height: 11in; margin: 0 auto; padding: 0.16in; background: #fff; }
.rating-grid { display: grid; grid-template-columns: minmax(0, 1fr) repeat(5, 0.43in); }
.binary-row { display: grid; grid-template-columns: minmax(0, 1fr) 0.42in 0.43in 0.42in 0.43in; }
@page { size: letter; margin: 0; }
@media print {
  body { background: #fff; }
  .page-shell { padding: 0; }
  .survey-page { margin: 0; box-shadow: none; }
  .form-actions, .pdf-help { display: none !important; }
}
```

Usar `#be0000` para encabezados rojos, `#d9d9d9` para celdas grises y bordes negros de 1px. Las marcas deben seguir visibles al imprimir.

- [ ] **Step 4: Ejecutar GREEN y comparar captura**

Run: `node --test encuesta-control-inc/tests/presentation.test.mjs`

Expected: 2 pass, 0 fail. Después capturar a 816 × 1056 px y ajustar sólo CSS hasta eliminar recortes, solapamientos y cambios de orden frente al PNG fuente.

- [ ] **Step 5: Commit**

```bash
git add encuesta-control-inc/styles.css encuesta-control-inc/tests/presentation.test.mjs
git commit -m "feat: reproduce control inc survey layout"
```

---

### Task 3: Imprimir, guardar PDF y limpiar

**Files:**
- Create: `encuesta-control-inc/app.js`
- Create: `encuesta-control-inc/tests/actions.test.mjs`
- Modify: `encuesta-control-inc/index.html`

**Interfaces:**
- Consumes: IDs de formulario, ayuda y botones.
- Produces: `initializeSurvey({ document, window })` y `{ clear, print, savePdf }`.

- [ ] **Step 1: Escribir pruebas con dobles mínimos**

```js
import assert from 'node:assert/strict';
import test from 'node:test';
import { initializeSurvey } from '../app.js';

function fixture(confirmResult = true) {
  const listeners = new Map();
  const form = { count: 0, reset() { this.count += 1; } };
  const help = { hidden: true };
  const elements = { 'satisfaction-form': form, 'pdf-help': help };
  for (const id of ['print-button', 'save-pdf-button', 'clear-button'])
    elements[id] = { addEventListener(type, fn) { listeners.set(`${id}:${type}`, fn); } };
  const window = { count: 0, confirm: () => confirmResult, print() { this.count += 1; } };
  return { document: { getElementById: (id) => elements[id] }, window, listeners, form, help };
}

test('imprimir abre el diálogo', () => {
  const ctx = fixture(); initializeSurvey(ctx);
  ctx.listeners.get('print-button:click')();
  assert.equal(ctx.window.count, 1);
});

test('guardar muestra ayuda y abre impresión', () => {
  const ctx = fixture(); initializeSurvey(ctx);
  ctx.listeners.get('save-pdf-button:click')();
  assert.equal(ctx.help.hidden, false);
  assert.equal(ctx.window.count, 1);
});

test('limpiar exige confirmación', () => {
  const yes = fixture(true); initializeSurvey(yes); yes.listeners.get('clear-button:click')();
  const no = fixture(false); initializeSurvey(no); no.listeners.get('clear-button:click')();
  assert.equal(yes.form.count, 1);
  assert.equal(no.form.count, 0);
});
```

- [ ] **Step 2: Ejecutar RED**

Run: `node --test encuesta-control-inc/tests/actions.test.mjs`

Expected: FAIL con `ERR_MODULE_NOT_FOUND`.

- [ ] **Step 3: Implementar el módulo mínimo**

```js
export function initializeSurvey({ document, window }) {
  const form = document.getElementById('satisfaction-form');
  const help = document.getElementById('pdf-help');
  const print = () => window.print();
  const savePdf = () => { help.hidden = false; window.print(); };
  const clear = () => {
    if (window.confirm('¿Deseas borrar todas las respuestas del formulario?')) form.reset();
  };
  document.getElementById('print-button').addEventListener('click', print);
  document.getElementById('save-pdf-button').addEventListener('click', savePdf);
  document.getElementById('clear-button').addEventListener('click', clear);
  return { clear, print, savePdf };
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') initializeSurvey({ document, window });
```

Declarar `app.js` en el HTML con `type="module"`.

- [ ] **Step 4: Ejecutar GREEN completo**

Run: `node --test encuesta-control-inc/tests/*.test.mjs`

Expected: 7 pass, 0 fail. Probar además cancelar/aceptar limpieza y abrir ambos diálogos de impresión en Chromium.

- [ ] **Step 5: Commit**

```bash
git add encuesta-control-inc/index.html encuesta-control-inc/app.js encuesta-control-inc/tests/actions.test.mjs
git commit -m "feat: add survey print and reset actions"
```

---

### Task 4: Sweeper, Maintainer y aceptación

**Files:**
- Modify only if findings require it: `encuesta-control-inc/`

**Interfaces:**
- Consumes: Tasks 1–3 completas.
- Produces: diff limpio, veredicto Maintainer y evidencia final.

- [ ] **Step 1: Sweeper**

Revisar sólo el diff de `encuesta-control-inc/`; eliminar residuos creados por el cambio, duplicados, selectores sin uso, comentarios de relleno y complejidad accidental sin cambiar comportamiento.

- [ ] **Step 2: Repetir pruebas**

Run: `node --test encuesta-control-inc/tests/*.test.mjs`

Expected: 7 pass, 0 fail.

- [ ] **Step 3: Maintainer**

Confirmar cero secretos, red, HTML inyectado o dependencias externas; etiquetas completas; botones `type="button"`; grupos exclusivos correctos; limpieza confirmada; y rendimiento trivial. Corregir riesgos claros y emitir `LISTO` o `BLOQUEADO`.

- [ ] **Step 4: Verificar impresión final**

Imprimir desde Chromium a PDF carta, renderizar con Poppler y comparar con la fuente. Confirmar una página, controles ocultos, marcas visibles, márgenes correctos y cero recortes o solapamientos.

- [ ] **Step 5: Ejecutar cierre verificable**

```bash
node --test encuesta-control-inc/tests/*.test.mjs
git diff --check
git status --short
```

Expected: 7 pruebas verdes, `git diff --check` sin salida y cambios nuevos limitados a `encuesta-control-inc/` y documentación; reportar sin tocar los cambios preexistentes.

- [ ] **Step 6: Commit sólo si la revisión corrigió algo**

```bash
git add encuesta-control-inc
git commit -m "fix: harden control inc survey delivery"
```
