/*
 * Catálogo de productos y combos.
 *
 * Para agregar un producto, copia un objeto de PRODUCTS y cambia sus campos:
 *   id        identificador único, sin espacios (se usa en el carrito)
 *   name      nombre visible
 *   note      (opcional) texto pequeño junto al nombre, p. ej. "Calibre grande"
 *   unit      presentación: "Unidad", "Caja X 6"...
 *   price     precio en pesos, solo números (2500, no "$2.500")
 *   image     ruta de la imagen dentro de assets/
 *   category  una de las claves de CATEGORIES (luces, voladores, bengalas, tortas)
 *   video     (opcional) link de YouTube o solo su ID; si no hay, deja ""
 *   tags      (opcional) lista de claves de TAGS: ["masVendido", "nuevo", "ninos", "bajoPedido", "parejas", "recomendada"]
 *   hidden    (opcional) true para ocultarlo del catálogo sin borrarlo
 *   comingSoon (opcional) true para mostrarlo como "Muy pronto disponible"; se pide bajo encargo
 */

const CATEGORIES = {
  luces: "Luces",
  voladores: "Voladores",
  bengalas: "Bengalas",
  tortas: "Tortas",
  combos: "Combos",
};

const TAGS = {
  masVendido: "Más vendido",
  nuevo: "Nuevo",
  ninos: "Ideal para niños",
  bajoPedido: "Bajo pedido",
  parejas: "Ideal para parejas",
  recomendada: "Recomendada",
};

const IMG = "assets/fotosPolvora/";

