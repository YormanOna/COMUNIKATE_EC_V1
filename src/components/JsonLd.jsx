import PropTypes from 'prop-types';
import { Head } from 'vite-react-ssg';

// Inserta datos estructurados JSON-LD en el <head> sin salida visual.
export function JsonLd({ data }) {
  if (!data) return null;

  const json = JSON.stringify(data).replace(/</g, '\\u003c');

  return (
    <Head>
      <script type="application/ld+json">{json}</script>
    </Head>
  );
}

JsonLd.propTypes = {
  data: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
};
