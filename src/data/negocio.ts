import type { Horario } from '../lib/horario.ts';

const horario: Horario = {
  0: ['11:00', '16:00'],
  1: ['11:00', '20:00'],
  2: ['11:00', '20:00'],
  3: ['11:00', '20:00'],
  4: ['11:00', '20:00'],
  5: ['11:00', '20:00'],
  6: ['11:00', '16:00'],
};

export const negocio = {
  nombre: 'ChickenRolla',
  claim: 'Pollo asado, papas fritas y comida casera de barrio',
  direccion: 'Antonio Varas 2280, Ñuñoa',
  referencia: 'Local D · con estacionamiento',
  whatsapp: '56931389599',
  telefonoVisible: '+56 9 3138 9599',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ChickenRolla%2C+Antonio+Varas+2280%2C+%C3%91u%C3%B1oa',
  instagram: '@chickenrolla_cl',
  instagramUrl: 'https://www.instagram.com/chickenrolla_cl/',
  uberUrl: 'https://www.ubereats.com/cl/store/chickenrolla/yJABaS-LXBObYC7HVFDqJw',
  googleNota: '4,7',
  googleResenas: 26,
  uberNota: '4.7',
  uberCalificaciones: '1.000+',
  horario,
  /** [PENDIENTE] ¿Abre en feriados? Ninguna fuente lo dice: vacío hasta que el dueño confirme (no se inventa un cierre). */
  feriados: [] as readonly string[],
  horarioTexto: [
    { dias: 'Lunes a viernes', horas: '11:00 – 20:00' },
    { dias: 'Sábado y domingo', horas: '11:00 – 16:00' },
  ],
} as const;
