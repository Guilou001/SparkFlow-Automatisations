import { useState } from 'react';
import { X, ArrowRight, CheckCircle2, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Lang } from '../App';

const tools = [
  { name: 'n8n', logo: '/logo-n8n.png', desc: { FR: 'Orchestration de workflows', EN: 'Workflow orchestration' } },
  { name: 'Make', logo: '/logo-make.png', desc: { FR: 'Automatisation no-code', EN: 'No-code automation' } },
  { name: 'Claude AI', logo: '/logo-claude.webp', desc: { FR: 'Intelligence artificielle', EN: 'Artificial intelligence' } },
  { name: 'Zapier', logo: '/logo-zapier.png', desc: { FR: 'Intégrations 500+ outils', EN: '500+ tool integrations' } },
];

type Category = 'all' | 'marketing' | 'sales' | 'hr' | 'finance' | 'legal' | 'operations';

interface CaseStudy {
  title: string;
  tagline: string;
  challenge: string;
  tools: string[];
  result: string;
  resultSub: string;
  roadmap: { step: string; detail: string }[];
  timeline: string;
  category: Category;
}

const toolLogos: Record<string, string> = {
  'n8n': '/logo-n8n.png',
  'Make': '/logo-make.png',
  'Claude AI': '/logo-claude.webp',
  'Zapier': '/logo-zapier.png',
  'HubSpot': '/logo-hubspot.png',
  'Google Workspace': '/logo-google-workspace.png',
  'Slack': '/logo-slack.png',
  'Mindee OCR': '/logo-mindee.png',
  'QuickBooks': '/logo-quickbooks.png',
  'Google Drive': '/logo-google-drive.png',
  'Calendly': '/logo-calendly.png',
  'Airtable': '/logo-airtable.png',
  'Buffer': '/logo-buffer.png',
  'Notion': '/logo-notion.png',
  'Pipedrive': '/logo-pipedrive.png',
  'Mailchimp': '/logo-mailchimp.png',
  'Shopify API': '/logo-shopify.png',
  'Amazon API': '/logo-amazon.png',
};

const categoryColors: Record<Category, string> = {
  all: '#3B82F6',
  marketing: '#F97316',
  sales: '#10B981',
  hr: '#8B5CF6',
  finance: '#EAB308',
  legal: '#6366F1',
  operations: '#64748B',
};

const categoryEmojis: Record<Category, string> = {
  all: '✨',
  marketing: '📊',
  sales: '💼',
  hr: '👥',
  finance: '💰',
  legal: '📚',
  operations: '⚙️',
};

const categories = {
  FR: [
    { id: 'all' as Category, label: 'Tous' },
    { id: 'sales' as Category, label: 'Ventes' },
    { id: 'marketing' as Category, label: 'Marketing' },
    { id: 'hr' as Category, label: 'RH' },
    { id: 'finance' as Category, label: 'Finance' },
    { id: 'legal' as Category, label: 'Juridique' },
    { id: 'operations' as Category, label: 'Opérations' },
  ],
  EN: [
    { id: 'all' as Category, label: 'All' },
    { id: 'sales' as Category, label: 'Sales' },
    { id: 'marketing' as Category, label: 'Marketing' },
    { id: 'hr' as Category, label: 'HR' },
    { id: 'finance' as Category, label: 'Finance' },
    { id: 'legal' as Category, label: 'Legal' },
    { id: 'operations' as Category, label: 'Operations' },
  ],
};

