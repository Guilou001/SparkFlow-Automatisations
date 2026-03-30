import { useState } from 'react';
import { ArrowRight, Check, Zap, Users, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Lang } from '../App';

type Currency = 'EUR' | 'USD' | 'CAD';

const currencyConfig: Record<Currency, { symbol: string; label: string; rate: number }> = {
  EUR: { symbol: '€', label: 'EUR', rate: 1 },
  USD: { symbol: '$', label: 'USD', rate: 1.08 },
  CAD: { symbol: 'C$', label: 'CAD', rate: 1.47 },
};

interface Tier {
  name: string;
  tagline: string;
  description: string;
  icon: typeof Zap;
  effort: string;
  timeline: string;
  features: string[];
  outcome: string;
  cta: string;
  popular?: boolean;
  price: number | null;
  priceLabel?: string;
}

const content = {
  FR: {
    eyebrow: 'NOS OFFRES',
    title: 'Choisissez votre niveau d\'accompagnement',
    subtitle: 'Trois formules conçues pour s\'adapter à votre maturité commerciale et à vos objectifs de croissance.',
    valueLabel: 'Ce que vous obtenez',
    effortLabel: 'Votre implication',
    timelineLabel: 'Premiers résultats',
    popularBadge: 'Le plus populaire',
    perMonth: '/mois',
    guarantee: 'Garantie Go/NoGo : un point formel est prévu à chaque étape. Si les résultats intermédiaires ne sont pas au rendez-vous, on ajuste ensemble, sans engagement supplémentaire.',
    tiers: [
      {
        name: 'Pipeline Accelerator',
        tagline: 'Done With You',
        description: 'Vous exécutez, on vous guide. Idéal si vous avez une équipe commerciale et souhaitez monter en compétence sur les outils et la méthode.',
        icon: Users,
        effort: 'Élevée, vous êtes aux commandes',
        timeline: '60-90 jours',
        features: [
          'Audit complet de votre ICP et de votre marché',
          'Playbooks et templates de séquences personnalisés',
          'Formation pratique sur n8n, Lemlist, Apollo.io',
          'Coaching hebdomadaire (1h) pendant 3 mois',
          'Accès à notre bibliothèque de prompts IA',
          'Revue de vos campagnes avec feedback détaillé',
        ],
        outcome: 'Votre équipe devient autonome sur la prospection outbound',
        cta: 'Démarrer l\'accélérateur',
        popular: false,
        price: 1050,
      },
      {
        name: 'Growth Engine',
        tagline: 'Hybride, Done For You + Done With You',
        description: 'On construit et opère le système. Vous collaborez sur la stratégie et prenez les rendez-vous. Le meilleur des deux mondes.',
        icon: Zap,
        effort: 'Modérée, 30 min/semaine de suivi',
        timeline: '30 jours',
        features: [
          'Tout le Pipeline Accelerator inclus',
          'Configuration complète de l\'infrastructure d\'envoi',
          'Rédaction des séquences Email + LinkedIn par nos soins',
          'Campagnes lancées et optimisées par Sparkflow',
          'Reporting hebdomadaire avec métriques clés',
          'A/B testing continu et optimisation des séquences',
          'Enrichissement IA des données prospects (Claude + Apollo)',
          'Dashboard de suivi en temps réel',
        ],
        outcome: 'Des rendez-vous qualifiés dans votre agenda dès le premier mois',
        cta: 'Lancer le moteur de croissance',
        popular: true,
        price: 1750,
      },
      {
        name: 'Automatisations Sur Mesure',
        tagline: 'Solutions personnalisées pour vos processus',
        description: 'Vous avez un processus répétitif à automatiser ? Nous auditons vos workflows et créons des automatisations sur mesure qui s\'intègrent parfaitement à votre stack existant.',
        icon: Rocket,
        effort: 'Minimale, nous gérons tout',
        timeline: '1-3 semaines selon complexité',
        features: [
          'Audit complet de vos processus métier',
          'Cartographie des opportunités d\'automatisation',
          'Développement d\'automatisations sur mesure (n8n, Zapier, Make)',
          'Intégration avec vos outils existants (CRM, ERP, etc.)',
          'Tests et validation avant déploiement',
          'Documentation technique complète',
          'Formation de votre équipe aux automatisations',
          'Support et maintenance pendant 3 mois',
          'Optimisations et ajustements inclus',
        ],
        outcome: 'Des processus automatisés qui vous font gagner des heures chaque semaine',
        cta: 'Demander un audit gratuit',
        popular: false,
        price: null,
        priceLabel: 'Sur devis',
      },
    ] as Tier[],
  },
  EN: {
    eyebrow: 'OUR OFFERS',
    title: 'Choose your level of support',
    subtitle: 'Three plans designed to match your sales maturity and growth objectives.',
    valueLabel: 'What you get',
    effortLabel: 'Your involvement',
    timelineLabel: 'First results',
    popularBadge: 'Most popular',
    perMonth: '/mo',
    guarantee: 'Go/NoGo guarantee: a formal review is built into each phase. If interim results fall short, we adjust together, with no additional commitment.',
    tiers: [
      {
        name: 'Pipeline Accelerator',
        tagline: 'Done With You',
        description: 'You execute, we guide. Perfect if you have a sales team and want to master the tools and methodology.',
        icon: Users,
        effort: 'High, you\'re in the driver\'s seat',
        timeline: '60-90 days',
        features: [
          'Full ICP and market audit',
          'Custom playbooks and sequence templates',
          'Hands-on training on n8n, Lemlist, Apollo.io',
          'Weekly coaching (1h) for 3 months',
          'Access to our AI prompt library',
          'Campaign review with detailed feedback',
        ],
        outcome: 'Your team becomes autonomous on outbound prospecting',
        cta: 'Start the Accelerator',
        popular: false,
        price: 1050,
      },
      {
        name: 'Growth Engine',
        tagline: 'Hybrid, Done For You + Done With You',
        description: 'We build and operate the system. You collaborate on strategy and take the meetings. The best of both worlds.',
        icon: Zap,
        effort: 'Moderate, 30 min/week check-in',
        timeline: '30 days',
        features: [
          'Everything in Pipeline Accelerator',
          'Full sending infrastructure setup',
          'Email + LinkedIn sequences written by our team',
          'Campaigns launched and optimized by Sparkflow',
          'Weekly reporting with key metrics',
          'Continuous A/B testing and sequence optimization',
          'AI-powered prospect data enrichment (Claude + Apollo)',
          'Real-time tracking dashboard',
        ],
        outcome: 'Qualified meetings in your calendar within the first month',
        cta: 'Launch the Growth Engine',
        popular: true,
        price: 1750,
      },
      {
        name: 'Custom Automations',
        tagline: 'Tailored solutions for your processes',
        description: 'Have a repetitive process to automate? We audit your workflows and create custom automations that integrate perfectly with your existing stack.',
        icon: Rocket,
        effort: 'Minimal, we handle everything',
        timeline: '1-3 weeks depending on complexity',
        features: [
          'Complete business process audit',
          'Automation opportunities mapping',
          'Custom automation development (n8n, Zapier, Make)',
          'Integration with your existing tools (CRM, ERP, etc.)',
          'Testing and validation before deployment',
          'Complete technical documentation',
          'Team training on automations',
          '3-month support and maintenance',
          'Optimizations and adjustments included',
        ],
        outcome: 'Automated processes that save you hours every week',
        cta: 'Request a free audit',
        popular: false,
        price: null,
        priceLabel: 'Custom quote',
      },
    ] as Tier[],
  },
};

