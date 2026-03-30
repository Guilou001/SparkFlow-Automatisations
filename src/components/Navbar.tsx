import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Menu, X, Globe, Zap, ArrowLeft, ChevronDown, Calculator, Cpu, GraduationCap, BookOpen } from 'lucide-react';
import type { Lang } from '../App';

interface NavItem {
  label: string;
  hash: string;
}

interface DropdownItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
}

const navItems: Record<string, NavItem[]> = {
  FR: [
    { label: 'Services', hash: '#services' },
    { label: 'Méthode', hash: '#methode' },
    { label: 'Offres', hash: '#offres' },
    { label: 'FAQ', hash: '#faq' },
  ],
  EN: [
    { label: 'Services', hash: '#services' },
    { label: 'Method', hash: '#methode' },
    { label: 'Offers', hash: '#offres' },
    { label: 'FAQ', hash: '#faq' },
  ],
};

const dropdownLabel: Record<string, string> = { FR: 'Ressources', EN: 'Resources' };

const dropdownItems: Record<string, DropdownItem[]> = {
  FR: [
    { label: 'Calculateur ROI', path: '/roi', icon: Calculator, desc: 'Estimez votre retour sur investissement' },
    { label: 'Automatisations', path: '/automations', icon: Cpu, desc: 'Découvrez nos workflows automatisés sur mesure' },
    { label: 'Formation', path: '/training', icon: GraduationCap, desc: 'Formez votre équipe à l\'IA et à l\'automatisation' },
    { label: 'Blog', path: '/blog', icon: BookOpen, desc: 'Articles et guides sur l\'automatisation' },
  ],
  EN: [
    { label: 'ROI Calculator', path: '/roi', icon: Calculator, desc: 'Estimate your return on investment' },
    { label: 'Automations', path: '/automations', icon: Cpu, desc: 'Discover our custom automated workflows' },
    { label: 'Training', path: '/training', icon: GraduationCap, desc: 'Train your team on AI and automation' },
    { label: 'Blog', path: '/blog', icon: BookOpen, desc: 'Articles and guides on automation' },
  ],
};

interface NavbarProps {
  lang: Lang;
  toggleLang: () => void;
}

export default function Navbar({ lang, toggleLang }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (item: NavItem) => {
    if (isHome) {
      const el = document.querySelector(item.hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/' + item.hash);
    }
    setOpen(false);
  };

  const handleDropdownClick = (item: DropdownItem) => {
    navigate(item.path);
    setDropdownOpen(false);
    setMobileDropdownOpen(false);
    setOpen(false);
  };

  const goHome = () => {
    navigate('/');
    setOpen(false);
    setDropdownOpen(false);
  };

  const handleCtaClick = () => {
    if (isHome) {
      const el = document.querySelector('#booking');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#booking');
    }
    setOpen(false);
  };

  const isDropdownView = ['/roi', '/automations', '/training', '/blog'].includes(location.pathname);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-border transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-spark rounded-lg flex items-center justify-center">
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-text">
            Spark<span className="text-spark">flow</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {!isHome && (
            <button
              onClick={goHome}
              className="flex items-center gap-1 text-sm font-medium text-spark hover:text-spark-hover transition-colors mr-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {lang === 'FR' ? 'Accueil' : 'Home'}
            </button>
          )}
          {navItems[lang].map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item)}
              className="text-sm font-medium text-text-muted hover:text-text transition-colors"
            >
              {item.label}
            </button>
          ))}

          {/* Ressources dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                isDropdownView ? 'text-spark' : 'text-text-muted hover:text-text'
              }`}
            >
              {dropdownLabel[lang]}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute top-full right-0 mt-3 w-72 bg-white rounded-xl border border-border shadow-xl py-2 z-50">
                {dropdownItems[lang].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.path}
                      onClick={() => handleDropdownClick(item)}
                      className={`w-full text-left px-4 py-3 flex items-start gap-3 hover:bg-surface transition-colors ${
                        location.pathname === item.path ? 'bg-spark-light' : ''
                      }`}
                    >
                      <div className="w-9 h-9 rounded-lg bg-spark-light flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-spark" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-text">{item.label}</div>
                        <div className="text-xs text-text-muted mt-0.5">{item.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 text-sm font-medium text-text-muted hover:text-text transition-colors"
          >
            <Globe className="w-4 h-4" />
            {lang}
          </button>
          <button
            onClick={handleCtaClick}
            className="bg-spark hover:bg-spark-hover text-white px-5 py-2.5 rounded-lg font-semibold text-sm transition-colors"
          >
            {lang === 'FR' ? 'Obtenir un rendez-vous' : 'Book a meeting'}
          </button>
        </div>

        {/* Mobile menu button */}
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-border px-6 py-6 space-y-3">
          {!isHome && (
            <button
              onClick={goHome}
              className="flex items-center gap-1.5 text-base font-medium text-spark py-2"
            >
              <ArrowLeft className="w-4 h-4" />
              {lang === 'FR' ? 'Accueil' : 'Home'}
            </button>
          )}
          {navItems[lang].map((item) => (
            <button
              key={item.label}
              className="block text-base font-medium text-text py-2"
              onClick={() => handleNavClick(item)}
            >
              {item.label}
            </button>
          ))}

          {/* Mobile Ressources dropdown */}
          <div>
            <button
              onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
              className={`flex items-center gap-2 text-base font-medium py-2 w-full ${
                isDropdownView ? 'text-spark' : 'text-text'
              }`}
            >
              {dropdownLabel[lang]}
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileDropdownOpen && (
              <div className="pl-4 space-y-1 mt-1">
                {dropdownItems[lang].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.path}
                      onClick={() => handleDropdownClick(item)}
                      className={`flex items-center gap-3 py-2.5 w-full text-left ${
                        location.pathname === item.path ? 'text-spark' : 'text-text-muted'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button onClick={toggleLang} className="text-sm font-medium text-text-muted">
              <Globe className="w-4 h-4 inline mr-1" />{lang}
            </button>
          </div>
          <button
            onClick={handleCtaClick}
            className="block w-full bg-spark text-white text-center px-5 py-3 rounded-lg font-semibold text-sm"
          >
            {lang === 'FR' ? 'Obtenir un rendez-vous' : 'Book a meeting'}
          </button>
        </div>
      )}
    </header>
  );
}
