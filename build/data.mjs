// Datos del portafolio. Todo el sitio se genera desde este archivo con `node build/gen.mjs`.
//
// Campos de un proyecto:
//   slug, title, year, format, role, client, studio, tags[], cover, tone (portada tipográfica si no hay cover)
//   reto, respuesta, quote, kpis[[valor, etiqueta]], award (galardón), link (pieza completa externa)
//   media[]: { yt, title } · { drive, title } (video de Google Drive compartido con enlace) · { video, poster, title, vertical } · { ig, kind: 'reel'|'p', title }
//   draft: true  → no se publica (falta material)

export const SITE = {
  name: 'Simón Melgarejo',
  role: 'Filmmaker & Editor',
  tagline: 'Filmmaker, editor e investigador de IA',
  description: 'Simón Melgarejo — director, filmmaker y editor. Narrativas cinematográficas, colorización y sistemas creativos potenciados por IA.',
  reel: 'KUhqdR2Sowo',
  email: ['melgarejorodriguez19', 'gmail.com'],
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/smnmelgarejo/' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/simon-melgarejo/' },
    { name: 'YouTube', url: 'https://www.youtube.com/@simonmelgarejo' }
  ]
};

export const TAGS = [
  { key: 'direccion', label: 'Dirección' },
  { key: 'cortos', label: 'Cortometrajes' },
  { key: 'color', label: 'Colorización' },
  { key: 'ia', label: 'IA generativa' },
  { key: 'edicion', label: 'Edición y redes' },
  { key: 'cubrimiento', label: 'Cubrimientos' }
];

