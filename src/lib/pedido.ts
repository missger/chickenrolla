// Kit app · lógica pura del "armar pedido → WhatsApp". Sin DOM: se prueba con tsx --test.
import { formatoPrecio } from './precio.ts';

export type Producto = { id: string; nombre: string; precio: number };
export type Linea = Producto & { cant: number };

export function agregar(lista: readonly Linea[], p: Producto): Linea[] {
  const i = lista.findIndex((l) => l.id === p.id);
  if (i < 0) return [...lista, { ...p, cant: 1 }];
  return lista.map((l, j) => (j === i ? { ...l, cant: l.cant + 1 } : l));
}

export function quitar(lista: readonly Linea[], id: string): Linea[] {
  if (!lista.some((l) => l.id === id)) return [...lista];
  return lista.map((l) => (l.id === id ? { ...l, cant: l.cant - 1 } : l)).filter((l) => l.cant > 0);
}

export const total = (lista: readonly Linea[]) => lista.reduce((s, l) => s + l.precio * l.cant, 0);
export const cantidad = (lista: readonly Linea[]) => lista.reduce((s, l) => s + l.cant, 0);

export function mensaje(lista: readonly Linea[], local: string, nota?: string): string {
  const lineas = lista.map((l) => `• ${l.cant} × ${l.nombre} (${formatoPrecio(l.precio * l.cant)})`);
  return [
    `Hola ${local}, quiero pedir:`,
    ...lineas,
    `Total referencial: ${formatoPrecio(total(lista))}`,
    ...(nota?.trim() ? [`Nota: ${nota.trim()}`] : []),
    '(Pedido armado en su web)',
  ].join('\n');
}

/** Celular chileno → "569XXXXXXXX". Fijos y enlaces wa.me/message (sin número) → null. */
export function numeroWhatsApp(entrada?: string | null): string | null {
  if (!entrada || /wa\.me\/message/i.test(entrada)) return null;
  const d = entrada.replace(/\D/g, '');
  const n = d.length === 9 ? '56' + d : d;
  return /^569\d{8}$/.test(n) ? n : null;
}

export const enlaceWhatsApp = (numero: string, texto: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
