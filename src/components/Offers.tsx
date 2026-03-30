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
    title: 'Choisissez votre formule d\'automatisation',
    subtitle: 'Trois formules conçues pour automatiser vos processus, de la première intégration à la transformation digitale complète.',
    valueLabel: 'Ce que vous obtenez',
    effortLabel: 'Votre implication',
    timelineLabel: 'Premiers résultats',
    popularBadge: 'Le plus populaire',
    perMonth: '/mois',
    guarantee: 'Garantie Satisfaction : un point de validation est prévu à chaque étape. Si le résultat ne correspond pas à vos attentes, nous ajustons sans frais supplémentaires jusqu\'à votre satisfaction.',
    tiers: [
      {
        name: 'Starter Automation',
        tagline: 'Collaborative — vous participez au design',
        description: 'L\'essentiel pour démarrer avec l\'automatisation. Nous auditons vos processus et mettons en place vos premiers workflows automatisés.',
        icon: Users,
        effort: 'Collaborative — vous participez au design',
        timeline: '2-3 semaines',
        features: [
          'Audit de vos processus existants',
          'Jusqu\'à 2 workflows automatisés',
          'Intégration avec vos outils (CRM, email, etc.)',
          'Configuration et tests complets',
          'Documentation technique',
          'Support par email pendant 1 mois',
        ],
        outcome: 'Vos premières automatisations en production en moins de 3 semaines',
        cta: 'Démarrer avec Starter',
        popular: false,
        price: 750,
      },
      {
        name: 'Business Automation',
        tagline: 'Minimale — 30 min/semaine de suivi',
        description: 'La formule complète pour automatiser vos processus clés avec l\'IA. Nous construisons, testons et optimisons vos workflows de bout en bout.',
        icon: Zap,
        effort: 'Minimale — 30 min/semaine de suivi',
        timeline: '3-5 semaines',
        features: [
          'Tout le plan Starter, plus :',
          'Jusqu\'à 5 workflows automatisés',
          'Intégrations avancées multi-outils (API, webhooks)',
          'Automatisations avec IA intégrée (Claude, GPT)',
          'Dashboard de monitoring en temps réel',
          'Formation de votre équipe (2h)',
          'A/B testing et optimisation des workflows',
          'Support prioritaire pendant 3 mois',
        ],
        outcome: 'Des processus entièrement automatisés qui vous font gagner 15-20h par semaine',
        cta: 'Choisir Business',
        popular: true,
        price: 1450,
      },
      {
        name: 'Enterprise / Sur Mesure',
        tagline: 'Transformation digitale complète',
        description: 'Une solution d\'automatisation globale pour les entreprises qui veulent transformer leurs opérations à grande échelle, avec des agents IA personnalisés et un accompagnement dédié.',
        icon: Rocket,
        effort: 'Minimale — nous gérons tout',
        timeline: '4-8 semaines selon complexité',
        features: [
          'Tout le plan Business, plus :',
          'Workflows illimités',
          'Architecture d\'automatisation complète multi-départements',
          'Intégration ERP, CRM, comptabilité, RH',
          'Agents IA personnalisés (chatbot, vocal, email)',
          'Développement sur mesure (Python, APIs custom)',
          'Formation complète de vos équipes (journée entière)',
          'Support et maintenance 6 mois',
          'Account manager dédié',
          'SLA garanti avec temps de réponse < 4h',
        ],
        outcome: 'Une transformation digitale complète avec un ROI mesurable dès le premier mois',
        cta: 'Demander un devis',
        popular: false,
        price: null,
        priceLabel: 'Sur devis',
      },
    ] as Tier[],
  },
  EN: {
    eyebrow: 'OUR OFFERS',
    title: 'Choose your automation plan',
    subtitle: 'Three plans designed to automate your processes, from first integration to full digital transformation.',
    valueLabel: 'What you get',
    effortLabel: 'Your involvement',
    timelineLabel: 'First results',
    popularBadge: 'Most popular',
    perMonth: '/mo',
    guarantee: 'Satisfaction Guarantee: a validation checkpoint is scheduled at each stage. If the result doesn\'t meet your expectations, we adjust at no extra cost until you\'re satisfied.',
    tiers: [
      {
        name: 'Starter Automation',
        tagline: 'Collaborative — you participate in the design',
        description: 'The essentials to get started with automation. We audit your processes and set up your first automated workflows.',
        icon: Users,
        effort: 'Collaborative — you participate in the design',
        timeline: '2-3 weeks',
        features: [
          'Audit of your existing processes',
          'Up to 2 automated workflows',
          'Integration with your tools (CRM, email, etc.)',
          'Complete setup and testing',
          'Technical documentation',
          'Email support for 1 month',
        ],
        outcome: 'Your first automations in production in under 3 weeks',
        cta: 'Start with Starter',
        popular: false,
        price: 750,
      },
      {
        name: 'Business Automation',
        tagline: 'Minimal — 30 min/week check-in',
        description: 'The complete package to automate your key processes with AI. We build, test, and optimize your workflows end to end.',
        icon: Zap,
        effort: 'Minimal — 30 min/week check-in',
        timeline: '3-5 weeks',
        features: [
          'Everything in Starter, plus:',
          'Up to 5 automated workflows',
          'Advanced multi-tool integrations (API, webhooks)',
          'AI-powered automations (Claude, GPT)',
          'Real-time monitoring dashboard',
          'Team training (2h)',
          'A/B testing and workflow optimization',
          'Priority support for 3 months',
        ],
        outcome: 'Fully automated processes saving you 15-20 hours per week',
        cta: 'Choose Business',
        popular: true,
        price: 1450,
      },
      {
        name: 'Enterprise / Custom',
        tagline: 'Full-scale digital transformation',
        description: 'A comprehensive automation solution for businesses looking to transform their operations at scale, with custom AI agents and dedicated support.',
        icon: Rocket,
        effort: 'Minimal — we handle everything',
        timeline: '4-8 weeks depending on complexity',
        features: [
          'Everything in Business, plus:',
          'Unlimited workflows',
          'Complete multi-department automation architecture',
          'ERP, CRM, accounting, HR integration',
          'Custom AI agents (chatbot, voice, email)',
          'Custom development (Python, custom APIs)',
          'Full team training (full day)',
          '6-month support and maintenance',
          'Dedicated account manager',
          'Guaranteed SLA with < 4h response time',
        ],
        outcome: 'A complete digital transformation with measurable ROI from day one',
        cta: 'Request a quote',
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
