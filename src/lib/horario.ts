export type Horario = Record<number, readonly [string, string] | null>;
export type Estado = { abierto: boolean; texto: string };

const ZONA = 'America/Santiago';
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const DIA_IDX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export const minutos = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

export function ahoraEnSantiago(now: Date) {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: ZONA, weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now);
  const v = (t: string) => partes.find((p) => p.type === t)!.value;
  return {
    dia: DIA_IDX[v('weekday')],
    min: Number(v('hour')) * 60 + Number(v('minute')),
    fecha: Date.UTC(Number(v('year')), Number(v('month')) - 1, Number(v('day'))),
  };
}

/** 'YYYY-MM-DD' del día calendario de Santiago desplazado `d` días. */
export const isoDia = (fechaUtc: number, d: number) => new Date(fechaUtc + d * 86_400_000).toISOString().slice(0, 10);

/** Estado abierto/cerrado calculado siempre en hora de Santiago. `feriados` en formato 'YYYY-MM-DD'. */
export function estadoAbierto(now: Date, horario: Horario, feriados: readonly string[] = []): Estado {
  const { dia, min, fecha } = ahoraEnSantiago(now);
  const esFeriado = (d: number) => feriados.includes(isoDia(fecha, d));
  const hoy = esFeriado(0) ? null : horario[dia];
  if (hoy && min >= minutos(hoy[0]) && min < minutos(hoy[1])) {
    return { abierto: true, texto: `Abierto ahora · cierra ${hoy[1]}` };
  }
  if (hoy && min < minutos(hoy[0])) {
    return { abierto: false, texto: `Cerrado · abre hoy ${hoy[0]}` };
  }
  const cerrado = esFeriado(0) && horario[dia] ? 'Cerrado por feriado' : 'Cerrado';
  for (let d = 1; d <= 14; d++) {
    const idx = (dia + d) % 7;
    const h = esFeriado(d) ? null : horario[idx];
    if (h) {
      const cuando = d === 1 ? 'mañana' : `el ${DIAS[idx]}`;
      return { abierto: false, texto: `${cerrado} · abre ${cuando} ${h[0]}` };
    }
  }
  return { abierto: false, texto: cerrado };
}
