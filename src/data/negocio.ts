import type { Horario } from '../lib/horario.ts';

export const nombre = 'Toulouse Café Bistró';
export const claim = 'Un rincón de Francia en Santiago';
export const direccion = 'La Concepción 343, local 105, Providencia';
export const referencia = 'A pasos del metro Pedro de Valdivia';
export const telefono = '+56 9 7122 1078';
export const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Cafeter%C3%ADa+Toulouse%2C+La+Concepci%C3%B3n+343%2C+Providencia';
export const whatsappUrl = 'https://wa.me/56971221078';
export const instagramUrl = 'https://www.instagram.com/toulouse_chile/';
export const instagram = '@toulouse_chile';

/** [POR CONFIRMAR] Horario referencial. 0 = domingo. */
export const horario: Horario = {
  0: null,
  1: ['08:00', '19:00'],
  2: ['08:00', '19:00'],
  3: ['08:00', '19:00'],
  4: ['08:00', '19:00'],
  5: ['08:00', '19:00'],
  6: ['08:00', '14:00'],
};

/**
 * Feriados de Chile (cerrado). [VERIFICAR] contra el calendario oficial cada año;
 * los de 2027 que se trasladan por ley pueden cambiar.
 */
export const feriados: readonly string[] = [
  '2026-12-08', '2026-12-25',
  '2027-01-01', '2027-03-26', '2027-03-27', '2027-05-01', '2027-05-21', '2027-06-21',
  '2027-06-28', '2027-07-16', '2027-08-15', '2027-09-18', '2027-09-19', '2027-10-11',
  '2027-10-31', '2027-11-01', '2027-12-08', '2027-12-25',
];

export const horarioTexto = [
  { dias: 'Lunes a viernes', horas: '08:00 – 19:00' },
  { dias: 'Sábado', horas: '08:00 – 14:00' },
  { dias: 'Domingo y festivos', horas: 'Cerrado' },
];
