// "Hoy en la olla": el menú del día que el dueño actualiza. 1 = lunes … 6 = sábado; el domingo no hay olla.
// [SUPUESTO] El reparto por día es un ejemplo para la demo: los platos caseros salen de las reseñas de Google
// (porotos, charquicán, cazuela, merluza con puré, costillar con puré mixto) y del IG (pollo arvejado con puré).
// Los que no están en la carta de Justo van con precio null → se muestran como [PENDIENTE precio] y sin "+".
import { itemPorId } from './carta.ts';
import type { Producto } from '../lib/pedido.ts';

export type PlatoOlla = { id: string; nombre: string; precio: number | null; foto?: string; fuente: string };

const deCarta = (id: string): PlatoOlla => {
  const it = itemPorId(id);
  if (!it) throw new Error(`Plato de carta inexistente: ${id}`);
  return { id, nombre: it.nombre, precio: it.precio, foto: it.foto, fuente: 'carta' };
};
const casero = (id: string, nombre: string, fuente: string): PlatoOlla => ({ id, nombre, precio: null, fuente });

export const olla: Record<number, PlatoOlla[]> = {
  1: [casero('porotos-granados', 'Porotos granados', 'reseñas'), deCarta('lentejas-con-huevo-duro-rallado')],
  2: [casero('charquican', 'Charquicán', 'reseñas'), deCarta('pastel-de-choclo')],
  3: [casero('cazuela', 'Cazuela', 'reseñas'), deCarta('gratin-de-zapallo-italiano-y-pollo')],
  4: [casero('pollo-arvejado', 'Pollo arvejado con puré de papas', 'Instagram'), deCarta('guiso-de-espinacas-con-carne')],
  5: [casero('merluza-con-pure', 'Merluza con puré', 'reseñas'), deCarta('macarrones-con-queso-cheddar-y-tocino-crispy')],
  6: [casero('costillar-pure-mixto', 'Costillar de cerdo al horno con puré mixto', 'reseñas'), deCarta('lasana-bolonesa')],
};

/** Solo los platos con precio conocido se pueden agregar al pedido. */
export const productosOlla = (): Producto[] =>
  Object.values(olla).flat().filter((p): p is PlatoOlla & { precio: number } => p.precio !== null)
    .map(({ id, nombre, precio }) => ({ id, nombre, precio }));
