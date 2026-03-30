import { useState } from 'react';
import { ArrowRight, Check, Zap, Users, Rocket, Shield, TrendingUp, Handshake } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Lang } from '../App';

type Currency = 'EUR' | 'USD' | 'CAD';

const currencyConfig: Record<Currency, { symbol: string; label: string; rate: number }> = {
  EUR: { symbol: '€', label: 'EUR', rate: 1 },
  USD: { symbol: '$', label: 'USD', rate: 1.08 },
  CAD: { symbol: 'C$', label: 'CAD', rate: 1.47 },
};

interface BuildTier {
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
  price: number;
}

interface RetainerTier {
  name: string;
  description: string;
  icon: typeof Shield;
  features: string[];
  cta: string;
  popular?: boolean;
  price: number;
}

const content = {
  FR: {
    eyebrow: 'NOS OFFRES',
    title: 'Choisissez votre formule d\'automatisation',
    subtitle: 'Du diagnostic gratuit au retainer mensuel, un parcours complet pour automatiser votre entreprise.',
    valueLabel: 'Ce que vous obtenez',
    effortLabel: 'Votre implication',
    timelineLabel: 'Délai de livraison',
    popularBadge: 'Le plus populaire',
    oneTimePrice: 'projet unique',
    perMonth: '/mois',
    guarantee: 'Garantie Satisfaction : un point de validation est prévu à chaque étape. Si le résultat ne correspond pas à vos attentes, nous ajustons sans frais supplémentaires.',

    // Phase 0
    phase0Eyebrow: 'PHASE 0',
    phase0Title: 'Diagnostic Automation (gratuit)',
    phase0Description: 'Un appel de 30 à 45 min suivi d\'un mini rapport (Loom ou document d\'une page) qui couvre le mapping de 2 à 3 processus répétitifs identifiés chez vous, une estimation du temps et de l\'argent perdu sur ces tâches manuelles, et une recommandation de priorité d\'automatisation.',
    phase0Cta: 'Réserver mon diagnostic gratuit',

    // Phase 1
    phase1Eyebrow: 'PHASE 1',
    phase1Title: 'Le Build',
    phase1Subtitle: 'Votre projet d\'automatisation, livré clé en main. Prix unique par projet.',

    buildTiers: [
      {
        name: 'Essentials',
        tagline: 'Votre première automatisation, livrée clé en main',
        description: 'Une automatisation n8n simple à moyenne (5 à 15 nœuds), connectant 2 à 3 de vos outils. Setup, test et session de passation inclus.',
        icon: Users,
        effort: '1 à 2 réunions de cadrage',
        timeline: '3 à 5 jours',
        features: [
          '1 workflow n8n (5 à 15 nœuds)',
          'Connexion de 2 à 3 outils (CRM, email, Slack...)',
          'Configuration et tests complets',
          'Session de passation de 30 min',
          'Documentation du workflow',
        ],
        outcome: 'Exemple : onboarding client automatisé, leads routés du formulaire vers le CRM avec notification Slack, factures générées automatiquement',
        cta: 'Démarrer avec Essentials',
        popular: false,
        price: 1500,
      },
      {
        name: 'Pro',
        tagline: 'Plusieurs workflows intelligents avec IA intégrée',
        description: '2 à 3 workflows n8n interconnectés, complexité moyenne à élevée (15 à 40 nœuds), avec intégration IA via Claude pour la classification, l\'extraction ou la rédaction automatique.',
        icon: Zap,
        effort: '30 min par semaine de suivi',
        timeline: '1 à 2 semaines',
        features: [
          '2 à 3 workflows n8n interconnectés (15 à 40 nœuds)',
          'Intégration IA via Claude (classification, extraction, rédaction)',
          'Connexion de 4 à 6 outils avec logique conditionnelle',
          'Gestion d\'erreurs et monitoring intégrés',
          'Documentation technique complète',
          '2 sessions de formation pour votre équipe',
        ],
        outcome: 'Exemple : traitement automatique de documents entrants avec extraction IA, support client semi automatisé avec réponses pré rédigées, reporting hebdomadaire multi sources',
        cta: 'Choisir Pro',
        popular: true,
        price: 3500,
      },
      {
        name: 'Scale',
        tagline: 'Système d\'automatisation complet pour votre entreprise',
        description: 'Workflows n8n complexes (40+ nœuds), agents IA custom via Claude Code, intégrations API sur mesure, webhooks bidirectionnels et interfaces custom si nécessaire.',
        icon: Rocket,
        effort: 'Nous gérons tout de bout en bout',
        timeline: '2 à 4 semaines',
        features: [
          'Workflows n8n complexes (40+ nœuds) et agents IA custom',
          'Intégrations API sur mesure et webhooks bidirectionnels',
          'Dashboards ou interfaces custom si nécessaire',
          'Documentation complète et détaillée',
          'Formation d\'équipe (2 à 3 sessions)',
          '2 semaines de support post lancement incluses',
        ],
        outcome: 'Exemple : moteur d\'automatisation end to end pour une opération business complète, agent IA qui traite des emails et escalade intelligemment, système de contenu automatisé avec validation humaine',
        cta: 'Demander un devis Scale',
        popular: false,
        price: 7000,
      },
    ] as BuildTier[],

    // Phase 2
    phase2Eyebrow: 'PHASE 2',
    phase2Title: 'Le Retainer',
    phase2Subtitle: 'Un accompagnement mensuel pour maintenir, optimiser et faire évoluer vos automatisations.',

    retainerTiers: [
      {
        name: 'Maintenance',
        description: 'Le filet de sécurité pour vos automatisations',
        icon: Shield,
        features: [
          'Monitoring continu de vos workflows',
          'Correction des bugs et connexions cassées',
          'Mises à jour mineures (ajout d\'un champ, modification d\'un trigger)',
          'Rapport mensuel de performance',
        ],
        cta: 'Choisir Maintenance',
        popular: false,
        price: 300,
      },
      {
        name: 'Évolution',
        description: 'Votre automatisation grandit avec vous chaque mois',
        icon: TrendingUp,
        features: [
          'Tout ce qui est dans Maintenance',
          '1 nouvelle automatisation simple par mois (ou amélioration significative)',
          'Optimisation continue des workflows IA (prompt tuning, edge cases)',
          '2h de consulting stratégique mensuel pour identifier les prochaines opportunités',
        ],
        cta: 'Choisir Évolution',
        popular: true,
        price: 800,
      },
      {
        name: 'Partner',
        description: 'Votre directeur automation externalisé',
        icon: Handshake,
        features: [
          'Automatisations illimitées (environ 15 à 20h de travail par mois)',
          'Accès prioritaire et réactivité garantie',
          'Veille techno proactive avec propositions de nouvelles automatisations',
          'Revue stratégique bimensuelle',
        ],
        cta: 'Devenir Partner',
        popular: false,
        price: 2000,
      },
    ] as RetainerTier[],
  },
  EN: {
    eyebrow: 'OUR OFFERS',
    title: 'Choose your automation plan',
    subtitle: 'From free diagnostic to monthly retainer, a complete path to automate your business.',
    valueLabel: 'What you get',
    effortLabel: 'Your involvement',
    timelineLabel: 'Delivery timeline',
    popularBadge: 'Most popular',
    oneTimePrice: 'one time project',
    perMonth: '/mo',
    guarantee: 'Satisfaction Guarantee: a validation checkpoint is scheduled at each stage. If the result doesn\'t meet your expectations, we adjust at no extra cost.',

    // Phase 0
    phase0Eyebrow: 'PHASE 0',
    phase0Title: 'Automation Diagnostic (free)',
    phase0Description: 'A 30 to 45 min call followed by a mini report (Loom or one page document) covering the mapping of 2 to 3 repetitive processes identified in your business, an estimate of time and money lost on these manual tasks, and a prioritized automation recommendation.',
    phase0Cta: 'Book my free diagnostic',

    // Phase 1
    phase1Eyebrow: 'PHASE 1',
    phase1Title: 'The Build',
    phase1Subtitle: 'Your automation project, delivered turnkey. One time price per project.',

    buildTiers: [
      {
        name: 'Essentials',
        tagline: 'Your first automation, delivered turnkey',
        description: 'A simple to medium n8n automation (5 to 15 nodes), connecting 2 to 3 of your tools. Setup, testing and handover session included.',
        icon: Users,
        effort: '1 to 2 scoping meetings',
        timeline: '3 to 5 days',
        features: [
          '1 n8n workflow (5 to 15 nodes)',
          'Connection of 2 to 3 tools (CRM, email, Slack...)',
          'Full configuration and testing',
          '30 min handover session',
          'Workflow documentation',
        ],
        outcome: 'Example: automated client onboarding, leads routed from form to CRM with Slack notification, invoices generated automatically',
        cta: 'Start with Essentials',
        popular: false,
        price: 1500,
      },
      {
        name: 'Pro',
        tagline: 'Multiple smart workflows with built in AI',
        description: '2 to 3 interconnected n8n workflows, medium to high complexity (15 to 40 nodes), with AI integration via Claude for classification, extraction or automatic drafting.',
        icon: Zap,
        effort: '30 min per week check in',
        timeline: '1 to 2 weeks',
        features: [
          '2 to 3 interconnected n8n workflows (15 to 40 nodes)',
          'AI integration via Claude (classification, extraction, drafting)',
          'Connection of 4 to 6 tools with conditional logic',
          'Built in error handling and monitoring',
          'Complete technical documentation',
          '2 training sessions for your team',
        ],
        outcome: 'Example: automatic processing of incoming documents with AI extraction, semi automated customer support with pre drafted replies, weekly multi source reporting',
        cta: 'Choose Pro',
        popular: true,
        price: 3500,
      },
      {
        name: 'Scale',
        tagline: 'Complete automation system for your business',
        description: 'Complex n8n workflows (40+ nodes), custom AI agents via Claude Code, tailored API integrations, bidirectional webhooks and custom interfaces if needed.',
        icon: Rocket,
        effort: 'We manage everything end to end',
        timeline: '2 to 4 weeks',
        features: [
          'Complex n8n workflows (40+ nodes) and custom AI agents',
          'Tailored API integrations and bidirectional webhooks',
          'Custom dashboards or interfaces if needed',
          'Complete and detailed documentation',
          'Team training (2 to 3 sessions)',
          '2 weeks of post launch support included',
        ],
        outcome: 'Example: end to end automation engine for a complete business operation, AI agent that processes emails and escalates intelligently, automated content system with human validation',
        cta: 'Request a Scale quote',
        popular: false,
        price: 7000,
      },
    ] as BuildTier[],

    // Phase 2
    phase2Eyebrow: 'PHASE 2',
    phase2Title: 'The Retainer',
    phase2Subtitle: 'Monthly support to maintain, optimize and evolve your automations.',

    retainerTiers: [
      {
        name: 'Maintenance',
        description: 'The safety net for your automations',
        icon: Shield,
        features: [
          'Continuous monitoring of your workflows',
          'Bug fixes and broken connection repairs',
          'Minor updates (adding a field, modifying a trigger)',
          'Monthly performance report',
        ],
        cta: 'Choose Maintenance',
        popular: false,
        price: 300,
      },
      {
        name: 'Evolution',
        description: 'Your automation grows with you every month',
        icon: TrendingUp,
        features: [
          'Everything in Maintenance',
          '1 new simple automation per month (or significant improvement)',
          'Continuous AI workflow optimization (prompt tuning, edge cases)',
          '2h of monthly strategic consulting to identify next opportunities',
        ],
        cta: 'Choose Evolution',
        popular: true,
        price: 800,
      },
      {
        name: 'Partner',
        description: 'Your outsourced automation director',
        icon: Handshake,
        features: [
          'Unlimited automations (approximately 15 to 20h of work per month)',
          'Priority access and guaranteed responsiveness',
          'Proactive tech watch with new automation proposals',
          'Bi weekly strategic review',
        ],
        cta: 'Become a Partner',
        popular: false,
        price: 2000,
      },
    ] as RetainerTier[],
  },
};

