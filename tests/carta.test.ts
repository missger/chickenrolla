import { test } from 'node:test';
import assert from 'node:assert/strict';
import { carta } from '../src/data/carta.ts';
import { negocio } from '../src/data/negocio.ts';
import { resenas } from '../src/data/resenas.ts';

const items = () => carta.flatMap((c) => c.items);
const precio = (n: string) => items().find((i) => i.nombre === n)?.precio;

test('la carta tiene las 7 categorías de Justo en orden', () =>
  assert.deepEqual(carta.map((c) => c.nombre), ['Pollos', 'Papas fritas', 'Ensaladas', 'Aderezos', 'Platos preparados', 'Postres', 'Extras']));

test('36 productos con ids únicos', () => {
  const ids = items().map((i) => i.id);
  assert.equal(ids.length, 36);
  assert.equal(new Set(ids).size, 36);
});

test('precios literales clave', () => {
  assert.equal(precio('Promoción Familiar'), 23500);
  assert.equal(precio('Pollo Entero'), 16500);
  assert.equal(precio('1/4 Pollo Trutro'), 5000);
  assert.equal(precio('Papas Fritas Individual'), 3200);
  assert.equal(precio('Leche Asada'), 3900);
  assert.equal(precio('Porción de Arroz'), 2500);
  assert.equal(precio('Cubiertos'), 300);
});

test('ninguna descripción queda truncada', () =>
  assert.ok(items().every((i) => !i.descripcion?.includes('…'))));

test('horario L–V 11–20, sáb y dom 11–16', () => {
  assert.deepEqual(negocio.horario[1], ['11:00', '20:00']);
  assert.deepEqual(negocio.horario[5], ['11:00', '20:00']);
  assert.deepEqual(negocio.horario[0], ['11:00', '16:00']);
  assert.deepEqual(negocio.horario[6], ['11:00', '16:00']);
});

test('whatsapp del local en formato wa.me', () => assert.equal(negocio.whatsapp, '56931389599'));

test('reseñas con autor y texto', () => {
  assert.ok(resenas.length >= 6);
  assert.ok(resenas.every((r) => r.autor && r.texto));
});

test('feriados vacío hasta que el dueño confirme si abre (no se inventa cierre)', () => {
  assert.equal(negocio.feriados.length, 0);
});

test('reseña de Cata Paz completa y literal (incluye el pedido de Pluxee)', () => {
  const r = resenas.find((x) => x.autor === 'Cata Paz')!;
  assert.ok(r.texto.endsWith('Podrían considerar pago con pluxee junaeb🥹'));
});
