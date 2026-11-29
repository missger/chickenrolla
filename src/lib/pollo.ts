import { ahoraEnSantiago, isoDia, minutos, type Horario } from './horario.ts';

export type EstadoPollo = { nivel: 'cerrado' | 'hay' | 'ultimos'; texto: string };

/** "¿Queda pollo?" por horario: en la última hora antes del cierre avisa que pueden quedar pocos. */
export function estadoPollo(now: Date, horario: Horario, feriados: readonly string[] = []): EstadoPollo {
  const { dia, min, fecha } = ahoraEnSantiago(now);
  const h = feriados.includes(isoDia(fecha, 0)) ? null : horario[dia];
  if (!h || min < minutos(h[0]) || min >= minutos(h[1])) return { nivel: 'cerrado', texto: 'Asador apagado: déjanos tu pedido para la próxima apertura' };
  if (min >= minutos(h[1]) - 60) return { nivel: 'ultimos', texto: 'Últimos pollos del día: escríbenos antes de venir' };
  return { nivel: 'hay', texto: 'Pollos saliendo del asador' };
}