const yt = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export const PROJECTS = [
  {
    slug: 'ums-juanse-laverde', title: 'Juanse Laverde — Unisabana Music Sessions', short: 'UMS × Juanse Laverde',
    year: 2022, format: 'Music session', role: 'Dirección, edición y color', client: 'Unisabana',
    tags: ['direccion', 'color'], cover: '/img/ums.webp',
    reto: 'Transmitir el estilo único del artista en una music session rápida pero efectiva.',
    respuesta: 'Un formato de menos de 5 minutos donde el artista hace una versión acústica de su canción.',
    media: [{ yt: 'P_eagrXXdls', title: 'Juanse Laverde — Unisabana Music Sessions' }]
  },
  {
    slug: 'elecciones-2022-unisabana-medios', title: 'Cubrimiento de elecciones 2022 — Unisabana Medios', short: 'Elecciones 2022',
    year: 2022, format: 'Transmisión en vivo', role: 'Curaduría de material en tiempo real', client: 'Unisabana Medios',
    tags: ['cubrimiento'], cover: yt('DuO8B_LhX5w'),
    reto: 'Cubrir las elecciones presidenciales de 2022 en tiempo real.',
    respuesta: 'Curar material en tiempo real para transmitirlo a través de los canales de comunicación de Unisabana Radio.',
    media: [{ yt: 'DuO8B_LhX5w', title: 'Cubrimiento de elecciones 2022' }]
  },
  {
    slug: 'el-invasor', title: 'El Invasor',
    year: 2023, format: 'Corto animado', role: 'Dirección, ilustración, animación y edición',
    tags: ['direccion', 'cortos', 'color'], cover: '/img/el-invasor.webp', award: 'Ganador · Cineminutos por el Océano',
    reto: '¿Cómo hablar del cuidado de los océanos sin conocer el mar, y hacerlo en menos de 3 días? Transmitir la urgencia ambiental bajo la estricta limitante de 60 segundos.',
    respuesta: 'Un filminuto animado con una premisa sencilla: si nosotros creamos el problema, somos nosotros quienes podemos solucionarlo. Ilustración artesanal, animación fluida y edición dinámica.',
    quote: 'Ganador de Cineminutos por el Océano, Delphinus, Cancún.',
    kpis: [['Ganador', 'Cineminutos por el Océano'], ['150k+', 'Vistas']],
    media: [{ yt: 'aStnqyI2Nmo', title: 'El Invasor' }]
  },
  {
    slug: 'staccato', title: 'Staccato',
    year: 2023, format: 'Cortometraje', role: 'Director',
    tags: ['direccion', 'cortos', 'color'], cover: '/img/staccato.webp',
    media: [{ yt: 'FCb3IisjlD0', title: 'Staccato' }]
  },
  {
    slug: 'the-book', title: 'The Book',
    year: 2023, format: 'Cortometraje', role: 'Camarógrafo y colorista',
    tags: ['cortos', 'color'], cover: '/img/the-book.webp',
    media: [{ yt: 'vLRBrxkEpnM', title: 'The Book' }]
  },
  {
    slug: 'la-vida-no-es-una', title: 'La vida no es una __',
    year: 2024, format: 'Campaña de comerciales', role: 'Dirección, montaje, VFX y color',
    tags: ['direccion', 'color'], cover: '/img/la-vida.webp',
    reto: 'Crear conciencia sobre los accidentes viales usando humor que conectara con jóvenes y adultos, y convertir una campaña educativa en un formato cautivador con alto valor de producción.',
    respuesta: 'Una micro serie que cuenta, en los lenguajes de cada género audiovisual, por qué es importante conducir con responsabilidad. Dirección cinematográfica, montaje meticuloso de VFX y una colorización atmosférica saturada.',
    quote: 'Un formato crudo y poderoso que enseña sin que se note la lección.',
    kpis: [['1.2M', 'Vistas'], ['Global', 'Alcance'], ['04', 'Episodios']],
    media: [
      { yt: 'Ehk5HtRCNKM', title: 'La vida no es una telenovela' },
      { yt: '74zQyojWL-I', title: 'La vida no es una película' },
      { yt: 'Ladhve6tn7w', title: 'La vida no es un videojuego' },
      { yt: 'QpROiPq1n_A', title: 'La vida no es una red social' }
    ]
  },
  {
    slug: 'dopamine-jara', title: 'Dopamine — Jara', short: 'Dopamine',
    year: 2024, format: 'Videoclip', role: 'Asistente de dirección', client: 'Jara',
    tags: ['direccion', 'color'], cover: '/img/dopamine.webp',
    media: [{ yt: 'yoOdx2D37ps', title: 'Dopamine — Jara' }]
  },
  {
    slug: 'un-perdon-no-es-suficiente', studio: 'Independiente', title: 'Un perdón no es suficiente',
    year: 2024, format: 'Cortometraje', role: 'Director de posproducción, DP y colorista',
    tags: ['cortos', 'color'], cover: '/img/perdon.webp',
    media: [{ drive: '1KuXJic0fXOw-w7AeqzAI1v2P5Khz6jxk', title: 'Un perdón no es suficiente' }]
  },
  {
    slug: 'marleny-arauz', studio: 'Humind', title: 'Marleny Araúz — reels de marca personal', short: 'Marleny Araúz',
    year: 2025, format: 'Reels de marca personal', role: 'Edición de video', client: 'Marleny Araúz',
    tags: ['edicion'], tone: 'clay',
    respuesta: 'Edición de reels de marca personal para Marleny Araúz.',
    media: [
      { ig: 'DIhtuvCynlJ', kind: 'p', title: 'Reel de marca personal' },
      { ig: 'DJKu4VZybgt', kind: 'p', title: 'Reel de marca personal' }
    ]
  },
  {
    slug: 'laboratorio-de-actuacion-el-vicio', studio: 'Lemon Drop', title: 'Laboratorio de actuación — El Vicio Producciones', short: 'Laboratorio de actuación',
    year: 2025, format: 'Edición de video', role: 'Postproducción', client: 'El Vicio Producciones',
    tags: ['edicion', 'color'], cover: '/img/el-vicio.webp',
    reto: 'Hacer la postproducción de un proyecto grabado en otro país.',
    respuesta: 'Postproducción con los más altos estándares de calidad.',
    media: [
      { ig: 'DMX_ZbQgxW9', kind: 'reel', title: 'Laboratorio de actuación' },
      { ig: 'DM9QRDstKP7', kind: 'reel', title: 'Laboratorio de actuación' },
      { ig: 'DNE4YpmNAP5', kind: 'reel', title: 'Laboratorio de actuación' }
    ]
  },
  {
    slug: 'hablando-como-los-locos', studio: 'Humind', title: 'Hablando como los Locos',
    year: 2025, format: 'Reels sobre podcast', role: 'Edición de video', client: 'Hablando como los Locos',
    tags: ['edicion', 'color'], tone: 'ink',
    respuesta: 'Reels a partir de los episodios del podcast Hablando como los Locos.',
    media: [{ ig: 'DQH8rlmCitW', kind: 'reel', title: 'Hablando como los Locos' }]
  },
  {
    slug: 'se-lo-digo-en-concreto', studio: 'Humind', title: 'Se lo digo en concreto',
    year: 2025, format: 'Serie vertical de opinión', role: 'Edición de video',
    tags: ['edicion'], tone: 'accent',
    respuesta: 'Edición de la serie vertical de opinión Se lo digo en concreto.',
    media: [{ ig: 'DQ9p4ShjlRh', kind: 'reel', title: 'Se lo digo en concreto' }]
  },
  {
    slug: 'sin-prisa-y-sin-pausa', studio: 'Humind', title: 'Sin prisa y sin pausa',
    year: 2026, format: 'Promocionales para serie', role: 'Edición de video',
    tags: ['edicion'], tone: 'sand',
    respuesta: 'Promocionales para la serie Sin prisa y sin pausa.',
    media: [{ ig: 'DVlfcHNDjXG', kind: 'reel', title: 'Sin prisa y sin pausa' }]
  },
  {
    slug: 'podcast-familia-y-empresas', studio: 'Humind', title: 'Podcast Familia y Empresas',
    year: 2026, format: 'Contenidos sobre podcast', role: 'Edición de video',
    tags: ['edicion'], cover: '/img/familia-y-empresas.webp', coverVertical: true,
    respuesta: 'Contenidos de video a partir de los episodios del podcast Familia y Empresas.',
    related: 'monica-gomez-jaramillo',
    media: [
      { video: '/media/ep-familia-y-empresas.mp4', poster: '/img/ep/familia-y-empresas.webp', title: 'Familia y empresas', vertical: true },
      { ig: 'DW2BMBYEZQg', kind: 'p', title: 'Familia y Empresas' }
    ]
  },
  {
    slug: 'monica-gomez-jaramillo', studio: 'Humind', title: 'Mónica Gómez Jaramillo — marca personal y edición automatizada', short: 'Mónica Gómez Jaramillo',
    year: 2026, format: 'Edición automatizada con IA', role: 'Edición de video y automatización', client: 'Mónica Gómez Jaramillo',
    tags: ['edicion', 'ia'], cover: '/img/monica-gomez.webp',
    reto: 'Editar en un día toda una parrilla de contenidos sin morir en el intento.',
    respuesta: 'Una herramienta que edita reels automáticamente, usando la misma gráfica que ya mantenía la marca: 12 piezas en 40 minutos. Además, reels de marca personal para sus redes.',
    kpis: [['12', 'Piezas'], ['40 min', 'De edición']],
    media: [
      { video: '/media/ep-legado-del-fundador.mp4', poster: '/img/ep/legado-del-fundador.webp', title: 'El legado del fundador', vertical: true },
      { video: '/media/ep-caso-pergamino.mp4', poster: '/img/ep/caso-pergamino.webp', title: 'Caso Pergamino', vertical: true },
      { video: '/media/ep-familias-no-hablan-de-dinero.mp4', poster: '/img/ep/familias-no-hablan-de-dinero.webp', title: 'Las familias no hablan de dinero', vertical: true },
      { video: '/media/ep-comprar-la-paz-con-silencio.mp4', poster: '/img/ep/comprar-la-paz-con-silencio.webp', title: 'Comprar la paz con silencio', vertical: true },
      { video: '/media/ep-espiritu-de-una-empresa-familiar.mp4', poster: '/img/ep/espiritu-de-una-empresa-familiar.webp', title: 'El espíritu de una empresa familiar', vertical: true },
      { video: '/media/ep-familia-y-empresas.mp4', poster: '/img/ep/familia-y-empresas.webp', title: 'Familia y empresas', vertical: true },
      { ig: 'DXxE25zxULT', kind: 'p', title: 'Reels de marca personal' }
    ]
  },
  {
    slug: 'kling-3', studio: 'Independiente', title: 'Kling 3.0',
    year: 2026, format: 'Video generativo con IA', role: '', client: 'Kling',
    tags: ['ia'], cover: '/img/kling-3.webp',
    reto: '¿Cómo lanzar el modelo de video más potente y mostrar su poder?',
    respuesta: 'Un video de acción que muestra todas las posibilidades de Kling 3.0.',
    media: [{ video: '/media/kling-3.mp4', poster: '/img/kling-3.webp', title: 'Kling 3.0' }]
  },
  {
    slug: 'hedra', studio: 'Independiente', title: 'Hedra',
    year: 2026, format: 'Video generativo con IA', role: '', client: 'Hedra',
    tags: ['ia'], cover: '/img/hedra.webp',
    reto: 'Hacer destacar a la marca en un mercado tan competitivo como las plataformas de IA.',
    respuesta: 'Un video con motion graphics, imitando UI y mostrando todas las posibilidades de la generación con IA.',
    media: [{ video: '/media/hedra.mp4', poster: '/img/hedra.webp', title: 'Hedra' }]
  },
  {
    slug: 'cine-colombia-emi-falck', studio: 'Humind', title: 'Comercial Cine Colombia — Emi Falck', short: 'Cine Colombia × Emi Falck',
    year: 2026, format: 'Comercial con IA', role: '', client: 'Cine Colombia · Emi Falck',
    tags: ['ia', 'direccion', 'color'], cover: '/img/cine-colombia.webp',
    reto: 'Cambiar la publicidad de salas de Cine Colombia por una que se sintiera como ver una película.',
    respuesta: 'Usar la IA para contar una historia imposible: 3 personajes, una vida salvada, y cientos de historias como esa.',
    media: [{ video: '/media/cine-colombia-emi-falck.mp4', poster: '/img/cine-colombia.webp', title: 'Comercial Cine Colombia — Emi Falck' }]
  },
  {
    // Afiche completo en img/roque-poster.webp. Pendiente: sinopsis.
    slug: 'roque', title: 'Roque', studio: 'Lemon Drop · MEVAK films',
    year: 2026, format: 'Cortometraje', role: 'Dirección, edición y color',
    tags: ['direccion', 'cortos', 'color'], cover: '/img/roque.webp',
    award: 'Prenominado · Categoría profesional · Smartfilms 2026',
    respuesta: 'Un cortometraje para Smartfilms 2026 en la categoría profesional, producido por Lemon Drop y MEVAK films. Quedó prenominado y llegó a la gala de premiación.',
    kpis: [['Prenominado', 'Smartfilms 2026'], ['Gala', 'De premiación']],
    media: [{ drive: '1lbuggX8FyYBGBHdWY_yc0bbcXQQ4XmJs', title: 'Roque' }]
  },
  // Borradores pendientes de material (video, portada, año y textos). Quitar `draft` para publicar
  // y moverlos a su lugar cronológico.
  {
    slug: 'munequita', studio: 'Lemon Drop', title: 'Muñequita', short: 'Muñequita',
    year: null, format: 'Cortometraje · Proyecto 48', role: '',
    tags: ['cortos'], tone: 'ink', media: [], draft: true
  },
  {
    slug: 'estrellas-y-cigarras', studio: 'HACA', title: 'Estrellas y Cigarras',
    year: null, format: 'Largometraje', role: 'VFX',
    tags: [], tone: 'ink', media: [], draft: true
  },
  {
    slug: 'rastrojo', studio: 'Independiente', title: 'Rastrojo',
    year: null, format: 'Cortometraje', role: 'Montaje y color',
    tags: ['cortos', 'color'], tone: 'ink', media: [], draft: true
  },
  {
    slug: 'emi-365', studio: 'Humind', title: 'emi 365 — Manifiesto con IA', short: 'emi 365',
    year: null, format: 'Manifiesto con IA', role: '', client: 'Emi Falck',
    reto: 'Acompañar el cambio de posicionamiento de Emi Falck.',
    tags: ['ia'], tone: 'accent', media: [], draft: true
  },
  {
    slug: 'ucm-uruguay', studio: 'Humind', title: 'UCM — Workflow de fotografía con IA', short: 'UCM Uruguay',
    year: null, format: 'Workflow de fotografía con IA', role: 'Producción del workflow', client: 'UCM · Uruguay',
    tags: ['ia'], tone: 'sand', media: [], draft: true
  },
  {
    slug: 'pilates-life-studio', studio: 'Lemon Drop', title: 'Pilates Life Studio — manejo de redes', short: 'Pilates Life Studio',
    year: null, format: 'Manejo de redes', role: '', client: 'Pilates Life Studio',
    tags: ['edicion'], tone: 'sand', media: [], draft: true
  },
  {
    // Pendiente: qué es Tatacoa (formato, año, rol) y su material.
    slug: 'tatacoa', studio: 'Lemon Drop', title: 'Tatacoa',
    year: null, format: 'Por definir', role: '',
    tags: [], tone: 'clay', media: [], draft: true
  },
  {
    // El caso completo vive en /ia-aplicada (AI_CASE, abajo).
    slug: 'humind', studio: 'Humind', title: 'Humind AI-First', short: 'Humind AI-First',
    year: 2026, format: 'Implementación de IA', role: 'AI Specialist',
    tags: ['ia'], tone: 'ink', caseUrl: '/ia-aplicada',
    reto: 'Buena parte del tiempo del equipo se iba en tareas mecánicas: informes, búsqueda de stock, adaptación de plantillas y presentaciones. Había que producir más rápido sin perder calidad ni reemplazar a nadie.',
    respuesta: 'Un sistema de IA para toda la agencia: agentes, sistemas de diseño, plugins y conexiones por MCP que cubren desde el análisis de datos hasta la exportación de piezas.',
    kpis: [['3 días → 2 h', 'Informe de métricas'], ['30 h → 2 h', 'Jornadas de salud al mes'], ['−70%', 'Tiempo de entrega']],
    media: []
  }
];