const projects: Record<Lang, CaseStudy[]> = {
  FR: [
    // OPERATIONS
    {
      category: 'operations',
      title: 'Automatisation onboarding client pour agence marketing',
      tagline: 'De 4h à 15 min par nouveau client',
      challenge: 'Une agence marketing perdait 4 heures par nouveau client à créer manuellement les comptes, envoyer les emails de bienvenue et configurer les accès aux outils.',
      tools: ['n8n', 'HubSpot', 'Google Workspace', 'Slack'],
      result: '-93% de temps d\'onboarding',
      resultSub: '4h → 15 min par client',
      roadmap: [
        { step: 'Audit des processus d\'onboarding', detail: 'Analyse complète du parcours d\'intégration client et identification des tâches manuelles.' },
        { step: 'Conception du workflow automatisé', detail: 'Design du workflow n8n avec les déclencheurs, conditions et actions pour chaque étape.' },
        { step: 'Intégration CRM + email + Slack', detail: 'Connexion de HubSpot, Google Workspace et Slack pour automatiser la création de comptes et notifications.' },
        { step: 'Tests et déploiement en production', detail: 'Tests avec des clients pilotes, ajustements et mise en production du workflow complet.' },
      ],
      timeline: '2 semaines de setup, résultats immédiats',
    },

    // FINANCE
    {
      category: 'finance',
      title: 'Traitement automatisé des factures pour cabinet comptable',
      tagline: 'Extraction et saisie automatiques des factures',
      challenge: 'Un cabinet comptable traitait manuellement 200+ factures par mois, avec un taux d\'erreur de 8% et un coût de 6€ par facture.',
      tools: ['n8n', 'Mindee OCR', 'QuickBooks', 'Google Drive'],
      result: '-70% du coût par facture',
      resultSub: '6€ → 1,80€ par facture, 0,2% d\'erreurs',
      roadmap: [
        { step: 'Analyse du flux de facturation existant', detail: 'Cartographie du processus de réception, saisie et validation des factures.' },
        { step: 'Configuration OCR et extraction IA', detail: 'Mise en place de Mindee OCR pour extraire automatiquement les données des factures.' },
        { step: 'Intégration avec le logiciel comptable', detail: 'Connexion automatique avec QuickBooks pour la saisie et le rapprochement.' },
        { step: 'Validation et déploiement progressif', detail: 'Tests de précision, ajustement des règles de validation et déploiement par lots.' },
      ],
      timeline: '3 semaines de setup, ROI dès le mois 1',
    },

    // HR
    {
      category: 'hr',
      title: 'Système de recrutement automatisé pour startup',
      tagline: 'Screening et planification des entretiens automatisés',
      challenge: 'Une startup en forte croissance recevait 500+ candidatures par mois et perdait 30h/semaine en tri manuel et coordination d\'entretiens.',
      tools: ['n8n', 'Claude AI', 'Calendly', 'Airtable'],
      result: '-80% du temps de screening',
      resultSub: '30h → 6h/semaine, délai d\'embauche ÷2',
      roadmap: [
        { step: 'Cartographie du processus de recrutement', detail: 'Analyse du flux de candidatures, des critères de sélection et des goulots d\'étranglement.' },
        { step: 'Mise en place du screening IA', detail: 'Configuration de Claude AI pour analyser et scorer les candidatures selon les critères définis.' },
        { step: 'Automatisation de la planification', detail: 'Intégration de Calendly pour la prise de RDV automatique avec les candidats qualifiés.' },
        { step: 'Formation de l\'équipe RH', detail: 'Formation sur le nouveau workflow, les dashboards Airtable et les ajustements des critères.' },
      ],
      timeline: '3 semaines de setup, résultats semaine 4',
    },

    // MARKETING
    {
      category: 'marketing',
      title: 'Pipeline de contenu automatisé pour coach',
      tagline: 'Du brief à la publication en pilote automatique',
      challenge: 'Un coach business passait 15h/semaine à créer du contenu pour ses réseaux sociaux, sa newsletter et son blog.',
      tools: ['Make', 'Claude AI', 'Buffer', 'Notion'],
      result: '-75% du temps de création',
      resultSub: '15h → 3h/semaine, fréquence de publication x3',
      roadmap: [
        { step: 'Analyse de la stratégie de contenu', detail: 'Audit des canaux, formats et fréquences actuels, identification des contenus performants.' },
        { step: 'Mise en place du pipeline IA', detail: 'Configuration de Claude AI pour générer des brouillons à partir de briefs structurés dans Notion.' },
        { step: 'Automatisation de la distribution multicanale', detail: 'Workflows Make pour publier automatiquement sur les réseaux sociaux via Buffer.' },
        { step: 'Optimisation et A/B testing', detail: 'Analyse des performances, ajustement des prompts et test de différents formats.' },
      ],
      timeline: '2 semaines de setup, résultats immédiats',
    },

    // SALES
    {
      category: 'sales',
      title: 'CRM et scoring de leads automatisé pour SaaS B2B',
      tagline: 'Qualification et priorisation automatiques des leads',
      challenge: 'Une SaaS B2B recevait 300+ leads par mois mais l\'équipe commerciale perdait du temps sur des leads non qualifiés, avec un taux de conversion de seulement 2%.',
      tools: ['n8n', 'HubSpot', 'Claude AI', 'Slack'],
      result: '+180% de taux de conversion',
      resultSub: '2% → 5,6%, qualification en 2 min (vs 15 min)',
      roadmap: [
        { step: 'Analyse des critères de qualification', detail: 'Identification des signaux d\'achat et critères de scoring basés sur les meilleurs clients existants.' },
        { step: 'Configuration du scoring IA', detail: 'Mise en place de Claude AI pour analyser et scorer chaque lead automatiquement.' },
        { step: 'Automatisation des notifications et follow-ups', detail: 'Alertes Slack en temps réel et séquences de suivi automatiques via HubSpot.' },
        { step: 'Tests et optimisation continue', detail: 'A/B testing des critères de scoring et ajustement selon les taux de conversion réels.' },
      ],
      timeline: '3 semaines de setup, résultats mois 1',
    },

    // OPERATIONS
    {
      category: 'operations',
      title: 'Synchronisation multi-plateformes pour e-commerce',
      tagline: 'Stock, prix et commandes synchronisés en temps réel',
      challenge: 'Un e-commerce multi-canal (Shopify + Amazon + site propre) avait des problèmes de stock constant avec 15% de survente et 3h/jour de mise à jour manuelle.',
      tools: ['n8n', 'Shopify API', 'Amazon API', 'Airtable'],
      result: '0% de survente',
      resultSub: '15% → 0% d\'erreurs stock, 3h/jour économisées',
      roadmap: [
        { step: 'Audit des flux de données existants', detail: 'Cartographie des sources de données, des formats et des fréquences de mise à jour.' },
        { step: 'Conception de l\'architecture de sync', detail: 'Design d\'une architecture centralisée avec Airtable comme source de vérité.' },
        { step: 'Développement des connecteurs API', detail: 'Création des workflows n8n pour synchroniser Shopify, Amazon et le site propre.' },
        { step: 'Monitoring et alertes automatiques', detail: 'Mise en place d\'un dashboard de monitoring avec alertes en cas de désynchronisation.' },
      ],
      timeline: '4 semaines de setup, résultats immédiats',
    },

    // SALES
    {
      category: 'sales',
      title: 'Relance et nurturing automatisé pour cabinet de conseil',
      tagline: 'Séquences de relance intelligentes et personnalisées',
      challenge: 'Un cabinet de conseil perdait 40% de ses prospects par manque de suivi. Les relances manuelles étaient incohérentes et consommaient 10h/semaine.',
      tools: ['Make', 'Pipedrive', 'Claude AI', 'Mailchimp'],
      result: '+65% de taux de conversion prospect→client',
      resultSub: 'Relance 100% automatique, 10h/semaine économisées',
      roadmap: [
        { step: 'Analyse du pipeline de vente', detail: 'Cartographie du funnel, identification des points de perte et des délais de relance optimaux.' },
        { step: 'Conception des séquences de nurturing', detail: 'Création de séquences email personnalisées par segment et étape du funnel.' },
        { step: 'Personnalisation IA des messages', detail: 'Configuration de Claude AI pour adapter le ton et le contenu à chaque prospect.' },
        { step: 'Déploiement et optimisation A/B', detail: 'Lancement progressif des séquences avec tests A/B et ajustement continu.' },
      ],
      timeline: '2 semaines de setup, résultats mois 1',
    },
  ],

  EN: [
    // OPERATIONS
    {
      category: 'operations',
      title: 'Client onboarding automation for marketing agency',
      tagline: 'From 4h to 15 min per new client',
      challenge: 'A marketing agency was spending 4 hours per new client manually creating accounts, sending welcome emails, and configuring tool access.',
      tools: ['n8n', 'HubSpot', 'Google Workspace', 'Slack'],
      result: '-93% onboarding time',
      resultSub: '4h → 15 min per client',
      roadmap: [
        { step: 'Onboarding process audit', detail: 'Complete analysis of client integration journey and identification of manual tasks.' },
        { step: 'Automated workflow design', detail: 'n8n workflow design with triggers, conditions, and actions for each step.' },
        { step: 'CRM + email + Slack integration', detail: 'Connection of HubSpot, Google Workspace, and Slack to automate account creation and notifications.' },
        { step: 'Testing and production deployment', detail: 'Testing with pilot clients, adjustments, and full workflow production deployment.' },
      ],
      timeline: '2 weeks setup, immediate results',
    },

    // FINANCE
    {
      category: 'finance',
      title: 'Automated invoice processing for accounting firm',
      tagline: 'Automatic invoice extraction and data entry',
      challenge: 'An accounting firm was manually processing 200+ invoices per month, with an 8% error rate and a cost of €6 per invoice.',
      tools: ['n8n', 'Mindee OCR', 'QuickBooks', 'Google Drive'],
      result: '-70% cost per invoice',
      resultSub: '€6 → €1.80 per invoice, 0.2% errors',
      roadmap: [
        { step: 'Existing invoicing flow analysis', detail: 'Mapping the reception, data entry, and validation process for invoices.' },
        { step: 'OCR and AI extraction setup', detail: 'Setting up Mindee OCR to automatically extract data from invoices.' },
        { step: 'Accounting software integration', detail: 'Automatic connection with QuickBooks for data entry and reconciliation.' },
        { step: 'Validation and progressive deployment', detail: 'Accuracy testing, validation rule adjustments, and batch deployment.' },
      ],
      timeline: '3 weeks setup, ROI from month 1',
    },

    // HR
    {
      category: 'hr',
      title: 'Automated recruitment system for startup',
      tagline: 'Automated screening and interview scheduling',
      challenge: 'A fast-growing startup received 500+ applications per month and was losing 30h/week on manual screening and interview coordination.',
      tools: ['n8n', 'Claude AI', 'Calendly', 'Airtable'],
      result: '-80% screening time',
      resultSub: '30h → 6h/week, hiring time ÷2',
      roadmap: [
        { step: 'Recruitment process mapping', detail: 'Analysis of application flow, selection criteria, and bottlenecks.' },
        { step: 'AI screening setup', detail: 'Configuring Claude AI to analyze and score applications based on defined criteria.' },
        { step: 'Scheduling automation', detail: 'Calendly integration for automatic appointment booking with qualified candidates.' },
        { step: 'HR team training', detail: 'Training on new workflow, Airtable dashboards, and criteria adjustments.' },
      ],
      timeline: '3 weeks setup, results week 4',
    },

    // MARKETING
    {
      category: 'marketing',
      title: 'Automated content pipeline for coach',
      tagline: 'From brief to publication on autopilot',
      challenge: 'A business coach was spending 15h/week creating content for social media, newsletter, and blog.',
      tools: ['Make', 'Claude AI', 'Buffer', 'Notion'],
      result: '-75% content creation time',
      resultSub: '15h → 3h/week, publishing frequency x3',
      roadmap: [
        { step: 'Content strategy analysis', detail: 'Audit of current channels, formats, and frequencies, identification of top-performing content.' },
        { step: 'AI pipeline setup', detail: 'Configuring Claude AI to generate drafts from structured briefs in Notion.' },
        { step: 'Multichannel distribution automation', detail: 'Make workflows to automatically publish on social media via Buffer.' },
        { step: 'Optimization and A/B testing', detail: 'Performance analysis, prompt adjustments, and testing of different formats.' },
      ],
      timeline: '2 weeks setup, immediate results',
    },

    // SALES
    {
      category: 'sales',
      title: 'Automated CRM and lead scoring for B2B SaaS',
      tagline: 'Automatic lead qualification and prioritization',
      challenge: 'A B2B SaaS received 300+ leads per month but the sales team was wasting time on unqualified leads, with a conversion rate of only 2%.',
      tools: ['n8n', 'HubSpot', 'Claude AI', 'Slack'],
      result: '+180% conversion rate',
      resultSub: '2% → 5.6%, qualification in 2 min (vs 15 min)',
      roadmap: [
        { step: 'Qualification criteria analysis', detail: 'Identifying buying signals and scoring criteria based on best existing customers.' },
        { step: 'AI scoring configuration', detail: 'Setting up Claude AI to automatically analyze and score each lead.' },
        { step: 'Notification and follow-up automation', detail: 'Real-time Slack alerts and automatic follow-up sequences via HubSpot.' },
        { step: 'Testing and continuous optimization', detail: 'A/B testing scoring criteria and adjusting based on actual conversion rates.' },
      ],
      timeline: '3 weeks setup, results month 1',
    },

    // OPERATIONS
    {
      category: 'operations',
      title: 'Multi-platform synchronization for e-commerce',
      tagline: 'Stock, prices, and orders synchronized in real-time',
      challenge: 'A multi-channel e-commerce (Shopify + Amazon + own site) had constant stock issues with 15% overselling and 3h/day of manual updates.',
      tools: ['n8n', 'Shopify API', 'Amazon API', 'Airtable'],
      result: '0% overselling',
      resultSub: '15% → 0% stock errors, 3h/day saved',
      roadmap: [
        { step: 'Existing data flow audit', detail: 'Mapping data sources, formats, and update frequencies.' },
        { step: 'Sync architecture design', detail: 'Designing a centralized architecture with Airtable as source of truth.' },
        { step: 'API connector development', detail: 'Creating n8n workflows to synchronize Shopify, Amazon, and the own site.' },
        { step: 'Monitoring and automatic alerts', detail: 'Setting up a monitoring dashboard with alerts on desynchronization.' },
      ],
      timeline: '4 weeks setup, immediate results',
    },

    // SALES
    {
      category: 'sales',
      title: 'Automated follow-up and nurturing for consulting firm',
      tagline: 'Smart and personalized follow-up sequences',
      challenge: 'A consulting firm was losing 40% of its prospects due to lack of follow-up. Manual follow-ups were inconsistent and consumed 10h/week.',
      tools: ['Make', 'Pipedrive', 'Claude AI', 'Mailchimp'],
      result: '+65% prospect→client conversion rate',
      resultSub: '100% automated follow-up, 10h/week saved',
      roadmap: [
        { step: 'Sales pipeline analysis', detail: 'Funnel mapping, identification of drop-off points and optimal follow-up timing.' },
        { step: 'Nurturing sequence design', detail: 'Creating personalized email sequences by segment and funnel stage.' },
        { step: 'AI message personalization', detail: 'Configuring Claude AI to adapt tone and content to each prospect.' },
        { step: 'Deployment and A/B optimization', detail: 'Progressive sequence launch with A/B testing and continuous adjustment.' },
      ],
      timeline: '2 weeks setup, results month 1',
    },
  ],
};

