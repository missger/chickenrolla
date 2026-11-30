// Kit app · lógica pura del "armar pedido → WhatsApp". Sin DOM: se prueba con tsx --test.
// ChickenRolla: retiro u otra entrega con hora, y pedido grupal (cada línea puede llevar `para`).
import { formatoPrecio } from './precio.ts';
import { ahoraEnSantiago, isoDia, minutos, type Horario } from './horario.ts';

export type Producto = { id: string; nombre: string; precio: number };
export type Linea = Producto & { cant: number; para?: string };
export type Entrega = { modo: 'retiro' | 'delivery'; hora: string };

const misma = (l: Linea, id: string, para?: string) => l.id === id && (l.para ?? '') === (para?.trim() ?? '');

export function agregar(lista: readonly Linea[], p: Producto, para?: string): Linea[] {
  const quien = para?.trim() || undefined;
  const i = lista.findIndex((l) => misma(l, p.id, quien));
  if (i < 0) return [...lista, { id: p.id, nombre: p.nombre, precio: p.precio, cant: 1, ...(quien ? { para: quien } : {}) }];
  return lista.map((l, j) => (j === i ? { ...l, cant: l.cant + 1 } : l));
}

export function quitar(lista: readonly Linea[], id: string, para?: string): Linea[] {
  if (!lista.some((l) => misma(l, id, para))) return [...lista];
  return lista.map((l) => (misma(l, id, para) ? { ...l, cant: l.cant - 1 } : l)).filter((l) => l.cant > 0);
}

export const total = (lista: readonly Linea[]) => lista.reduce((s, l) => s + l.precio * l.cant, 0);
export const cantidad = (lista: readonly Linea[]) => lista.reduce((s, l) => s + l.cant, 0);

const linea = (l: Linea) => `• ${l.cant} × ${l.nombre} (${formatoPrecio(l.precio * l.cant)})`;

export function mensaje(lista: readonly Linea[], local: string, opciones: { entrega?: Entrega; nota?: string } = {}): string {
  const { entrega, nota } = opciones;
  const personas = [...new Set(lista.map((l) => l.para ?? ''))];
  const cuerpo = personas.length === 1 && personas[0] === ''
    ? lista.map(linea)
    : personas.flatMap((p) => [`${p || 'Sin nombre'}:`, ...lista.filter((l) => (l.para ?? '') === p).map(linea)]);
  return [
    `Hola ${local}, quiero pedir:`,
    ...cuerpo,
    `Total referencial: ${formatoPrecio(total(lista))}`,
    ...(entrega ? [entrega.modo === 'retiro' ? `Retiro en el local: ${entrega.hora}` : `Delivery por mi cuenta: ${entrega.hora}`] : []),
    ...(nota?.trim() ? [`Nota: ${nota.trim()}`] : []),
    '(Pedido armado en su web)',
  ].join('\n');
}

/** Valida lo leído de localStorage: descarta formatos viejos o corruptos en vez de romper la hoja. */
export function limpiar(datos: unknown): Linea[] {
  if (!Array.isArray(datos)) return [];
  return datos.filter((l): l is Linea =>
    !!l && typeof l === 'object' &&
    typeof l.id === 'string' && typeof l.nombre === 'string' &&
    Number.isFinite(l.precio) && l.precio >= 0 &&
    Number.isInteger(l.cant) && l.cant > 0 &&
    (l.para === undefined || typeof l.para === 'string'));
}

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

/**
 * Horas de retiro ofrecibles: desde ahora + `margen` (redondeado a `paso`) hasta el cierre − 30 min.
 * Si hoy ya no queda ninguna, las del próximo día abierto desde la apertura + 30 min.
 * "lo antes posible" solo si el local está abierto ahora. `dia` es la etiqueta para la hoja; `fecha` ("lunes 30/11") va en el mensaje.
 */
export function horasRetiro(now: Date, horario: Horario, feriados: readonly string[] = [], paso = 30, margen = 20): { dia: string; fecha: string; horas: string[] } {
  const { dia, min, fecha } = ahoraEnSantiago(now);
  for (let d = 0; d <= 14; d++) {
    const idx = (dia + d) % 7;
    const h = feriados.includes(isoDia(fecha, d)) ? null : horario[idx];
    if (!h) continue;
    const abre = minutos(h[0]), ultima = minutos(h[1]) - 30;
    let desde = abre + 30;
    if (d === 0) desde = Math.max(desde, Math.ceil((min + margen) / paso) * paso);
    const horas: string[] = [];
    for (let m = desde; m <= ultima; m += paso) horas.push(hhmm(m));
    if (!horas.length) continue;
    const abierto = d === 0 && min >= abre && min < minutos(h[1]);
    const [, mm, dd] = isoDia(fecha, d).split('-');
    return {
      dia: d === 0 ? 'hoy' : d === 1 ? 'mañana' : `el ${DIAS[idx]}`,
      fecha: `${DIAS[idx]} ${dd}/${mm}`, // absoluto: el dueño puede leer el mensaje otro día
      horas: abierto ? ['lo antes posible', ...horas] : horas,
    };
  }
  return { dia: '', fecha: '', horas: [] };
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
