import { test } from 'node:test';
import assert from 'node:assert/strict';
import { agregar, quitar, total, cantidad, mensaje, enlaceWhatsApp, numeroWhatsApp } from '../src/lib/pedido.ts';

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
  assert.match(mensaje(agregar([], b), 'X', 'sin cebolla'), /\nNota: sin cebolla\n/);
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
