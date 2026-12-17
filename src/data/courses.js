import oratoriaImg from '../img/Cursos/Periodismo/Oratoria_Locución_Profesional.webp';
import periodismoDeportivoImg from '../img/Cursos/Periodismo/PERIODISMO_DEPORTIVO.webp';
import locucionRadialImg from '../img/Cursos/Periodismo/LOCUCIÓN_RADIAL.webp';
import mediaTrainingImg from '../img/Cursos/Periodismo/MEDIA_TRAINING.webp';
import presentadorImg from '../img/Cursos/Periodismo/PRESENTADOR_TV.webp';
import pequenosOradoresImg from '../img/Cursos/Periodismo/curso_pequeoradores.webp';
import tallerLocucionImg from '../img/Cursos/Periodismo/taller_locucion.webp';
import marketingDigitalImg from '../img/Cursos/Periodismo/MARKETING_DIGITAL.webp';
import produccionAudiovisualImg from '../img/Cursos/Audiovisual/AUDIOVISUAL.webp';
import fotografiaImg from '../img/Cursos/Audiovisual/FOTOGRAFIA.webp';
import podcastImg from '../img/Cursos/Audiovisual/PODCAST.webp';
import liveStreamingImg from '../img/Cursos/Audiovisual/LIVE.webp';

export const courses = [
  {
    slug: 'oratoria-locucion',
    nombre: 'Oratoria y Locución Profesional',
    categoria: 'Comunicación',
    imagen: oratoriaImg,
  },
  {
    slug: 'periodismo-deportivo',
    nombre: 'Periodismo Deportivo',
    categoria: 'Comunicación',
    imagen: periodismoDeportivoImg,
  },
  {
    slug: 'locucion-radial',
    nombre: 'Locución Radial',
    categoria: 'Comunicación',
    imagen: locucionRadialImg,
  },
  {
    slug: 'media-training',
    nombre: 'Media Training',
    categoria: 'Comunicación',
    imagen: mediaTrainingImg,
  },
  {
    slug: 'presentador-tv-medios-digitales',
    nombre: 'Presentador de TV y Medios Digitales',
    categoria: 'Comunicación',
    imagen: presentadorImg,
  },
  {
    slug: 'pequenos-oradores',
    nombre: 'Pequeños Oradores',
    categoria: 'Comunicación',
    imagen: pequenosOradoresImg,
  },
  {
    slug: 'taller-locucion-comercial-acting',
    nombre: 'Locución Comercial y Acting',
    categoria: 'Comunicación',
    imagen: tallerLocucionImg,
  },
  {
    slug: 'marketing-digital',
    nombre: 'Marketing Digital',
    categoria: 'Social Media',
    imagen: marketingDigitalImg,
  },
  {
    slug: 'produccion-audiovisual',
    nombre: 'Producción Audiovisual y Creación de Contenido con IA',
    categoria: 'Audiovisual',
    imagen: produccionAudiovisualImg,
  },
  {
    slug: 'fotografia',
    nombre: 'Fotografía Profesional con IA',
    categoria: 'Audiovisual',
    imagen: fotografiaImg,
  },
  {
    slug: 'creacion-de-podcast',
    nombre: 'Creación de Podcast',
    categoria: 'Audiovisual',
    imagen: podcastImg,
  },
  {
    slug: 'live-streaming',
    nombre: 'Live Streaming',
    categoria: 'Audiovisual',
    imagen: liveStreamingImg,
  },
];

const CATEGORY_PATHS = {
  'Comunicación': 'comunicacion',
  'Social Media': 'social-media',
  'Audiovisual': 'audiovisual',
};

export function getCourse(slug) {
  return courses.find((course) => course.slug === slug);
}

export function getCoursePath(course) {
  return `/cursos/${CATEGORY_PATHS[course.categoria]}/${course.slug}`;
}
