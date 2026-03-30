import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Zap, ArrowRight, Linkedin, Twitter, Mail } from 'lucide-react';
import type { Lang } from '../App';

interface FooterLink {
  label: string;
  hash?: string;
  path?: string;
}

interface FooterColumn {
  title: string;
  items: FooterLink[];
}

const content: Record<string, {
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButton: string;
  description: string;
  columns: FooterColumn[];
  email: string;
  copyright: string;
}> = {
  FR: {
    ctaTitle: 'Prêt à automatiser vos processus et gagner du temps ?',
    ctaSubtitle: 'Premier échange de 30 min gratuit et sans engagement.',
    ctaButton: 'Obtenir un rendez-vous',
    description:
      "Sparkflow. Agence experte en automatisation sur mesure et intégration IA. Nous transformons vos processus manuels en workflows automatisés et performants.",
    columns: [
      {
        title: 'Services',
        items: [
          { label: 'Pourquoi Sparkflow', hash: '#services' },
          { label: 'Notre méthode', hash: '#methode' },
          { label: 'Nos offres', hash: '#offres' },
          { label: 'Automatisations', path: '/automations' },
          { label: 'Formation IA & Automatisation', path: '/training' },
        ],
      },
      {
        title: 'Ressources',
        items: [
          { label: 'Blog', path: '/blog' },
          { label: 'Calculateur ROI', path: '/roi' },
          { label: 'FAQ', hash: '#faq' },
        ],
      },
      {
        title: 'Entreprise',
        items: [
          { label: 'Contact', hash: '#booking' },
          { label: 'Mentions légales', path: '/legal' },
          { label: 'Politique de confidentialité', path: '/privacy' },
        ],
      },
    ],
    email: 'vaudescal.guillaumepro@gmail.com',
    copyright: `© ${new Date().getFullYear()} Sparkflow. Tous droits réservés.`,
  },
  EN: {
    ctaTitle: 'Ready to automate your processes and save time?',
    ctaSubtitle: 'Free 30-minute discovery call, no commitment.',
    ctaButton: 'Book a meeting',
    description:
      'Sparkflow. Expert agency in custom automation and AI integration. We transform your manual processes into automated, high-performance workflows.',
    columns: [
      {
        title: 'Services',
        items: [
          { label: 'Why Sparkflow', hash: '#services' },
          { label: 'Our Method', hash: '#methode' },
          { label: 'Our Plans', hash: '#offres' },
          { label: 'Automations', path: '/automations' },
          { label: 'AI & Automation Training', path: '/training' },
        ],
      },
      {
        title: 'Resources',
        items: [
          { label: 'Blog', path: '/blog' },
          { label: 'ROI Calculator', path: '/roi' },
          { label: 'FAQ', hash: '#faq' },
        ],
      },
      {
        title: 'Company',
        items: [
          { label: 'Contact', hash: '#booking' },
          { label: 'Legal Notice', path: '/legal' },
          { label: 'Privacy Policy', path: '/privacy' },
        ],
      },
    ],
    email: 'vaudescal.guillaumepro@gmail.com',
    copyright: `© ${new Date().getFullYear()} Sparkflow. All rights reserved.`,
  },
};

interface FooterProps {
  lang: Lang;
}

export default function Footer({ lang }: FooterProps) {
  const t = content[lang];
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleLinkClick = (item: FooterLink) => {
    if (item.path) {
      navigate(item.path);
    } else if (item.hash) {
      if (isHome) {
        const el = document.querySelector(item.hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/' + item.hash);
      }
    }
  };

  return (
    <footer className="bg-navy text-white">
      {/* CTA Band */}
      <div id="contact" className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-4">
            {t.ctaTitle}
          </h2>
          <p className="text-white/40 text-lg mb-8">{t.ctaSubtitle}</p>
          <a
            href={`mailto:${t.email}`}
            className="inline-flex items-center gap-2 bg-spark hover:bg-spark-hover text-white px-8 py-4 rounded-xl font-semibold text-base transition-colors group"
          >
            {t.ctaButton}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Footer content */}
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-8">
        <div className="grid lg:grid-cols-[2fr_3fr] gap-14 mb-14">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 bg-spark rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="font-extrabold text-xl tracking-tight">
                Spark<span className="text-spark">flow</span>
              </span>
            </Link>
            <p className="text-white/35 text-sm leading-relaxed max-w-sm mb-6">{t.description}</p>
            <a
              href={`mailto:${t.email}`}
              className="inline-flex items-center gap-2 text-white/40 hover:text-spark text-sm transition-colors"
            >
              <Mail className="w-4 h-4" />
              {t.email}
            </a>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {t.columns.map((col) => (
              <div key={col.title}>
                <h4 className="font-bold text-sm mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <button
                        onClick={() => handleLinkClick(item)}
                        className="text-white/35 hover:text-white transition-colors text-sm text-left"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-xs">{t.copyright}</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white/25 hover:text-white transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="text-white/25 hover:text-white transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
