import PropTypes from 'prop-types';
import { Head } from 'vite-react-ssg';
import { SITE_NAME, SITE_URL, LOGO_URL } from '../data/site';
import { getPageMeta } from '../data/metadata';

// Etiquetas SEO que se prerenderizan en el HTML de cada ruta y se actualizan
// en el cliente al navegar. No renderiza nada visible.
export function Seo({ path, noindex = false }) {
  const meta = getPageMeta(path);
  const cleanPath = path === '/' ? '/' : path.replace(/\/+$/, '');
  const canonical = `${SITE_URL}${cleanPath}`;
  const image = meta.image || LOGO_URL;

  return (
    <Head>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={canonical} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow'} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="es_EC" />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={image} />
    </Head>
  );
}

Seo.propTypes = {
  path: PropTypes.string.isRequired,
  noindex: PropTypes.bool,
};
