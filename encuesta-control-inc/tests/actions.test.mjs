import assert from 'node:assert/strict';
import test from 'node:test';
import { initializeSurvey } from '../app.js';

function fixture(confirmResult = true) {
  const listeners = new Map();
  const form = { count: 0, reset() { this.count += 1; } };
  const help = { hidden: true };
  const elements = { 'satisfaction-form': form, 'pdf-help': help };
  for (const id of ['print-button', 'save-pdf-button', 'clear-button']) {
    elements[id] = { addEventListener(type, fn) { listeners.set(`${id}:${type}`, fn); } };
  }
  const window = { count: 0, confirm: () => confirmResult, print() { this.count += 1; } };
  return { document: { getElementById: (id) => elements[id] }, window, listeners, form, help };
}

test('imprimir abre el diálogo', () => {
  const ctx = fixture();
  initializeSurvey(ctx);
  ctx.listeners.get('print-button:click')();
  assert.equal(ctx.window.count, 1);
});

test('guardar muestra ayuda y abre impresión', () => {
  const ctx = fixture();
  initializeSurvey(ctx);
  ctx.listeners.get('save-pdf-button:click')();
  assert.equal(ctx.help.hidden, false);
  assert.equal(ctx.window.count, 1);
});

test('limpiar exige confirmación', () => {
  const yes = fixture(true);
  initializeSurvey(yes);
  yes.listeners.get('clear-button:click')();
  const no = fixture(false);
  initializeSurvey(no);
  no.listeners.get('clear-button:click')();
  assert.equal(yes.form.count, 1);
  assert.equal(no.form.count, 0);
});
