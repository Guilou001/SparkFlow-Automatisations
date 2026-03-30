import { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';
import { ArrowRight } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Comparison from './components/Comparison';
import Pipeline from './components/Pipeline';
import ClientRoadmap from './components/ClientRoadmap';
import Offers from './components/Offers';
import Founder from './components/Founder';
import CalBooking from './components/CalBooking';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

// Lazy-loaded secondary views (code splitting)
const ROICalculator = lazy(() => import('./components/ROICalculator'));
const TechStack = lazy(() => import('./components/TechStack'));
const Training = lazy(() => import('./components/Training'));
const Blog = lazy(() => import('./components/Blog'));
const LegalNotice = lazy(() => import('./components/LegalNotice'));
const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'));

export type Lang = 'FR' | 'EN';

const BASE_URL = 'https://sparkflow-landing.vercel.app';

const seo: Record<string, { FR: { title: string; desc: string }; EN: { title: string; desc: string } }> = {
  '/': {
    FR: { title: 'Sparkflow | Generation de Leads B2B Automatisee au Quebec', desc: 'Sparkflow construit votre systeme de prospection automatise pour remplir votre agenda de rendez-vous qualifies B2B. Agence basee au Quebec, Canada.' },
    EN: { title: 'Sparkflow | Automated B2B Lead Generation in Quebec', desc: 'Sparkflow builds your automated prospecting system to fill your calendar with qualified B2B meetings. Agency based in Quebec, Canada.' },
  },
  '/roi': {
    FR: { title: 'Calculateur ROI | Sparkflow', desc: 'Estimez votre retour sur investissement avec la prospection automatisee B2B. Calculateur interactif gratuit.' },
    EN: { title: 'ROI Calculator | Sparkflow', desc: 'Estimate your return on investment with automated B2B prospecting. Free interactive calculator.' },
  },
  '/automations': {
    FR: { title: 'Automatisations & Etudes de cas | Sparkflow', desc: 'Decouvrez nos automatisations de prospection B2B et nos etudes de cas clients avec resultats concrets.' },
    EN: { title: 'Automations & Case Studies | Sparkflow', desc: 'Discover our B2B prospecting automations and client case studies with concrete results.' },
  },
  '/training': {
    FR: { title: 'Formation IA & Sales | Sparkflow', desc: 'Formez votre equipe commerciale a l\'IA et a la prospection automatisee. Formations pratiques et sur mesure.' },
    EN: { title: 'AI & Sales Training | Sparkflow', desc: 'Train your sales team on AI and automated prospecting. Practical, tailored training programs.' },
  },
  '/blog': {
    FR: { title: 'Blog Prospection B2B | Sparkflow', desc: 'Articles et guides pratiques pour maitriser la prospection B2B, le cold email, LinkedIn et l\'automatisation.' },
    EN: { title: 'B2B Prospecting Blog | Sparkflow', desc: 'Articles and practical guides to master B2B prospecting, cold email, LinkedIn and automation.' },
  },
  '/legal': {
    FR: { title: 'Mentions Legales | Sparkflow', desc: 'Mentions legales du site Sparkflow. Editeur, hebergement, propriete intellectuelle, droit applicable.' },
    EN: { title: 'Legal Notice | Sparkflow', desc: 'Legal notice for the Sparkflow website. Publisher, hosting, intellectual property, applicable law.' },
  },
  '/privacy': {
    FR: { title: 'Politique de Confidentialite | Sparkflow', desc: 'Politique de confidentialite de Sparkflow. Protection des renseignements personnels conformement a la Loi 25 du Quebec.' },
    EN: { title: 'Privacy Policy | Sparkflow', desc: 'Sparkflow privacy policy. Personal information protection in accordance with Quebec Law 25.' },
  },
};

// Scroll to top on route change, handle hash scrolling
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait for DOM to render, then scroll to anchor
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
}

function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero lang={lang} />
      <Comparison lang={lang} />
      <Pipeline lang={lang} />
      <ClientRoadmap lang={lang} />
      <Offers lang={lang} />
      <Founder lang={lang} />
      <CalBooking lang={lang} />
      <FAQ lang={lang} />
    </>
  );
}

function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang === 'en') return 'EN';
    return 'FR';
  });
  const [showMobileCta, setShowMobileCta] = useState(false);
  const location = useLocation();

  const toggleLang = () => setLang((l) => (l === 'FR' ? 'EN' : 'FR'));

  useEffect(() => {
    const handleScroll = () => {
      setShowMobileCta(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentSeo = seo[location.pathname] || seo['/'];
  const meta = currentSeo[lang];
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-white text-text font-sans antialiased overflow-x-clip selection:bg-spark selection:text-white">
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.desc} />
        <link rel="canonical" href={`${BASE_URL}${location.pathname}`} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.desc} />
        <meta property="og:url" content={`${BASE_URL}${location.pathname}`} />
        <html lang={lang === 'FR' ? 'fr' : 'en'} />
        <link rel="alternate" hrefLang="fr" href={`${BASE_URL}${location.pathname}?lang=fr`} />
        <link rel="alternate" hrefLang="en" href={`${BASE_URL}${location.pathname}?lang=en`} />
        <link rel="alternate" hrefLang="x-default" href={`${BASE_URL}${location.pathname}`} />
      </Helmet>

      <ScrollManager />
      <Navbar lang={lang} toggleLang={toggleLang} />

      <main>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-3 border-spark border-t-transparent rounded-full animate-spin" /></div>}>
          <Routes>
            <Route path="/" element={<HomePage lang={lang} />} />
            <Route path="/roi" element={<ROICalculator lang={lang} />} />
            <Route path="/automations" element={<TechStack lang={lang} />} />
            <Route path="/training" element={<Training lang={lang} />} />
            <Route path="/blog" element={<Blog lang={lang} />} />
            <Route path="/legal" element={<LegalNotice lang={lang} />} />
            <Route path="/privacy" element={<PrivacyPolicy lang={lang} />} />
            <Route path="*" element={<HomePage lang={lang} />} />
          </Routes>
        </Suspense>
      </main>

      <Footer lang={lang} />

      {/* Floating mobile CTA */}
      {isHome && showMobileCta && (
        <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-sm border-t border-border px-4 py-3">
          <a
            href="#booking"
            className="flex items-center justify-center gap-2 bg-spark hover:bg-spark-hover text-white w-full py-3.5 rounded-xl font-semibold text-sm transition-colors"
          >
            {lang === 'FR' ? 'Obtenir un rendez-vous' : 'Book a meeting'}
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}

      <Analytics />
    </div>
  );
}

export default App;
