// Carta literal de ChickenRolla. Fuente: su tienda Justo (www.chickenrolla.com/pedir y /llms-full.txt), 29-11-2026.
// Nombres, descripciones y precios copiados tal cual; no parafrasear. `foto` = archivo en src/assets/fotos/.

export type Item = { id: string; nombre: string; descripcion?: string; precio: number; foto?: string };
export type Categoria = { id: string; nombre: string; items: Item[] };

const i = (id: string, nombre: string, precio: number, descripcion?: string, foto: string | null = id): Item =>
  ({ id, nombre, precio, ...(descripcion ? { descripcion } : {}), ...(foto ? { foto } : {}) });

export const carta: Categoria[] = [
  {
    id: 'pollos', nombre: 'Pollos', items: [
      i('1-4-pollo-trutro', '1/4 Pollo Trutro', 5000, 'Receta familiar.'),
      i('pollo-entero', 'Pollo Entero', 16500, 'Receta familiar.'),
      i('1-4-pollo-pechuga', '1/4 Pollo Pechuga', 5500, 'Receta familiar.'),
      i('medio-pollo-pechuga-trutro', 'Medio Pollo (Pechuga + Trutro)', 9800, 'Receta familiar.'),
      i('promocion-familiar', 'Promoción Familiar', 23500, 'Pollo Entero (trozado en 4 partes) + 1 KG de Papas Fritas'),
      i('promocion-individual-pechuga', 'Promoción Individual Pechuga', 6800, 'Pechuga de Pollo Asada + 170g de Papas Fritas'),
      i('promocion-individual-trutro', 'Promoción Individual Trutro', 6200, 'Trutro de Pollo Asado + 170g de Papas Fritas'),
      i('promocion-para-2', 'Promoción para 2', 13500, '1/2 Pollo (trutro y pechuga) + 500g de Papas Fritas'),
    ],
  },
  {
    id: 'papas-fritas', nombre: 'Papas fritas', items: [
      i('papas-fritas-familiar', 'Papas Fritas Familiar', 10200, '1 Kg de Papas Fritas (4-5 personas).'),
      i('papas-fritas-doble', 'Papas Fritas Doble', 5500, '500 G de papas fritas (2-3 personas).'),
      i('papas-fritas-individual', 'Papas Fritas Individual', 3200, 'Tradicionales'),
    ],
  },
  {
    id: 'ensaladas', nombre: 'Ensaladas', items: [
      i('bowl-mix', 'Bowl Mix', 5990, 'Base de lechuga costina, lechuga hidropónica, choclo, pepino, zanahoria rallada, palta, tomate y huevo duro + aderezo a elección.'),
      i('chilena', 'Chilena', 2400, 'Tamaño individual.'),
      i('ensalada-camaron', 'Ensalada Camarón', 7590, 'Base lechuga costina, lechuga hidropónica, palta, zanahoria, tomate cherry, palmitos, camarones + aderezo a elección.'),
      i('ensalada-chickenrolla', 'Ensalada ChickenRolla', 6990, 'Base lechuga costina, lechuga hidropónica, slices de pollo apanado, tomates cherry, palta, choclo + aderezo a elección.'),
      i('gohan-de-camaron', 'Gohan de Camarón', 7590, 'Base de arroz, camarones, queso Crema, palmitos, cebollín y palta + Salsa de soya o Teriyaki a elección.'),
      i('gohan-de-pollo', 'Gohan de Pollo', 6990, 'Base de Arroz, slices de pollo apanado, queso crema, cebollín, champiñones salteados y palta + Salsa de soya o Teriyaki a elección.'),
      i('habas-cebolla', 'Habas Cebolla', 2400, 'Tamaño individual.'),
      i('lechuga-choclo', 'Lechuga Choclo', 2000, 'Tamaño individual.'),
    ],
  },
  {
    id: 'aderezos', nombre: 'Aderezos', items: [
      i('cesar-especial', 'César Especial', 790, 'Mayonesa, mostaza, sal, pimienta y limón'),
      i('limoneta', 'Limoneta', 790, 'Limón, aceite de oliva, sal y pimienta'),
      i('mostaza-miel', 'Mostaza Miel', 790, 'Mostaza y miel natural'),
    ],
  },
  {
    id: 'platos-preparados', nombre: 'Platos preparados', items: [
      i('fettuccinis-al-pesto', 'Fettuccinis al Pesto', 6200, 'Pasta al huevo con pesto de la casa.'),
      i('gratin-de-zapallo-italiano-y-pollo', 'Gratín de Zapallo Italiano y Pollo', 5990, 'Guiso de zapallo italiano y pollo, gratinado con queso parmesano.'),
      i('guiso-de-espinacas-con-carne', 'Guiso de Espinacas con Carne', 6200, 'Guiso de espinacas, carne molida (6% grasa), choclo, pimentón rojo y queso mozzarella.'),
      i('lasana-bolonesa', 'Lasaña Boloñesa', 6200, 'Lasaña tradicional con salsa blanca, boloñesa y queso parmesano.'),
      i('lentejas-con-huevo-duro-rallado', 'Lentejas con Huevo Duro Rallado', 4990, 'Receta Tradicional'),
      i('macarrones-con-queso-cheddar-y-tocino-crispy', 'Macarrones con Queso Cheddar y Tocino Crispy', 6200, 'Macarrones con queso al estilo chickenrolla.'),
      i('pastel-de-choclo', 'Pastel de Choclo', 6200, 'Receta criolla.'),
      i('pollo-frito-pina-con-arroz-chaufan', 'Pollo Frito Piña con Arroz Chaufán', 5990, 'Pollo rebozado y crujiente, con trozos de piña y salsa agridulce, acompañado de arroz y verduras salteadas'),
      i('porcion-de-arroz', 'Porción de Arroz', 2500, 'Arroz graneado.'),
    ],
  },
  {
    id: 'postres', nombre: 'Postres', items: [
      i('leche-asada', 'Leche Asada', 3900, 'Receta Tradicional. Envase 400 g.'),
      i('manjarate', 'Manjarate', 3000),
      i('suspiro-limeno', 'Suspiro Limeño', 3000),
      i('tres-leches', 'Tres Leches', 3000, 'Bizcocho bañado en tres leches y decorado con merengue.'),
    ],
  },
  {
    id: 'extras', nombre: 'Extras', items: [
      i('cubiertos', 'Cubiertos', 300, 'Cuchillo, tenedor y cuchara.', null),
    ],
  },
];

export const itemPorId = (id: string) => carta.flatMap((c) => c.items).find((x) => x.id === id);
