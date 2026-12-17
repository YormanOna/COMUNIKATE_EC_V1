import {
  SITE_URL,
  SITE_NAME,
  SITE_LANGUAGE,
  LOGO_URL,
  CONTACT,
  SOCIAL_LINKS,
} from './site';
import { oratoriaFaqData } from './cursos/oratoriaFaq';
import { fotografiaFaqData } from './cursos/fotografiaFaq';
import { produccionAudiovisualFaqData } from './cursos/produccionAudiovisualFaq';

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: LOGO_URL,
  email: CONTACT.email,
  telephone: CONTACT.telephone,
  address: {
    '@type': 'PostalAddress',
    ...CONTACT.address,
  },
  sameAs: SOCIAL_LINKS,
};

export const FAQ_BY_PATH = {
  '/cursos/comunicacion/oratoria-locucion': oratoriaFaqData,
  '/cursos/audiovisual/fotografia': fotografiaFaqData,
  '/cursos/audiovisual/produccion-audiovisual': produccionAudiovisualFaqData,
};

export function buildCourseSchema({ course, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.nombre,
    description,
    url: `${SITE_URL}${path}`,
    image: `${SITE_URL}${course.imagen}`,
    inLanguage: SITE_LANGUAGE,
    provider: {
      '@type': 'EducationalOrganization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: LOGO_URL,
    },
  };
}

export function buildBreadcrumbSchema({ course, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Cursos',
        item: `${SITE_URL}/cursos`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: course.nombre,
        item: `${SITE_URL}${path}`,
      },
    ],
  };
}

export function buildFaqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