export default function Offers({ lang }: { lang: Lang }) {
  const t = content[lang];
  const [currency, setCurrency] = useState<Currency>('CAD');
  const [annual, setAnnual] = useState(false);

  const formatPrice = (price: number) => {
    const base = annual ? Math.round(price * 0.8) : price;
    const converted = Math.ceil((base * currencyConfig[currency].rate) / 100) * 100;
    return `${currencyConfig[currency].symbol}${converted.toLocaleString('fr-FR')}`;
  };

  return (
    <section id="offres" className="py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-spark text-xs font-semibold tracking-[0.15em] uppercase mb-4 px-3 py-1 rounded bg-spark-light border border-spark/15">
            {t.eyebrow}
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            {t.title}
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">{t.subtitle}</p>

          {/* Billing toggle + Currency selector */}
          <div className="flex flex-col items-center gap-4 mt-8">
            {/* Monthly / Annual toggle */}
            <div className="flex items-center gap-3 bg-surface rounded-xl p-1.5 border border-border">
              <button
                onClick={() => setAnnual(false)}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  !annual ? 'bg-white text-text shadow-sm' : 'text-text-muted hover:text-text'
                }`}
              >
                {lang === 'FR' ? 'Mensuel' : 'Monthly'}
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                  annual ? 'bg-white text-text shadow-sm' : 'text-text-muted hover:text-text'
                }`}
              >
                {lang === 'FR' ? 'Annuel' : 'Annual'}
                <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">-20%</span>
              </button>
            </div>

            {/* Currency selector */}
            <div className="flex items-center gap-2">
              {(['CAD', 'EUR', 'USD'] as Currency[]).map((cur) => (
                <button
                  key={cur}
                  onClick={() => setCurrency(cur)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    currency === cur
                      ? 'bg-spark text-white shadow-sm'
                      : 'bg-surface text-text-muted hover:text-text border border-border'
                  }`}
                >
                  {currencyConfig[cur].symbol} {currencyConfig[cur].label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tier cards */}
        <div className="grid lg:grid-cols-3 gap-5 mb-10">
          {t.tiers.map((tier, idx) => {
            const Icon = tier.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className={`rounded-2xl border p-7 flex flex-col relative ${
                  tier.popular
                    ? 'border-spark bg-white shadow-lg shadow-spark/8'
                    : 'border-border bg-white'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-spark text-white text-xs font-semibold rounded-full">
                    {t.popularBadge}
                  </div>
                )}

                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${tier.popular ? 'bg-spark text-white' : 'bg-spark-light text-spark'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{tier.name}</h3>
                    <p className="text-text-muted text-xs font-medium">{tier.tagline}</p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-4">
                  {tier.price !== null ? (
                    <div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black text-text">
                          {formatPrice(tier.price)}
                        </span>
                        <span className="text-text-muted text-sm font-medium">
                          {annual ? (lang === 'FR' ? '/mois (facturé annuellement)' : '/mo (billed annually)') : t.perMonth}
                        </span>
                      </div>
                      {annual && (
                        <p className="text-emerald-600 text-xs font-semibold mt-1">
                          {lang === 'FR' ? 'Vous économisez 20%' : 'You save 20%'}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="text-2xl font-bold text-spark">
                      {tier.priceLabel}
                    </div>
                  )}
                </div>

                <p className="text-text-muted text-sm leading-relaxed mb-6">{tier.description}</p>

                {/* Effort & Timeline */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-surface rounded-lg p-3">
                    <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-1">{t.effortLabel}</p>
                    <p className="text-xs font-medium text-text">{tier.effort}</p>
                  </div>
                  <div className="bg-surface rounded-lg p-3">
                    <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-1">{t.timelineLabel}</p>
                    <p className="text-xs font-medium text-text">{tier.timeline}</p>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6 flex-grow">
                  <p className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-3">{t.valueLabel}</p>
                  <ul className="space-y-2">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-spark flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-text">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Outcome */}
                <div className="bg-spark-light rounded-lg p-3 border border-spark/10 mb-5">
                  <p className="text-spark text-sm font-semibold">{tier.outcome}</p>
                </div>

                {/* CTA */}
                <a
                  href="#booking"
                  className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-colors group ${
                    tier.popular
                      ? 'bg-spark hover:bg-spark-hover text-white'
                      : 'bg-text hover:bg-navy text-white'
                  }`}
                >
                  {tier.cta}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-text-muted text-sm leading-relaxed">
            {t.guarantee}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