// Pestaña "IA aplicada" (/ia-aplicada): caso de estudio de Humind. Texto entre *asteriscos* = cursiva gris.
// Las cifras son estimaciones basadas en la operación del equipo.
export const AI_CASE = {
  eyebrow: 'Caso de estudio · IA aplicada',
  title: 'Humind, *AI-First.*',
  lede: 'Cómo llevé la IA a todo el equipo de una agencia creativa, sin reemplazar a nadie.',
  summary: 'En Humind implementé IA en el trabajo diario de ejecutivos, copywriters, diseñadores y editores. No fue una sola herramienta, sino un conjunto de agentes, sistemas de diseño, plugins y conexiones que cubre desde el análisis de datos hasta la exportación de piezas. La IA asume lo repetitivo; el criterio creativo sigue en las personas.',
  meta: [['Cliente', 'Humind, agencia creativa y productora · Bogotá'], ['Rol', 'AI Specialist: diseño de flujos, desarrollo de herramientas y automatización'], ['Herramientas', 'Claude, Claude Code, Antigravity, MCP, After Effects, Premiere Pro, Higgsfield, ElevenLabs']],
  problem: {
    title: 'Una agencia creativa pierde horas en *lo que no es creativo.*',
    text: 'Buena parte del tiempo del equipo se iba en tareas mecánicas: armar informes, buscar material de stock, adaptar plantillas y preparar presentaciones. Necesitábamos producir más rápido sin perder calidad ni reemplazar a nadie.',
    cards: [
      ['Ejecutivos y copys', '3 días', 'Por cada informe de métricas, armado a mano desde varias fuentes.'],
      ['Gráficos y editores', '30 jornadas', 'De salud al mes para EMI, en videos por fecha y por ciudad, para salir el mismo día.'],
      ['Todo el equipo', 'Pasos manuales', 'Buscar, descargar y ordenar material, voces y referencias saltando entre páginas.']
    ]
  },
  process: {
    title: 'Primero el problema de cada rol. *Después la herramienta.*',
    rows: [
      ['Métricas', 'Conectar Metricool', 'Informes directos de Meta más el contexto del negocio', 'Los datos de Metricool no eran exactos'],
      ['Marca', 'Claude Design separado de los proyectos de marca', 'Negocio y diseño en un mismo proyecto de Claude', 'Así la información se puede encadenar'],
      ['Jornadas', 'Esperar herramientas oficiales', 'Un MCP propio que conecta Antigravity con After Effects', 'Aún no existían los MCP de Claude ni de Higgsfield']
    ],
    lanesTitle: 'Cada rol en su pista. *La IA en cada una.*',
    lanes: [
      ['V1', 'Ejecutivo', [[0, 26, 'Recibe el brief', 'Métricas · Marca'], [83, 17, 'Revisa', 'Aprueba']]],
      ['V2', 'Copywriter', [[26, 26, 'Escribe el texto', 'Skills de texto']]],
      ['V3', 'Gráficos y edición', [[52, 30, 'Diseña y edita', 'Stock Search · MCP']]]
    ]
  },
  roles: [
    ['Ejecutivos de cuentas', ['Agente de métricas', 'Sistemas de diseño de marca', 'Primer borrador de presentaciones']],
    ['Copywriters', ['Informes de métricas', 'Transcripción de videos', 'Podcast completo a piezas para redes']],
    ['Gráficos y editores', ['Pipeline de jornadas de salud', 'Stock Search para After Effects', 'Scripts y extensión de video', 'MCP de Higgsfield y ElevenLabs']]
  ],
  hub: {
    left: [['Datos', 'Informes de Meta', 'Pauta y orgánico de EMI'], ['Ideas', 'Notion', 'Base de ideas y guiones'], ['Voz', 'ElevenLabs', 'Voz de cada marca por MCP']],
    center: ['Centro', 'Claude', 'Proyectos, skills y marcas'],
    right: [['Edición', 'After Effects', 'Bridge MCP y Stock Search'], ['Edición', 'Premiere', 'Control por MCP de Higgsfield'], ['Imagen y video', 'Higgsfield', 'Generación por MCP']]
  },
  builds: [
    { n: '01', title: 'Agente de *métricas.*', text: 'Analiza pauta y contenido orgánico, y entrega un informe HTML adaptado a cada cliente. Primero lo probamos con Metricool, pero los datos no eran exactos. Lo rediseñé para trabajar con informes descargados directamente de Meta, sumados al contexto del negocio (misión, visión e informes anteriores). No es automático: el copy revisa y decide.', kpi: '3 días → 2 h', kpiLabel: 'Tiempo por informe', tools: 'Claude · Informes de Meta · HTML' },
    { n: '02', title: 'Sistemas de diseño *que la IA entiende.*', text: 'Convertí las marcas de EMI y Humind en sistemas que la IA puede aplicar en web, redes y presentaciones. Negocio y diseño viven en el mismo proyecto de Claude. Un ejecutivo de cuentas puede preparar el primer borrador de una presentación sin depender de un copy.', kpi: '−70%', kpiLabel: 'Tiempo de entrega del ejecutivo', tools: 'Claude · Claude Design · EMI · Humind' },
    { n: '03', title: 'Jornadas de salud: *30 historias al mes.*', text: 'Cada mes llegan entre 27 y 30 jornadas de salud de EMI que deben publicarse como historias de Instagram, el mismo día o el día anterior. Sobre plantillas de After Effects creadas por el equipo de diseño, con campos renombrados (ciudad, hora y lugar), desarrollamos un MCP propio que conecta After Effects con Antigravity. El sistema lee un Excel o una imagen con las fechas, y luego crea, exporta y clasifica las piezas por ciudad y fecha.', kpi: '30 h → 2 h', kpiLabel: 'Horas al mes · una jornada suelta: 15 min', tools: 'Antigravity · Bridge MCP · After Effects · Skill', pipeline: true },
    { n: '04', title: 'Stock Search: el banco de material, *dentro de After Effects.*', text: 'Plugin de After Effects que desarrollé con Claude Code. Busca fotos y videos en Pexels, Pixabay y Unsplash, en español o inglés y por tamaño, los importa a una carpeta del proyecto y reemplaza material sin reajustar escalas.', kpi: '−30%', kpiLabel: 'Tiempo de edición', tools: 'Claude Code · APIs de Pexels, Pixabay y Unsplash' },
    { n: '05', title: 'Pequeñas herramientas, *muchas horas.*', text: 'Scripts de After Effects para seleccionar varios elementos, crear subtítulos, copiar estilos y buscar fuentes. Skills que transcriben videos y convierten un episodio de podcast completo en piezas para redes. Una extensión de navegador que marca la entrada y la salida en cualquier video web y descarga solo ese fragmento como referencia.', tools: 'Claude · Claude Code · Skills · Extensión de navegador' },
    { n: '06', title: 'Imagen, video y voz, *conectados por MCP.*', text: 'Conecté Higgsfield y ElevenLabs al flujo de producción mediante MCP. Higgsfield controla Premiere y After Effects y genera imágenes cuando hace falta; ElevenLabs usa la voz de cada marca para crear los audios. Todo entra al proyecto sin saltar entre páginas. Lo usamos en reels, piezas para Cine Colombia y materiales de EMI, que cuenta con su propia voz de marca.', kpi: '−10%', kpiLabel: 'Tiempo de edición, según la entrega', tools: 'MCP de Higgsfield · MCP de ElevenLabs · Claude' },
    { n: '07', title: 'Del iPhone al guion, *sin abrir el computador.*', text: 'Un atajo de iPhone guarda cada idea en una base de Notion. Una rutina de Claude las procesa y las convierte en guiones listos para trabajar.', tools: 'Atajos de iPhone · Notion · Rutina de Claude' }
  ],
  pipeline: [['Entrada', 'Excel o imagen', 'Fechas, ciudades y lugares'], ['Skill', 'Antigravity', 'Entiende qué piezas crear'], ['Conexión', 'Bridge MCP', 'MCP propio hacia After Effects'], ['Plantillas', 'After Effects', 'Campos: ciudad, hora, lugar'], ['Salida', 'Render', 'Exporta y clasifica']],
  pipelineOut: [['Un video por fecha', 'Agrupa las jornadas del mismo día'], ['Videos por ciudad', 'Una pieza individual por ciudad'], ['Carpetas ordenadas', 'Listas para publicar']],
  // [qué, quién, cifra, ancho de "ahora" en % del antes]
  results: [
    ['Informe de métricas', 'Ejecutivos y copys', '3 días → 2 h', 8],
    ['Tiempo de entrega', 'Ejecutivos de cuentas', '−70%', 30],
    ['Jornadas de salud al mes', 'Editores', '30 h → 2 h', 7],
    ['Edición con Stock Search', 'Gráficos y editores', '−30%', 70],
    ['Edición con MCP', 'Gráficos y editores', '−10%', 90]
  ],
  next: {
    title: 'Una agencia paralela: *un agente por persona.*',
    text: 'La visión que propuse a Humind es que cada persona tenga un agente que la represente. El lunes a las 9 a. m., cada quien encuentra un brief mejor armado, el trabajo adelantado y el punto exacto desde donde retomarlo.',
    steps: [['El brief llega al correo', 'El agente lo lee y lo asocia al proyecto correcto.'], ['Despliega las tareas', 'Separa lo que toca a cada rol y adelanta su parte.'], ['Un dashboard central', 'Varios agentes en un solo lugar, controlables en remoto.'], ['Lunes, 9 a. m.', 'Cada persona recibe en el teléfono lo que adelantó su agente y desde dónde retomar.']]
  },
  learned: 'Implementar IA en una agencia no consiste en sumar herramientas. Consiste en entender cómo trabaja cada rol, quitarle la carga mecánica y dejarle más tiempo para decidir.',
  close: 'La IA hace el trabajo repetitivo. *El criterio sigue siendo del equipo.*',
  note: 'Las cifras son estimaciones basadas en la operación del equipo.'
};