const PRODUCTS = [
  {
    id: "chispitas",
    name: "Chispitas",
    unit: "Caja X 6",
    price: 2500,
    image: IMG + "PYRO-SPARKLER-2025-Photoroom-1000x1000.jpg",
    category: "luces",
    video: "",
    tags: ["ninos"], // EJEMPLO: revisa las etiquetas
  },
  {
    id: "volador5",
    comingSoon: false,
    name: "Volador 5 Golpes",
    unit: "Unidad",
    price: 8000,
    image: IMG + "VOLADOR-5G-2025-Photoroom-1000x743.jpg",
    category: "voladores",
    video: "https://www.youtube.com/watch?v=CF5btVhdaVM",
    tags: [],
  },
  {
    id: "volador15",
    comingSoon: true,
    name: "Volador 15 Golpes",
    unit: "Unidad",
    price: 17000,
    image: IMG + "optimizadas/volador15golpes.webp",
    category: "voladores",
    video: "",
    tags: [],
  },
  {
    id: "bengalas15",
    name: "Bengalas 15 T",
    unit: "Unidad",
    price: 8000,
    image: IMG + "Bengala15T2.jpg",
    category: "bengalas",
    video: "https://www.youtube.com/watch?v=oqNYTUxkSxU",
    tags: [],
  },
  {
    id: "bengalas30",
    name: "Bengalas 30 T",
    unit: "Unidad",
    price: 13000,
    image: IMG + "Bengala30T2.jpg",
    category: "bengalas",
    video: "https://www.youtube.com/watch?v=6_wo0XkOlUM",
    tags: [],
  },
  {
    id: "krazy",
    comingSoon: true,
    name: "Fuente Krazy",
    unit: "Unidad",
    price: 8000,
    image: IMG + "MINI-FUENTE-2025-Photoroom-1000x743.jpg",
    category: "luces",
    video: "https://www.youtube.com/watch?v=jJLgM5ReM_M",
    tags: [],
  },
  {
    id: "rosita",
    comingSoon: true,
    name: "Rosita",
    unit: "Unidad",
    price: 2500,
    image: IMG + "Rosita.jpeg",
    category: "luces",
    video: "https://www.youtube.com/watch?v=1WggsHwc77A",
    tags: [],
  },
  {
    id: "silver",
    comingSoon: false,
    name: "Volcán Silver",
    unit: "Unidad",
    price: 8000,
    image: IMG + "SILVER-2025-Photoroom-1000x743.jpg",
    category: "luces",
    video: "https://www.youtube.com/watch?v=EZ4UUxb5baY",
    tags: [],
  },
  {
    id: "voladores",
    comingSoon: true,
    hidden: true,
    name: "Voladores",
    unit: "Unidad",
    price: 4000,
    image: IMG + "apolo-1000x1333.jpg",
    category: "voladores",
    video: "https://www.youtube.com/watch?v=sOvV8oSzePg",
    tags: [],
  },
  {
    id: "minivolcan",
    name: "Mini Volcán",
    unit: "Unidad",
    price: 2000,
    image: IMG + "Mini-Volcan-scaled-1000x750.jpg",
    category: "luces",
    video: "",
    tags: [],
  },
  {
    id: "superblitz",
    comingSoon: false,
    name: "Super Blitz",
    unit: "Unidad",
    price: 8000,
    image: IMG + "SUPER-BLITZ-2025-Photoroom-1000x1000.jpg",
    category: "luces",
    video: "https://www.youtube.com/watch?v=CVUDGf4KmmE",
    tags: [],
  },
  {
    id: "spinner",
    name: "Spinner Corredores",
    note: "Wheels",
    unit: "Unidad",
    price: 30000,
    image: IMG + "spinner.jpg",
    category: "luces",
    video: "https://www.youtube.com/shorts/V_6rBLT4p08",
    tags: ["nuevo"],
  },
  {
    id: "medusas",
    name: "Medusas",
    note: "Hundred Flames Jellyfish",
    unit: "Unidad",
    price: 40000,
    image: IMG + "medusas.jpg",
    category: "luces",
    video: "https://www.youtube.com/shorts/EzLybUW1MJQ",
    tags: ["nuevo"],
  },
  {
    id: "globos",
    comingSoon: false,
    name: "Globo de los Deseos",
    unit: "Unidad",
    price: 15000,
    image: IMG + "optimizadas/globos.webp",
    category: "luces",
    video: "https://www.youtube.com/watch?v=VBi4eMxf7A0",
    tags: ["parejas"],
  },
  {
    id: "gatlingG",
    comingSoon: false,
    name: "Gatling Grande",
    unit: "Unidad",
    price: 180000,
    image: IMG + "GATLING-WEB-Photoroom-1000x1000.jpg",
    category: "tortas",
    video: "https://www.youtube.com/watch?v=KZ4B215lUBI",
    tags: ["nuevo"], // EJEMPLO: revisa las etiquetas
  },
  {
    id: "gatlingP",
    comingSoon: true,
    name: "Gatling pequeña",
    unit: "Unidad",
    price: 90000,
    image: IMG + "GATLING-SMALL-WEB-Photoroom-1000x1000.jpg",
    category: "tortas",
    video: "https://www.youtube.com/watch?v=YvBmWiXr15A",
    tags: [],
  },
  {
    id: "torta16",
    comingSoon: false,
    name: "Torta 16 T",
    unit: "Unidad",
    price: 50000,
    image: IMG + "Aquiles-16T-1000x1040.jpg",
    category: "tortas",
    video: "https://www.youtube.com/watch?v=naM3-DJ5oSA",
    tags: [],
  },
  {
    id: "torta25",
    comingSoon: false,
    name: "Torta 25 T",
    unit: "Unidad",
    price: 78000,
    image: IMG + "optimizadas/angry.webp",
    category: "tortas",
    video: "https://www.youtube.com/watch?v=8c8Tw8sblWs",
    tags: [],
  },
  {
    id: "torta36",
    comingSoon: false,
    name: "Torta 36 T",
    unit: "Unidad",
    price: 105000,
    image: IMG + "optimizadas/panzer.webp",
    category: "tortas",
    video: "https://www.youtube.com/watch?v=UDXweuJJN5E",
    tags: ["recomendada"],
  },
  {
    id: "torta36g",
    comingSoon: false,
    name: "Torta 36 T",
    note: "Calibre grande",
    unit: "Unidad",
    price: 215000,
    image: IMG + "optimizadas/torta36-calibre-grande.webp",
    category: "tortas",
    video: "",
    tags: [],
  },
  {
    id: "torta50",
    comingSoon: true,
    name: "Torta 50 T",
    note: "Calibre Mediano",
    unit: "Unidad",
    price: 190000,
    image: IMG + "optimizadas/apocalypto.webp",
    category: "tortas",
    video: "https://www.youtube.com/watch?v=dpNZZ4J6epg",
    tags: [],
  },
  {
    id: "torta64",
    comingSoon: true,
    hidden: true,
    name: "Torta 64 T",
    note: "Calibre grande",
    unit: "Unidad",
    price: 650000,
    image: IMG + "Jurassic-Park-64T-scaled-1000x1081.jpg",
    category: "tortas",
    video: "https://www.youtube.com/watch?v=-IvuM5fVUxQ",
    tags: ["bajoPedido"],
  },
  {
    id: "torta100",
    comingSoon: false,
    name: "Torta 100 T",
    unit: "Unidad",
    price: 350000,
    image: IMG + "COSA-2025-Photoroom-1000x1333.jpg",
    category: "tortas",
    video: "https://www.youtube.com/watch?v=wzlzNwOl7X8",
    tags: ["masVendido", "bajoPedido"], // EJEMPLO: revisa las etiquetas
  },
  {
    id: "torta200",
    comingSoon: false,
    name: "Torta 200 T",
    unit: "Unidad",
    price: 665000,
    image: IMG + "ZOMBI-2025-Photoroom-1000x1333.jpg",
    category: "tortas",
    video: "https://www.youtube.com/watch?v=9UuhOjl7hjo",
    tags: ["bajoPedido"],
  },
  {
    id: "torta600",
    comingSoon: false,
    name: "Torta 600 T",
    unit: "Unidad",
    price: 2200000,
    image: IMG + "torta-rain-forest.png",
    category: "tortas",
    video: "https://www.youtube.com/watch?v=rqAfdvJczdw",
    tags: ["bajoPedido"],
  },
];

/*
 * Combos.
 *   items   lista de [id del producto, cantidad]; el ahorro se calcula solo
 *           comparando "price" con la suma de los productos por separado
 *           (precio del catálogo × cantidad).
 *   image   imagen de portada (puede ser la de uno de sus productos)
 */
const COMBOS = [
  {
    id: "combo-familiar",
    name: "Combo Fiesta Familiar",
    description: "Una torta, voladores y volcanes para una noche completa.",
    items: [
      ["torta16", 1],
      ["volador5", 3],
      ["silver", 2],
    ],
    price: 83000,
    image: IMG + "Aquiles-16T-1000x1040.jpg",
  },
  {
    id: "combo-anio-nuevo",
    name: "Combo Año Nuevo",
    description: "Para recibir el año con todo el cielo encendido.",
    items: [
      ["torta36", 1],
      ["bengalas30", 2],
      ["volador5", 2],
    ],
    price: 139000,
    image: IMG + "optimizadas/panzer.webp",
  },
];
