import { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer, MobileActionBar } from './components/Footer';
import { EnquiryProvider } from './components/Enquiry';
import { SERVICES, whatsappLink } from './data/margoData';
import { WhatsAppIcon } from './components/icons';
import { currentRoute, pageKey, type Route } from './routing';
import { scrollToTarget, startSmoothScroll } from './lib/scroll';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { FaqPage } from './pages/FaqPage';
import { Loader } from './components/Loader';

const TITLE = 'Margo Advisory';

function titleFor(route: Route) {
  switch (route.page) {
    case 'home':
      return `${TITLE} | Financial advisor in Mumbai`;
    case 'services':
      return `Services | ${TITLE}`;
    case 'service': {
      const s = SERVICES.find((x) => x.id === route.id);
      return s ? `${s.title} | ${TITLE}` : `Not found | ${TITLE}`;
    }
    case 'about':
      return `About me | ${TITLE}`;
    case 'contact':
      return `Contact | ${TITLE}`;
    case 'faq':
      return `FAQ | ${TITLE}`;
    default:
      return `Not found | ${TITLE}`;
  }
}

function pageFor(route: Route) {
  switch (route.page) {
    case 'home':
      return <HomePage />;
    case 'services':
      return <ServicesPage />;
    case 'service': {
      const s = SERVICES.find((x) => x.id === route.id);
      return s ? <ServiceDetailPage service={s} /> : <NotFoundPage />;
    }
    case 'about':
      return <AboutPage />;
    case 'contact':
      return <ContactPage />;
    case 'faq':
      return <FaqPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => currentRoute());
  const [key, setKey] = useState(pageKey);

  useEffect(() => {
    startSmoothScroll();
    const sync = () => {
      setRoute(currentRoute());
      setKey(pageKey());
    };
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  useEffect(() => {
    document.title = titleFor(route);
  }, [route]);

  // New page: jump to its #anchor once it has rendered, otherwise start at the top.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    scrollToTarget('top', true);
    if (hash) {
      const t = window.setTimeout(() => scrollToTarget(hash), 120);
      return () => window.clearTimeout(t);
    }
  }, [key]);

  return (
    <MotionConfig reducedMotion="user">
      <EnquiryProvider>
        <Loader />
        <div className="min-h-screen bg-paper text-ink flex flex-col font-sans">
          <Navbar route={route} />
                      <motion.main
              id="main"
              key={key}
              className="flex-grow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {pageFor(route)}
            </motion.main>
          <Footer />
          <MobileActionBar route={route} />

          {/* Desktop: WhatsApp, always one click away at the bottom right. */}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="group hidden lg:flex fixed bottom-6 right-6 z-40 items-center h-14 rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_-10px_rgba(37,211,102,0.7)] transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span className="w-14 h-14 flex items-center justify-center">
              <WhatsAppIcon className="w-7 h-7 [&_path]:fill-white" />
            </span>
            <span className="max-w-0 overflow-hidden whitespace-nowrap text-[14px] font-semibold transition-[max-width,padding] duration-300 group-hover:max-w-[160px] group-hover:pr-5">
              Chat on WhatsApp
            </span>
          </a>
        </div>
      </EnquiryProvider>
    </MotionConfig>
  );
}