// Orden de "Trabajo seleccionado" en el inicio.
export const FEATURED = ['el-invasor', 'roque', 'cine-colombia-emi-falck', 'la-vida-no-es-una'];

// Carrusel de edición para redes (/redes). Cada pieza: { client, title, ig + kind } o { video, poster, vertical }.
// `draft: true` = falta el enlace; no se publica.
export const REELS = [
  { client: 'Mónica Gómez Jaramillo', title: 'El legado del fundador', video: '/media/ep-legado-del-fundador.mp4', poster: '/img/ep/legado-del-fundador.webp', project: 'monica-gomez-jaramillo' },
  { client: 'Mónica Gómez Jaramillo', title: 'Caso Pergamino', video: '/media/ep-caso-pergamino.mp4', poster: '/img/ep/caso-pergamino.webp', project: 'monica-gomez-jaramillo' },
  { client: 'Mónica Gómez Jaramillo', title: 'Las familias no hablan de dinero', video: '/media/ep-familias-no-hablan-de-dinero.mp4', poster: '/img/ep/familias-no-hablan-de-dinero.webp', project: 'monica-gomez-jaramillo' },
  { client: 'Mónica Gómez Jaramillo', title: 'Comprar la paz con silencio', video: '/media/ep-comprar-la-paz-con-silencio.mp4', poster: '/img/ep/comprar-la-paz-con-silencio.webp', project: 'monica-gomez-jaramillo' },
  { client: 'Mónica Gómez Jaramillo', title: 'El espíritu de una empresa familiar', video: '/media/ep-espiritu-de-una-empresa-familiar.mp4', poster: '/img/ep/espiritu-de-una-empresa-familiar.webp', project: 'monica-gomez-jaramillo' },
  { client: 'Mónica Gómez Jaramillo', title: 'Reels de marca personal', ig: 'DXxE25zxULT', kind: 'p', project: 'monica-gomez-jaramillo' },
  { client: 'Familia y Empresas', title: 'Familia y empresas', video: '/media/ep-familia-y-empresas.mp4', poster: '/img/ep/familia-y-empresas.webp', project: 'podcast-familia-y-empresas' },
  { client: 'Familia y Empresas', title: 'Contenidos sobre el podcast', ig: 'DW2BMBYEZQg', kind: 'p', project: 'podcast-familia-y-empresas' },
  { client: 'Hablando como los Locos', title: 'Reels sobre el podcast', ig: 'DQH8rlmCitW', kind: 'reel', project: 'hablando-como-los-locos' },
  { client: 'Se lo digo en concreto', title: 'Serie vertical de opinión', ig: 'DQ9p4ShjlRh', kind: 'reel', project: 'se-lo-digo-en-concreto' },
  { client: 'Sin prisa y sin pausa', title: 'Promocional de la serie', ig: 'DVlfcHNDjXG', kind: 'reel', project: 'sin-prisa-y-sin-pausa' },
  { client: 'Marleny Araúz', title: 'Reel de marca personal', ig: 'DIhtuvCynlJ', kind: 'p', project: 'marleny-arauz' },
  { client: 'Marleny Araúz', title: 'Reel de marca personal', ig: 'DJKu4VZybgt', kind: 'p', project: 'marleny-arauz' },
  { client: 'El Vicio Producciones', title: 'Laboratorio de actuación', ig: 'DMX_ZbQgxW9', kind: 'reel', project: 'laboratorio-de-actuacion-el-vicio' },
  { client: 'El Vicio Producciones', title: 'Laboratorio de actuación', ig: 'DM9QRDstKP7', kind: 'reel', project: 'laboratorio-de-actuacion-el-vicio' },
  // Pendientes: pegar el código de la publicación de Instagram y quitar `draft`.
  { client: 'Conversaciones de piernas abiertas', title: 'Por definir', ig: '', kind: 'reel', draft: true },
  { client: 'Emi Falck', title: 'Publicaciones en redes de Emi Falck', ig: '', kind: 'reel', draft: true }
];

