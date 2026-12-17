import { useLocation, Outlet } from 'react-router-dom';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './hook/ScrollToTop';
import { Seo } from './components/Seo';
import { JsonLd } from './components/JsonLd';
import { PAGE_META, getPageMeta } from './data/metadata';
import { courses, getCoursePath } from './data/courses';
import {
  FAQ_BY_PATH,
  organizationSchema,
  buildCourseSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from './data/schema';

export function Layout() {
  const { pathname } = useLocation();
  const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const meta = getPageMeta(path);
  const course = courses.find((item) => getCoursePath(item) === path);
  const faq = FAQ_BY_PATH[path];

  const structuredData = [organizationSchema];
  if (course) {
    structuredData.push(
      buildCourseSchema({ course, description: meta.description, path }),
      buildBreadcrumbSchema({ course, path }),
    );
  }
  if (faq) {
    structuredData.push(buildFaqSchema(faq));
  }

  return (
    <>
      <Seo path={path} noindex={!PAGE_META[path]} />
      <JsonLd data={structuredData} />
      <WhatsAppButton />
      <ScrollToTop />
      <Outlet />
    </>
  );
}
