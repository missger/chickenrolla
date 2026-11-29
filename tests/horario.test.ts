import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estadoAbierto } from '../src/lib/horario.ts';
import { formatoPrecio } from '../src/lib/precio.ts';
import { horario, feriados } from '../src/data/negocio.ts';

const caso = (iso: string) => estadoAbierto(new Date(iso), horario);

test('martes 10:00 Santiago → abierto, cierra 19:00', () => {
  assert.deepEqual(caso('2026-12-01T13:00:00Z'), { abierto: true, texto: 'Abierto ahora · cierra 19:00' });
});

test('viernes 19:05 → cerrado, abre mañana (sábado) 08:00', () => {
  assert.deepEqual(caso('2026-12-04T22:05:00Z'), { abierto: false, texto: 'Cerrado · abre mañana 08:00' });
});

test('sábado 14:30 → cerrado, abre el lunes', () => {
  assert.deepEqual(caso('2026-12-05T17:30:00Z'), { abierto: false, texto: 'Cerrado · abre el lunes 08:00' });
});

test('domingo → cerrado, abre mañana (lunes)', () => {
  assert.deepEqual(caso('2026-12-06T15:00:00Z'), { abierto: false, texto: 'Cerrado · abre mañana 08:00' });
});

test('lunes 07:30 → cerrado, abre hoy 08:00', () => {
  assert.deepEqual(caso('2026-12-07T10:30:00Z'), { abierto: false, texto: 'Cerrado · abre hoy 08:00' });
});

test('sábado 13:00 → abierto, cierra 14:00', () => {
  assert.deepEqual(caso('2026-12-05T16:00:00Z'), { abierto: true, texto: 'Abierto ahora · cierra 14:00' });
});

test('se calcula en hora de Santiago aunque el dispositivo esté en otra zona', () => {
  const prev = process.env.TZ;
  process.env.TZ = 'Europe/Paris';
  try {
    assert.equal(caso('2026-12-01T13:00:00Z').abierto, true);
  } finally {
    process.env.TZ = prev;
  }
});

test('formatoPrecio', () => {
  assert.equal(formatoPrecio(12990), '$ 12.990');
  assert.equal(formatoPrecio(990), '$ 990');
  assert.equal(formatoPrecio(24990), '$ 24.990');
});

test('feriado (martes 8 dic 2026) → cerrado por feriado, abre mañana', () => {
  assert.deepEqual(estadoAbierto(new Date('2026-12-08T13:00:00Z'), horario, feriados),
    { abierto: false, texto: 'Cerrado por feriado · abre mañana 08:00' });
});

test('lunes 7 dic 20:00 → salta el feriado del martes, abre el miércoles', () => {
  assert.deepEqual(estadoAbierto(new Date('2026-12-07T23:00:00Z'), horario, feriados),
    { abierto: false, texto: 'Cerrado · abre el miércoles 08:00' });
});

test('jueves 24 dic 20:00 → viernes 25 feriado, abre el sábado', () => {
  assert.deepEqual(estadoAbierto(new Date('2026-12-24T23:00:00Z'), horario, feriados),
    { abierto: false, texto: 'Cerrado · abre el sábado 08:00' });
});