export default function TechStack({ lang }: { lang: Lang }) {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [openCase, setOpenCase] = useState<number | null>(null);

  const filteredProjects = selectedCategory === 'all'
    ? projects[lang]
    : projects[lang].filter(p => p.category === selectedCategory);

  const content = {
    title: {
      FR: 'Un problème à automatiser ?',
      EN: 'A problem to automate?'
    },
    subtitle: {
      FR: 'Chez Sparkflow, nous auditons vos processus et réalisons des automatisations sur mesure à la demande. Découvrez comment nous aidons chaque département à gagner du temps et à éliminer les tâches répétitives.',
      EN: 'At Sparkflow, we audit your processes and create custom automations on demand. Discover how we help every department save time and eliminate repetitive tasks.'
    },
    caseStudiesLabel: { FR: 'ÉTUDES DE CAS', EN: 'CASE STUDIES' },
    filterLabel: { FR: 'Filtrer par catégorie', EN: 'Filter by category' },
    readMore: { FR: 'Voir l\'étude de cas', EN: 'View case study' },
    close: { FR: 'Fermer', EN: 'Close' },
    challengeLabel: { FR: 'Le défi', EN: 'The challenge' },
    roadmapLabel: { FR: 'ROADMAP DE MISE EN ŒUVRE', EN: 'IMPLEMENTATION ROADMAP' },
    resultsLabel: { FR: 'RÉSULTATS OBTENUS', EN: 'RESULTS ACHIEVED' },
    timelineLabel: { FR: 'Délai', EN: 'Timeline' },
    toolsLabel: { FR: 'Outils utilisés', EN: 'Tools used' },
    ctaCase: { FR: 'Discuter d\'un projet similaire', EN: 'Discuss a similar project' },
    countLabel: { FR: 'cas', EN: 'cases' },
  };

  return (
    <section id="portfolio" className="py-24 lg:py-32 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <span className="inline-block text-spark text-xs font-semibold tracking-[0.15em] uppercase mb-4 px-3 py-1 rounded bg-spark-light border border-spark/15">
            {lang === 'FR' ? 'AUTOMATISATIONS' : 'AUTOMATIONS'}
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            {content.title[lang]}
          </h2>
          <p className="text-text-muted text-lg leading-relaxed">{content.subtitle[lang]}</p>
        </motion.div>

        {/* Tool logos */}
        <div className="flex flex-wrap gap-4 mb-12">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white border border-border hover:border-spark/20 transition-colors"
            >
              <img src={tool.logo} alt={tool.name} className="w-7 h-7 object-contain" loading="lazy" width={28} height={28} />
              <div>
                <span className="font-semibold text-sm text-text">{tool.name}</span>
                <span className="text-text-muted text-xs ml-2">{tool.desc[lang]}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Category filters */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-4 h-4 text-text-muted" />
            <span className="text-sm font-medium text-text-muted uppercase tracking-wider">
              {content.filterLabel[lang]}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories[lang].map((cat) => {
              const count = cat.id === 'all' ? projects[lang].length : projects[lang].filter(p => p.category === cat.id).length;
              const isSelected = selectedCategory === cat.id;
              const color = categoryColors[cat.id];
              const emoji = categoryEmojis[cat.id];

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                    isSelected
                      ? 'text-white shadow-lg'
                      : 'bg-white text-text-muted border border-border hover:shadow-md'
                  }`}
                  style={isSelected ? { backgroundColor: color } : {}}
                >
                  <span className="mr-1.5">{emoji}</span>
                  {cat.label}
                  <span className={`ml-1.5 text-xs ${isSelected ? 'opacity-90' : 'opacity-75'}`}>({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Case studies label */}
        <p className="text-text-muted text-xs uppercase tracking-[0.15em] font-semibold mb-6">
          {content.caseStudiesLabel[lang]} • {filteredProjects.length} {content.countLabel[lang]}
        </p>

        {/* Case study cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filteredProjects.map((project, idx) => (
              <motion.button
                key={`${project.title}-${idx}`}
                onClick={() => setOpenCase(idx)}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-2xl border border-border overflow-hidden hover:border-spark/25 hover:shadow-lg transition-all group flex flex-col text-left w-full"
              >
                <div className="p-6 flex-grow flex flex-col">
                  {/* Tool logos */}
                  <div className="flex items-center gap-2 mb-4">
                    {project.tools.map((toolName) => (
                      <img
                        key={toolName}
                        src={toolLogos[toolName]}
                        alt={toolName}
                        className="w-6 h-6 object-contain"
                        title={toolName}
                        loading="lazy"
                        width={24}
                        height={24}
                      />
                    ))}
                  </div>

                  <h3 className="text-base font-bold mb-2 group-hover:text-spark transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed mb-5 flex-grow">
                    {project.tagline}
                  </p>

                  {/* Result preview */}
                  <div
                    className="rounded-lg p-3.5 border mb-4"
                    style={{
                      backgroundColor: `${categoryColors[project.category]}10`,
                      borderColor: `${categoryColors[project.category]}30`
                    }}
                  >
                    <div className="font-bold text-sm" style={{ color: categoryColors[project.category] }}>
                      {project.result}
                    </div>
                    <div className="text-text-muted text-xs mt-0.5">{project.resultSub}</div>
                  </div>

                  <div className="flex items-center gap-1.5 text-text font-semibold text-sm group-hover:gap-2.5 transition-all">
                    {content.readMore[lang]}
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Case study detail modal */}
      <AnimatePresence>
        {openCase !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center p-4 pt-20 overflow-y-auto"
            onClick={() => setOpenCase(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-2xl max-w-3xl w-full p-8 md:p-10 relative my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setOpenCase(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface hover:bg-border flex items-center justify-center transition-all hover:scale-110 group z-10"
                aria-label={content.close[lang]}
              >
                <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              </button>

              {(() => {
                const project = filteredProjects[openCase];
                if (!project) return null;

                return (
                  <>
                    {/* Tool logos */}
                    <div className="flex items-center gap-2 mb-4">
                      {project.tools.map((toolName) => (
                        <div key={toolName} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface border border-border">
                          <img src={toolLogos[toolName]} alt={toolName} className="w-5 h-5 object-contain" loading="lazy" width={20} height={20} />
                          <span className="text-xs font-medium text-text-muted">{toolName}</span>
                        </div>
                      ))}
                    </div>

                    <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-2 pr-8">{project.title}</h2>
                    <p className="text-text-muted text-base mb-6">{project.tagline}</p>

                    {/* Challenge */}
                    <div className="bg-surface rounded-xl p-5 mb-6 border border-border">
                      <h3 className="font-bold text-sm uppercase tracking-wider text-text-muted mb-2">
                        {content.challengeLabel[lang]}
                      </h3>
                      <p className="text-text text-sm leading-relaxed">{project.challenge}</p>
                    </div>

                    {/* Roadmap */}
                    <h3 className="font-bold text-xs uppercase tracking-[0.15em] text-text-muted mb-5">
                      {content.roadmapLabel[lang]}
                    </h3>
                    <div className="space-y-4 mb-8">
                      {project.roadmap.map((item, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-spark text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {i + 1}
                            </div>
                            {i < project.roadmap.length - 1 && (
                              <div className="w-px flex-grow bg-border mt-2" />
                            )}
                          </div>
                          <div className="pb-4">
                            <h4 className="font-bold text-sm mb-1">{item.step}</h4>
                            <p className="text-text-muted text-sm leading-relaxed">{item.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Results */}
                    <div className="bg-spark-light rounded-xl p-5 border border-spark/15 mb-6">
                      <h3 className="font-bold text-xs uppercase tracking-[0.15em] text-spark mb-3">
                        {content.resultsLabel[lang]}
                      </h3>
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle2 className="w-5 h-5 text-spark flex-shrink-0" />
                        <span className="font-bold text-lg text-text">{project.result}</span>
                      </div>
                      <p className="text-text-muted text-sm ml-7">{project.resultSub}</p>
                      <div className="mt-3 ml-7 text-text-muted text-sm">
                        <span className="font-semibold">{content.timelineLabel[lang]} :</span> {project.timeline}
                      </div>
                    </div>

                    {/* CTA */}
                    <a
                      href="#booking"
                      onClick={() => setOpenCase(null)}
                      className="inline-flex items-center gap-2 bg-spark hover:bg-spark-hover text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors group"
                    >
                      {content.ctaCase[lang]}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
