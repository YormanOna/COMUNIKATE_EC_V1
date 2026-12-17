// Metadatos SEO por ruta. Títulos y descripciones construidos solo con
// información que ya aparece en el sitio (cursos, ciudades, sedes y contacto).
export const PAGE_META = {
  '/': {
    title: 'Comunikate Academy | Formación en Comunicación en Ecuador',
    description:
      'Comunikate Academy ofrece cursos de oratoria, locución, periodismo deportivo, producción audiovisual, fotografía, podcast y marketing digital en Ecuador.',
    keyword: 'Comunikate Academy',
  },
  '/cursos': {
    title: 'Cursos de Comunicación | Comunikate Academy',
    description:
      'Explora cursos de comunicación, audiovisual, social media y formación profesional en Quito, Guayaquil, Cuenca, Manta, Santo Domingo y Ambato.',
    keyword: 'cursos de comunicación',
  },
  '/nosotros': {
    title: 'Academia de Comunicación en Ecuador | Nosotros',
    description:
      'Conoce Comunikate Academy, academia de comunicación en Ecuador con más de 11 años de trayectoria, instructores activos en medios y certificaciones.',
    keyword: 'academia de comunicación en Ecuador',
  },
  '/inscripciones': {
    title: 'Inscripciones a Cursos | Comunikate Academy',
    description:
      'Inscríbete a los cursos de comunicación de Comunikate Academy y recibe información sobre el curso, la modalidad y el proceso de matriculación.',
    keyword: 'inscripciones a cursos',
  },
  '/contacto': {
    title: 'Contacto y Ubicación en Quito | Comunikate Academy',
    description:
      'Contacta a Comunikate Academy en Quito: Av. Luis Saá y Sodiro, Edificio Daniel Cadena, oficina 901. Teléfono +593 (99) 522 2922.',
    keyword: 'contacto y ubicación en Quito',
  },
  '/cursos/comunicacion/oratoria-locucion': {
    title: 'Curso de Oratoria y Locución | Comunikate Academy',
    description:
      'Curso de oratoria y locución profesional en Ecuador: expresión oral, respiración, dicción, liderazgo, storytelling, neurooratoria y escucha activa.',
    keyword: 'curso de oratoria y locución',
  },
  '/cursos/comunicacion/periodismo-deportivo': {
    title: 'Curso de Periodismo Deportivo | Comunikate Academy',
    description:
      'Curso de periodismo deportivo y narración deportiva en Ecuador: información deportiva en radio, TV y medios digitales, entrevista, relato y comentario.',
    keyword: 'periodismo deportivo',
  },
  '/cursos/comunicacion/locucion-radial': {
    title: 'Curso de Locución Radial | Comunikate Academy',
    description:
      'Curso de locución radial en Ecuador: manejo de la voz, dicción, modulación, lectura en voz alta, improvisación, géneros radiofónicos y locución en cabina.',
    keyword: 'curso de locución radial',
  },
  '/cursos/comunicacion/media-training': {
    title: 'Curso de Media Training | Comunikate Academy',
    description:
      'Media training para ejecutivos y voceros: comunicación efectiva ante medios, entrevistas de radio, televisión y medios digitales y manejo de crisis.',
    keyword: 'media training',
  },
  '/cursos/comunicacion/presentador-tv-medios-digitales': {
    title: 'Presentador de TV y Medios Digitales | Comunikate',
    description:
      'Curso de presentador de TV y medios digitales: colocación de la voz, dominio escénico, dicción, lectura, entrevistas y presentación ante cámara.',
    keyword: 'presentador de TV y medios digitales',
  },
  '/cursos/comunicacion/pequenos-oradores': {
    title: 'Curso de Pequeños Oradores | Comunikate Academy',
    description:
      'Curso de oratoria para niños de 5 a 11 años: expresión oral, lenguaje corporal, improvisación, locución infantil, liderazgo y manejo ante cámaras.',
    keyword: 'curso de oratoria para niños',
  },
  '/cursos/comunicacion/taller-locucion-comercial-acting': {
    title: 'Locución Comercial y Acting | Comunikate Academy',
    description:
      'Taller de locución comercial y acting: entrenamiento vocal, interpretación de textos publicitarios, actuación de voz, expresión corporal y frente a cámara.',
    keyword: 'locución comercial y acting',
  },
  '/cursos/social-media/marketing-digital': {
    title: 'Curso de Marketing Digital | Comunikate Academy',
    description:
      'Curso de marketing digital en Ecuador: campañas en Facebook e Instagram Ads, TikTok Marketing, Google Ads, segmentación e inteligencia artificial.',
    keyword: 'curso de marketing digital',
  },
  '/cursos/audiovisual/produccion-audiovisual': {
    title: 'Producción Audiovisual con IA | Comunikate Academy',
    description:
      'Curso de producción audiovisual y creación de contenido con IA: lenguaje audiovisual, fotografía, iluminación, grabación, edición, branding y analítica.',
    keyword: 'producción audiovisual con IA',
  },
  '/cursos/audiovisual/fotografia': {
    title: 'Curso de Fotografía Profesional con IA | Comunikate',
    description:
      'Curso de fotografía profesional con IA: cámara, exposición, iluminación, retrato, fotografía de productos y alimentos, edición y herramientas de IA.',
    keyword: 'fotografía profesional con IA',
  },
  '/cursos/audiovisual/creacion-de-podcast': {
    title: 'Curso de Creación de Podcast | Comunikate Academy',
    description:
      'Curso de creación de podcast desde cero: ideas, guion, recomendaciones técnicas, producción con bajo presupuesto, grabación y distribución en plataformas.',
    keyword: 'curso de creación de podcast',
  },
  '/cursos/audiovisual/live-streaming': {
    title: 'Curso de Live Streaming | Comunikate Academy',
    description:
      'Curso de live streaming para transmitir en vivo en YouTube, Facebook Live, TikTok y Twitch: producción, plataformas y contenido en tiempo real.',
    keyword: 'curso de live streaming',
  },
  '/404': {
    title: '404 - Página no encontrada | Comunikate Academy',
    description:
      'Lo sentimos, la página que buscas no existe, ha sido movida o la dirección fue escrita incorrectamente.',
    keyword: '',
  },
};

const DEFAULT_META = PAGE_META['/'];

export function getPageMeta(pathname) {
  return PAGE_META[pathname] || DEFAULT_META;
}