export const SERVICES = [
  { title: 'Dirección', text: 'Narrativas visionarias y liderazgo de equipos de producción.' },
  { title: 'Filmmaking', text: 'Imágenes cinematográficas crudas y de alto contraste.' },
  { title: 'Montaje', text: 'Cortando líneas de tiempo para un ritmo agresivo e intencional.' },
  { title: 'Colorización', text: 'Paletas industriales y melancólicas.' },
  { title: 'IA creativa', text: 'Redes neuronales para expandir la narrativa: video generativo y edición automatizada.' }
];

// Colecciones de fotos. Las imágenes se leen solas de img/colecciones/<slug>/ (jpg, png o webp,
// en orden alfabético). La primera es la portada salvo que se indique `cover`.
export const COLLECTIONS = [
  {
    slug: 'al-fuego', title: 'Al fuego', subtitle: 'Chef Felipe Hincapié × Beluga', cover: '/img/colecciones/al-fuego/01.webp',
    // Composición narrativa (opcional). Sin `story`, la colección se muestra como galería simple.
    // Fotos por número de archivo en img/colecciones/<slug>/NN.webp (completa, se ve en el visor) y
    // recorte/NN.webp (sin la firma, se ve en la composición; si no existe, se usa la completa). Texto entre *asteriscos* = cursiva.
    // Disposiciones: duo, duo-r, trio, mosaic (3 o 4 fotos), wide (a sangre). TEXTOS: BORRADOR para corregir.
    story: {
      // [etiqueta, texto, enlace opcional]
      meta: [['Chef', 'Felipe Hincapié · @chef_felipeh', 'https://www.instagram.com/chef_felipeh/'], ['Lugar', 'Beluga · @belugarest.hifi', 'https://www.instagram.com/belugarest.hifi/'], ['Grupo', 'Grupo Altas Vistas · @grupoaltasvistas', 'https://www.instagram.com/grupoaltasvistas/'], ['Ocasión', 'Experiencia privada · libro *Al fuego*'], ['Estudio', 'Lemon Drop'], ['Rol', 'Fotografía'], ['Año', '2026']],
      intro: 'Una noche, una cocina abierta y un libro que todavía olía a tinta. Felipe Hincapié convirtió Beluga, del Grupo Altas Vistas, en el escenario de una experiencia privada: un menú que recorría las páginas de *Al fuego*, servido a pocos metros de donde se cocinaba. Mi trabajo era estar ahí sin estorbar, y lograr que las fotos se sintieran como la noche y no como un catálogo.',
      chapters: [
        {
          title: 'Antes del servicio',
          text: 'Antes de que entrara el primer invitado, Felipe salió a la calle. Un cigarrillo, la pared de ladrillo, el delantal ya puesto. Fueron diez minutos en los que todavía no era el chef de la noche, sino alguien juntando calma. Ahí empezó la sesión: con él, no con la comida.',
          blocks: [{ duo: ['02', '03'] }, { quote: 'Fotografiar a un cocinero es fotografiar a alguien que nunca está quieto.' }]
        },
        {
          title: 'La mesa espera',
          text: 'Beluga estaba en silencio. Servilletas dobladas con el nombre bordado en rojo, platos alineados sobre el mármol, el vino esperando su turno. Me interesaba ese momento en el que todo está listo y nada ha pasado todavía: la promesa del menú antes del primer plato.',
          blocks: [{ 'duo-r': ['04', '05'] }, { mosaic: ['21', '12', '30', '25'] }]
        },
        {
          title: 'Cocina abierta',
          text: 'La cocina de Beluga no tiene puerta. No hay dónde esconder el oficio: los comensales ven cada gesto. Busqué encuadres desde el salón, entre lámparas y flores, para que la foto tuviera el punto de vista de quien está sentado a la mesa mirando cómo se arma su cena.',
          blocks: [{ trio: ['07', '08', '09'] }, { wide: '06' }, { duo: ['11', '13'] }, { 'duo-r': ['14', '24'] }]
        },
        {
          title: 'Al fuego',
          text: 'Cuando se encienden los fogones, la luz de la sala se vuelve otra. El fuego no es solo una técnica en el libro de Felipe: es el hilo de todo el menú. Trabajé con la luz disponible —llamas, lámparas, el rojo del techo— para no romper el ambiente con un flash y para que el calor se notara en el color.',
          blocks: [{ wide: '33' }, { duo: ['32', '31'] }, { quote: 'El fuego no se pone en pausa para la foto.' }, { trio: ['22', '26', '28'] }]
        },
        {
          title: 'Al plato',
          text: 'Pan tostado, tomate, queso fresco, hierbas puestas con pinza. Cada plato salía del pase en segundos, así que fotografiar la comida fue un ejercicio de anticipación: saber dónde iba a caer la mano antes de que cayera. Quise que los platos se vieran como se ven en la mesa, sin set ni montaje de estudio.',
          blocks: [{ 'duo-r': ['16', '15'] }, { trio: ['17', '29', '18'] }, { wide: '36' }, { duo: ['20', '35'] }, { 'duo-r': ['10', '37'] }]
        },
        {
          title: 'Sobremesa',
          text: 'Al final, lo que queda no es un plato sino un equipo. Felipe no cocinó solo: la noche fue de toda la brigada que lo acompañó en el pase. Cerré la sesión con ellos, ya sin prisa. *Al fuego* es un libro de recetas, pero esa noche fue, sobre todo, una mesa compartida.',
          blocks: [{ duo: ['38', '40'] }, { wide: '39' }, { 'duo-r': ['19', '41'] }]
        }
      ]
    }
  },
  // Series nuevas. Fotos en img/colecciones/<slug>/NN.webp (01 = portada), numeradas en orden de lectura.
  // Originales en img/raw/<slug>/ (no se publican). TEXTOS: BORRADOR para corregir.
  {
    slug: 'el-castillo', title: 'El Castillo', subtitle: 'Pole dance en un antiguo prostíbulo del barrio Santa Fe',
    story: {
      meta: [['Lugar', 'El Castillo · barrio Santa Fe, Bogotá'], ['Disciplina', 'Pole dance'], ['Producción', 'Independiente'], ['Rol', 'Fotografía'], ['Año', '2023']],
      intro: 'En el barrio Santa Fe, en el centro de Bogotá, hay una casa que durante años fue un prostíbulo. Hoy se llama El Castillo y es otra cosa: un lugar donde comunidades LGBTIQ+ llegan a crear, entrenar y expresarse. Entré a fotografiar una de esas formas de expresión, el *pole dance*, y lo que pasa cuando un cuerpo vuelve a ocupar, en sus propios términos, un espacio que antes lo vendía.',
      chapters: [
        {
          title: 'La casa',
          text: 'Antes de llegar a la barra hay que subir. En las escaleras, retratos en blanco y negro miran a quien entra; en las paredes, murales hechos a muchas manos, colores, frases. El Castillo cuenta su nueva historia en los muros antes de que nadie diga una palabra.',
          blocks: [{ duo: ['02', '03'] }, { quote: 'Es mejor ser con miedo que dejar de ser por miedo.' }]
        },
        {
          title: 'En el piso',
          text: 'La clase empieza abajo, sobre colchonetas de colores. Estirar, abrir la cadera, sostener el peso de otro cuerpo, dejarse corregir. Aquí el *pole* es primero disciplina: fuerza, flexibilidad y confianza en quien te acompaña. Cada estiramiento es también una forma de cuidado.',
          blocks: [{ wide: '04' }, { duo: ['05', '06'] }, { 'duo-r': ['07', '08'] }]
        },
        {
          title: 'La barra',
          text: 'Arriba, el mundo se pone de cabeza. Un cuerpo se cuelga de una sola pierna, gira, se sostiene con las manos y vuelve a caer. Usé flash para congelar el movimiento en la penumbra del salón y quedarme con el instante en que la fuerza y la gracia se confunden. Lo que antes era un espacio de transacción ahora es un escenario: el cuerpo no se ofrece, se entrena y se celebra.',
          blocks: [{ trio: ['09', '10', '11'] }]
        }
      ]
    }
  },
  {
    slug: 'el-olimpo', title: 'El Olimpo', subtitle: 'El taller de Cindy, «la madre», en el barrio Santa Fe',
    story: {
      meta: [['Taller', 'El Olimpo · barrio Santa Fe, Bogotá'], ['Diseñadora', 'Cindy, «la madre»'], ['Oficio', 'Diseño de modas y costura'], ['Producción', 'Independiente'], ['Rol', 'Fotografía'], ['Año', '2023']],
      intro: 'A Cindy le dicen «la madre». Es una mujer trans, diseñadora de modas, que vive en el barrio Santa Fe, en Bogotá, y se ganó el apodo por acoger a muchas personas que no tenían dónde estar. *El Olimpo* es su proyecto artístico: un taller donde la costura es oficio, refugio y escenario. Esta serie retrata a Cindy en su taller y, sobre todo, lo que allí se construye: el lugar, las herramientas y las piezas.',
      chapters: [
        {
          title: 'El taller',
          text: 'Cindy mira a cámara desde el centro de su taller, con gorro de lana y tapabocas. Alrededor, maniquíes, rollos de tela y carretes de hilo; las paredes están cubiertas de fotos de moda, afiches y collages, y hasta el piso es una galería. El Olimpo es una casa donde todo, también la cocina y el baño, termina siendo parte de la obra.',
          blocks: [{ wide: '02' }, { duo: ['04', '05'] }, { trio: ['06', '07', '08'] }]
        },
        {
          title: 'El oficio',
          text: 'La máquina de coser no para. Junto a la ventana que da al centro de Bogotá trabajan los colaboradores de Cindy, entre pegante, pintura en aerosol, muñecas intervenidas con pedrería y un frasco con la palabra *Olimpo*. Aquí el diseño se aprende haciendo y se comparte.',
          blocks: [{ wide: '09' }, { quote: 'Coser también es una forma de sostener a otros.' }, { trio: ['03', '10', '11'] }]
        },
        {
          title: 'Rosa',
          text: 'La pieza central es un vestido fucsia: una crinolina que deja ver su propia estructura, tul, lazos a rayas, collares de cuentas. Me acerqué hasta que el color llenara el cuadro, porque en El Olimpo el detalle es una declaración: nada es discreto, todo está hecho para ser visto.',
          blocks: [{ duo: ['12', '13'] }, { mosaic: ['14', '15', '16', '17'] }]
        }
      ]
    }
  },
  {
    slug: 'la-base-fraternidad', title: 'La Base Fraternidad', subtitle: 'La fiesta universitaria del centro de Bogotá',
    story: {
      meta: [['Lugar', 'La Base Fraternidad · centro de Bogotá'], ['Escena', 'Fiesta universitaria'], ['Producción', 'Independiente'], ['Rol', 'Fotografía'], ['Año', '2024']],
      intro: 'En el centro de Bogotá hay una casa dispuesta como discoteca. Se llama La Base Fraternidad y se llena de universitarios. Esta serie es sobre lo que pasa cuando una casa se vuelve pista: la fiesta, el calor, el baile.',
      chapters: [
        {
          title: 'Llegar',
          text: 'La fiesta empieza antes de entrar: en la calle, con bombo y platillos. Después vienen la puerta de madera, la mirada a cámara y el primer paso adentro, donde la luz cambia de color.',
          blocks: [{ duo: ['02', '03'] }]
        },
        {
          title: 'Calor',
          text: 'Adentro la casa se cierra sobre sí misma. Luces violetas y verdes, humo, cuerpos a pocos centímetros. Disparé dentro de la multitud, sin distancia, para que la foto tuviera la temperatura del lugar.',
          blocks: [{ 'duo-r': ['04', '05'] }, { quote: 'Una casa llena se convierte en un solo cuerpo que respira al ritmo del bajo.' }]
        },
        {
          title: 'El baile',
          text: 'Hay quien baila con los ojos cerrados, quien grita la canción y quien baila para la cámara. Me interesaban todos: el gesto que nadie ve y la pose que se sabe vista. Juntos cuentan lo que es tener veinte años en el centro de la ciudad.',
          blocks: [{ trio: ['06', '07', '08'] }]
        }
      ]
    }
  },
  // Pendiente: fotos en img/colecciones/kinder/ y relato (story). Sin fotos no aparece en el sitio.
  { slug: 'kinder', title: 'Kinder', subtitle: 'Fotografía para un cortometraje', production: 'Independiente' },
  {
    // Recopilatorio de diseño gráfico: galería simple (sin `story`), en orden de fecha.
    slug: 'flyers-la-base', title: 'Flyers de La Base', subtitle: 'Diseño gráfico impulsado con IA', kind: 'Diseño gráfico', unit: 'piezas',
    intro: 'Dieciséis flyers, de enero a junio, para promocionar las fiestas de *La Base Fraternidad* en sus sedes del Centro y Chapinero. Cada fecha tiene su propio concepto —bienvenida de semestre, *tardeo old school*, mes de la mujer, noches de Karol G y Bad Bunny— y una imagen generada con inteligencia artificial que lo cuenta de un vistazo, sobre una misma estructura gráfica para que la marca se reconozca en el *feed*.'
  }
];
