import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estadoAbierto } from '../src/lib/horario.ts';
import { formatoPrecio } from '../src/lib/precio.ts';
import { negocio } from '../src/data/negocio.ts';

const { horario } = negocio;
const feriados = ['2026-12-08']; // lista de prueba: negocio.feriados queda vacío hasta que el dueño confirme
const caso = (iso: string) => estadoAbierto(new Date(iso), horario);

test('martes 13:00 Santiago → abierto, cierra 20:00', () => {
  assert.deepEqual(caso('2026-12-01T16:00:00Z'), { abierto: true, texto: 'Abierto ahora · cierra 20:00' });
});

test('viernes 20:05 → cerrado, abre mañana (sábado) 11:00', () => {
  assert.deepEqual(caso('2026-12-04T23:05:00Z'), { abierto: false, texto: 'Cerrado · abre mañana 11:00' });
});

test('sábado 13:00 → abierto, cierra 16:00', () => {
  assert.deepEqual(caso('2026-12-05T16:00:00Z'), { abierto: true, texto: 'Abierto ahora · cierra 16:00' });
});

test('domingo 16:30 → cerrado, abre mañana (lunes) 11:00', () => {
  assert.deepEqual(caso('2026-12-06T19:30:00Z'), { abierto: false, texto: 'Cerrado · abre mañana 11:00' });
});

test('lunes 09:30 → cerrado, abre hoy 11:00', () => {
  assert.deepEqual(caso('2026-12-07T12:30:00Z'), { abierto: false, texto: 'Cerrado · abre hoy 11:00' });
});

test('se calcula en hora de Santiago aunque el dispositivo esté en otra zona', () => {
  const prev = process.env.TZ;
  process.env.TZ = 'Europe/Paris';
  try {
    assert.equal(caso('2026-12-01T16:00:00Z').abierto, true);
  } finally {
    process.env.TZ = prev;
  }
});

test('formatoPrecio', () => {
  assert.equal(formatoPrecio(23500), '$ 23.500');
  assert.equal(formatoPrecio(790), '$ 790');
});

test('feriado (martes 8 dic 2026) → cerrado por feriado, abre mañana', () => {
  assert.deepEqual(estadoAbierto(new Date('2026-12-08T16:00:00Z'), horario, feriados),
    { abierto: false, texto: 'Cerrado por feriado · abre mañana 11:00' });
});
