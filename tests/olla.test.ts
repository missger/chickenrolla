import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ollaDelDia } from '../src/lib/olla.ts';
import { estadoPollo } from '../src/lib/pollo.ts';
import { olla, productosOlla } from '../src/data/olla.ts';
import { negocio } from '../src/data/negocio.ts';

const H = negocio.horario;
// Diciembre 2026: Santiago = UTC−3. Martes 1 dic.
const at = (iso: string) => new Date(iso);

test('martes 12:00 → "Hoy en la olla" con los platos del martes', () => {
  const r = ollaDelDia(at('2026-12-01T15:00:00Z'), olla, H);
  assert.equal(r.titulo, 'Hoy en la olla');
  assert.deepEqual(r.platos, olla[2]);
});

test('martes 21:00 → "Mañana en la olla" con los del miércoles', () => {
  const r = ollaDelDia(at('2026-12-02T00:00:00Z'), olla, H);
  assert.equal(r.titulo, 'Mañana en la olla');
  assert.deepEqual(r.platos, olla[3]);
});

test('domingo (sin olla) → "Mañana en la olla" con los del lunes', () => {
  const r = ollaDelDia(at('2026-12-06T15:00:00Z'), olla, H);
  assert.equal(r.titulo, 'Mañana en la olla');
  assert.deepEqual(r.platos, olla[1]);
});

test('sábado 17:00 → salta el domingo: "El lunes en la olla"', () => {
  const r = ollaDelDia(at('2026-12-05T20:00:00Z'), olla, H);
  assert.equal(r.titulo, 'El lunes en la olla');
});

test('olla de lunes a sábado, sin domingo', () => {
  assert.equal(olla[0], undefined);
  for (const d of [1, 2, 3, 4, 5, 6]) assert.ok(olla[d]?.length);
});

test('platos sin precio no se venden con "+" (no son Producto)', () => {
  const ids = productosOlla().map((p) => p.id);
  const sinPrecio = Object.values(olla).flat().filter((p) => p.precio === null);
  assert.ok(sinPrecio.length > 0);
  assert.ok(productosOlla().every((p) => Number.isFinite(p.precio)));
  assert.ok(sinPrecio.every((p) => !ids.includes(p.id)));
});

test('estadoPollo lunes 13:00 → hay', () => assert.equal(estadoPollo(at('2026-11-30T16:00:00Z'), H).nivel, 'hay'));
test('estadoPollo lunes 19:10 → ultimos con aviso', () => {
  const e = estadoPollo(at('2026-11-30T22:10:00Z'), H);
  assert.equal(e.nivel, 'ultimos');
  assert.equal(e.texto, 'Últimos pollos del día: escríbenos antes de venir');
});
test('estadoPollo lunes 21:00 → cerrado', () => assert.equal(estadoPollo(at('2026-12-01T00:00:00Z'), H).nivel, 'cerrado'));
test('estadoPollo sábado 15:10 → ultimos', () => assert.equal(estadoPollo(at('2026-12-05T18:10:00Z'), H).nivel, 'ultimos'));
test('estadoPollo feriado → cerrado', () => assert.equal(estadoPollo(at('2026-12-08T16:00:00Z'), H, ['2026-12-08']).nivel, 'cerrado'));
