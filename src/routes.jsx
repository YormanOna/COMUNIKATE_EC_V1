import { Layout } from './Layout';

import { Home } from './pages/Home';
import { Inscribite } from './pages/Inscribite';
import { Nosotros } from './pages/Nosotros';
import { Cursos } from './pages/Cursos';
import { PageContac } from './pages/PageContac';
import { OratoriaLocucion } from './pages/Cursos/Periodismo/OratoriaLocución';
import { PeriodismoDeportivo } from './pages/Cursos/Periodismo/PeriodismoDeportivo';
import { LocucionRadial } from './pages/Cursos/Periodismo/LocucionRadial';
import { MediaTraining } from './pages/Cursos/Periodismo/MediaTraining';
import { PresentadorTvMediosDigitales } from './pages/Cursos/Periodismo/PresentadorMediosDigitales';
import { PequenosOradores } from './pages/Cursos/Periodismo/PequenosOradores';
import { TallerLocucionActing } from './pages/Cursos/Periodismo/TallerLocucionActing';
import { MarketingDigital } from './pages/Cursos/SocialMedia/MarketingDigital';
import { ProduccionAudiovisual } from './pages/Cursos/Audiovisual/ProduccionAudiovisual';
import { Fotografia } from './pages/Cursos/Audiovisual/Fotografia';
import { CreacionDePodcast } from './pages/Cursos/Audiovisual/CreacionPodcast';
import { LiveStreaming } from './pages/Cursos/Audiovisual/LiveStreaming';
import { NotFound } from './pages/NotFound';

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'inscripciones', element: <Inscribite /> },
      { path: 'nosotros', element: <Nosotros /> },
      { path: 'cursos', element: <Cursos /> },
      { path: 'contacto', element: <PageContac /> },
      { path: 'cursos/comunicacion/oratoria-locucion', element: <OratoriaLocucion /> },
      { path: 'cursos/comunicacion/periodismo-deportivo', element: <PeriodismoDeportivo /> },
      { path: 'cursos/comunicacion/locucion-radial', element: <LocucionRadial /> },
      { path: 'cursos/comunicacion/media-training', element: <MediaTraining /> },
      { path: 'cursos/comunicacion/presentador-tv-medios-digitales', element: <PresentadorTvMediosDigitales /> },
      { path: 'cursos/comunicacion/pequenos-oradores', element: <PequenosOradores /> },
      { path: 'cursos/comunicacion/taller-locucion-comercial-acting', element: <TallerLocucionActing /> },
      { path: 'cursos/social-media/marketing-digital', element: <MarketingDigital /> },
      { path: 'cursos/audiovisual/produccion-audiovisual', element: <ProduccionAudiovisual /> },
      { path: 'cursos/audiovisual/fotografia', element: <Fotografia /> },
      { path: 'cursos/audiovisual/creacion-de-podcast', element: <CreacionDePodcast /> },
      { path: 'cursos/audiovisual/live-streaming', element: <LiveStreaming /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];
