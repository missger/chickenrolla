import { ahoraEnSantiago, isoDia, minutos, type Horario } from './horario.ts';

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

/** Qué olla mostrar: la de hoy mientras el local no haya cerrado; si no, la del próximo día abierto que tenga olla. */
export function ollaDelDia<T>(now: Date, olla: Record<number, T[]>, horario: Horario, feriados: readonly string[] = []): { titulo: string; dia: number; platos: T[] } {
  const { dia, min, fecha } = ahoraEnSantiago(now);
  for (let d = 0; d <= 14; d++) {
    const idx = (dia + d) % 7;
    const h = feriados.includes(isoDia(fecha, d)) ? null : horario[idx];
    const platos = olla[idx];
    if (!h || !platos?.length) continue;
    if (d === 0 && min >= minutos(h[1])) continue;
    const titulo = d === 0 ? 'Hoy en la olla' : d === 1 ? 'Mañana en la olla' : `El ${DIAS[idx]} en la olla`;
    return { titulo, dia: idx, platos };
  }
  return { titulo: 'La olla vuelve pronto', dia: -1, platos: [] };
}