export default function Offers({ lang }: { lang: Lang }) {
  const t = content[lang];
  const [currency, setCurrency] = useState<Currency>('CAD');

  const formatPrice = (price: number) => {
    const converted = Math.ceil((price * currencyConfig[currency].rate) / 100) * 100;
    return `${currencyConfig[currency].symbol}${converted.toLocaleString('fr-FR')}`;
  };

  return (
    <section id="offres" className="py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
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

          {/* Currency selector */}
          <div className="flex justify-center mt-8">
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

        {/* ============================================ */}
        {/* PHASE 0 — Diagnostic Banner                  */}
        {/* ============================================ */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-spark/5 via-spark/10 to-spark/5 border-2 border-spark/20 p-8 md:p-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-spark/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex-1">
                  <span className="inline-block text-spark text-xs font-semibold tracking-[0.15em] uppercase mb-3 px-3 py-1 rounded bg-white border border-spark/15">
                    {t.phase0Eyebrow}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-3">
                    {t.phase0Title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed max-w-2xl">
                    {t.phase0Description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <a
                    href="#booking"
                    className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-spark hover:bg-spark-hover text-white font-semibold text-sm transition-colors group shadow-lg shadow-spark/20"
                  >
                    {t.phase0Cta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ============================================ */}
        {/* PHASE 1 — Le Build                           */}
        {/* ============================================ */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-block text-spark text-xs font-semibold tracking-[0.15em] uppercase mb-3 px-3 py-1 rounded bg-spark-light border border-spark/15">
            {t.phase1Eyebrow}
          </span>
          <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-2">
            {t.phase1Title}
          </h3>
          <p className="text-text-muted text-base max-w-xl mx-auto">{t.phase1Subtitle}</p>
        </motion.div>

        {/* Build tier cards */}
        <div className="grid lg:grid-cols-3 gap-5 mb-10">
          {t.buildTiers.map((tier, idx) => {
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
                    ? 'border-spark bg-white shadow-lg shadow-spark/8 scale-[1.02] lg:scale-105 z-10'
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
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-text">
                      {formatPrice(tier.price)}
                    </span>
                  </div>
                  <p className="text-text-muted text-xs font-medium mt-1">{t.oneTimePrice}</p>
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

        {/* ============================================ */}
        {/* PHASE 2 — Le Retainer                        */}
        {/* ============================================ */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 mt-20"
        >
          <span className="inline-block text-spark text-xs font-semibold tracking-[0.15em] uppercase mb-3 px-3 py-1 rounded bg-spark-light border border-spark/15">
            {t.phase2Eyebrow}
          </span>
          <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-2">
            {t.phase2Title}
          </h3>
          <p className="text-text-muted text-base max-w-xl mx-auto">{t.phase2Subtitle}</p>
        </motion.div>

        {/* Retainer tier cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {t.retainerTiers.map((tier, idx) => {
            const Icon = tier.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className={`rounded-2xl border p-6 flex flex-col relative ${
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
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${tier.popular ? 'bg-spark text-white' : 'bg-spark-light text-spark'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="font-bold text-lg">{tier.name}</h4>
                </div>

                {/* Price */}
                <div className="mb-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-text">
                      {formatPrice(tier.price)}
                    </span>
                    <span className="text-text-muted text-sm font-medium">
                      {t.perMonth}
                    </span>
                  </div>
                </div>

                <p className="text-text-muted text-sm leading-relaxed mb-5">{tier.description}</p>

                {/* Features */}
                <div className="mb-6 flex-grow">
                  <ul className="space-y-2">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-spark flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-text">{feature}</span>
                      </li>
                    ))}
                  </ul>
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
          className="text-center max-w-2xl mx-auto mt-12"
        >
          <p className="text-text-muted text-sm leading-relaxed">
            {t.guarantee}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
