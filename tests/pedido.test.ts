import { test } from 'node:test';
import assert from 'node:assert/strict';
import { agregar, quitar, total, cantidad, mensaje, enlaceWhatsApp, numeroWhatsApp, horasRetiro, limpiar } from '../src/lib/pedido.ts';
import { negocio } from '../src/data/negocio.ts';

const H = negocio.horario;

const a = { id: 'arabito', nombre: 'Arabito', precio: 12500 };
const b = { id: 'tequenos', nombre: 'Tequeños', precio: 4990 };

test('agregar suma cantidad si el ítem ya está', () => {
  let l = agregar([], a);
  l = agregar(l, a);
  l = agregar(l, b);
  assert.deepEqual(l.map((x) => [x.id, x.cant]), [['arabito', 2], ['tequenos', 1]]);
});

test('quitar baja la cantidad y elimina en 0', () => {
  let l = agregar(agregar([], a), a);
  l = quitar(l, 'arabito');
  assert.equal(l[0].cant, 1);
  assert.deepEqual(quitar(l, 'arabito'), []);
  assert.deepEqual(quitar(l, 'no-existe'), l);
});

test('total y cantidad', () => {
  const l = agregar(agregar(agregar([], a), a), b);
  assert.equal(total(l), 29990);
  assert.equal(cantidad(l), 3);
});

test('mensaje legible con líneas, total referencial y nombre del local', () => {
  const l = agregar(agregar(agregar([], a), a), b);
  assert.equal(
    mensaje(l, 'Arabito Deluxe'),
    'Hola Arabito Deluxe, quiero pedir:\n• 2 × Arabito ($ 25.000)\n• 1 × Tequeños ($ 4.990)\nTotal referencial: $ 29.990\n(Pedido armado en su web)',
  );
});

test('mensaje con nota opcional', () => {
  assert.match(mensaje(agregar([], b), 'X', { nota: 'sin cebolla' }), /\nNota: sin cebolla\n/);
});

test('numeroWhatsApp normaliza celulares chilenos y rechaza fijos o links sin número', () => {
  assert.equal(numeroWhatsApp('+56 9 6254 3099'), '56962543099');
  assert.equal(numeroWhatsApp('962543099'), '56962543099');
  assert.equal(numeroWhatsApp('+56 2 4367 2230'), null);
  assert.equal(numeroWhatsApp('https://wa.me/message/IZWSZTIOZ5ZAH1'), null);
  assert.equal(numeroWhatsApp(undefined), null);
});

test('enlaceWhatsApp codifica el texto (los links wa.me/message no aceptan texto)', () => {
  assert.equal(enlaceWhatsApp('56962543099', 'Hola & chao\n1 × A'), 'https://wa.me/56962543099?text=Hola%20%26%20chao%0A1%20%C3%97%20A');
});

const P = { id: 'promo-trutro', nombre: 'Promoción Individual Trutro', precio: 6200 };
const Q = { id: 'bowl-mix', nombre: 'Bowl Mix', precio: 5990 };

test('agregar con persona distinta crea líneas separadas', () => {
  let l = agregar([], P, 'Ana');
  l = agregar(l, P, 'Beto');
  l = agregar(l, P, 'Ana');
  assert.deepEqual(l.map((x) => [x.para, x.cant]), [['Ana', 2], ['Beto', 1]]);
});

test('quitar respeta a la persona', () => {
  const l = agregar(agregar([], P, 'Ana'), P, 'Beto');
  assert.deepEqual(quitar(l, P.id, 'Ana').map((x) => x.para), ['Beto']);
});

test('mensaje agrupa por persona y añade retiro', () => {
  const m = mensaje(agregar(agregar([], P, 'Ana'), Q, 'Beto'), 'ChickenRolla', { entrega: { modo: 'retiro', hora: '13:00' } });
  assert.match(m, /Ana:\n• 1 × Promoción Individual Trutro/);
  assert.match(m, /Beto:\n• 1 × Bowl Mix/);
  assert.match(m, /Retiro en el local: 13:00/);
  assert.match(m, /Total referencial: \$ 12\.190/);
});

test('mensaje delivery dice "delivery por mi cuenta"', () => {
  assert.match(mensaje(agregar([], P), 'X', { entrega: { modo: 'delivery', hora: 'lo antes posible' } }), /Delivery por mi cuenta: lo antes posible/);
});

test('horasRetiro lunes 12:05 → hoy desde 12:30 cada 30 hasta 19:30', () => {
  const r = horasRetiro(new Date('2026-11-30T15:05:00Z'), H);
  assert.equal(r.dia, 'hoy');
  assert.equal(r.horas[0], 'lo antes posible');
  assert.equal(r.horas[1], '12:30');
  assert.equal(r.horas.at(-1), '19:30');
});

test('horasRetiro domingo 17:00 → mañana desde 11:30, sin "lo antes posible"', () => {
  const r = horasRetiro(new Date('2026-11-29T20:00:00Z'), H);
  assert.equal(r.dia, 'mañana');
  assert.equal(r.horas[0], '11:30');
  assert.ok(!r.horas.includes('lo antes posible'));
});

test('horasRetiro lunes 09:00 (antes de abrir) → hoy desde 11:30', () => {
  const r = horasRetiro(new Date('2026-11-30T12:00:00Z'), H);
  assert.equal(r.dia, 'hoy');
  assert.equal(r.horas[0], '11:30');
});

test('horasRetiro sábado 15:00 → última 15:30 (cierre 16:00 menos 30)', () => {
  const r = horasRetiro(new Date('2026-12-05T18:00:00Z'), H);
  assert.equal(r.horas.at(-1), '15:30');
  assert.ok(!r.horas.includes('16:00'));
});

test('horasRetiro con feriado mañana salta al día siguiente', () => {
  const r = horasRetiro(new Date('2026-12-07T23:30:00Z'), H, ['2026-12-08']);
  assert.equal(r.dia, 'el miércoles');
});

test('limpiar descarta JSON viejo o inválido', () => {
  assert.deepEqual(limpiar('x'), []);
  assert.deepEqual(limpiar(null), []);
  assert.deepEqual(limpiar([{ id: 'a', nombre: 'A', cant: 1 }]), []);
  assert.deepEqual(limpiar([{ id: 'a', nombre: 'A', precio: 100, cant: 0 }]), []);
  assert.equal(limpiar([{ id: 'a', nombre: 'A', precio: 100, cant: 2 }, { id: 'b' }]).length, 1);
});

test('enlaceWhatsApp conserva & # emoji y saltos', () => {
  const u = enlaceWhatsApp('56931389599', 'Pan & queso #2 🍗\nÑuñoa');
  assert.equal(decodeURIComponent(u.split('text=')[1]), 'Pan & queso #2 🍗\nÑuñoa');
});

test('horasRetiro fuera de horario da el día absoluto para el mensaje (no "mañana")', () => {
  const r = horasRetiro(new Date('2026-11-29T20:00:00Z'), H);
  assert.equal(r.dia, 'mañana');
  assert.equal(r.fecha, 'lunes 30/11');
});

test('horasRetiro hoy también trae la fecha absoluta', () => {
  assert.equal(horasRetiro(new Date('2026-11-30T15:05:00Z'), H).fecha, 'lunes 30/11');
});
