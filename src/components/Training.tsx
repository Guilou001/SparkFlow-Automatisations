import { GraduationCap, Bot, Users, ArrowRight, Code, Zap, Target, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import type { Lang } from '../App';

const content = {
  FR: {
    eyebrow: 'FORMATIONS',
    title: 'Rendez vos équipes autonomes sur l\'IA et l\'automatisation',
    subtitle:
      'Formations pratiques et intensives pour maîtriser les outils d\'IA, d\'automatisation et de génération de leads. Du débutant à l\'expert.',

    categories: [
      {
        id: 'ai',
        name: 'IA & Automatisation',
        icon: Bot,
        description: 'Maîtrisez Claude, ChatGPT et les outils d\'automatisation no-code',
      },
      {
        id: 'sales',
        name: 'Génération de leads',
        icon: Target,
        description: 'Outbound B2B, cold email, LinkedIn et stratégies multicanales',
      },
      {
        id: 'tools',
        name: 'Outils & Stack',
        icon: Code,
        description: 'n8n, Lemlist, Apollo.io et intégrations avancées',
      },
    ],

    modules: {
      ai: [
        {
          title: 'Claude Code : Le développeur IA dans votre terminal',
          description: 'Apprenez à utiliser Claude Code pour automatiser vos tâches de développement, générer du code de qualité et créer des workflows intelligents.',
          duration: '1 journée (7h)',
          level: 'Intermédiaire',
          topics: [
            'Introduction à Claude Code et installation',
            'Commandes et workflows essentiels',
            'Génération de code automatisée et refactoring',
            'Création de scripts d\'automatisation',
            'Intégration avec Git et CI/CD',
            'Bonnes pratiques et patterns avancés',
          ],
          outcomes: [
            'Automatiser 50% de vos tâches de dev répétitives',
            'Générer du code production-ready avec l\'IA',
            'Créer vos propres workflows Claude Code',
          ],
        },
        {
          title: 'Claude AI & ChatGPT pour la prospection B2B',
          description: 'Utilisez l\'IA pour rédiger des messages ultra-personnalisés, qualifier des prospects et automatiser votre recherche de leads.',
          duration: '0.5 journée (3.5h)',
          level: 'Débutant',
          topics: [
            'Prompt engineering pour la vente B2B',
            'Génération de cold emails personnalisés',
            'Enrichissement de données avec l\'IA',
            'Qualification automatique de prospects',
            'Création de séquences multicanales',
          ],
          outcomes: [
            'Rédiger des cold emails 10x plus vite',
            'Personnaliser à grande échelle',
            'Qualifier des milliers de leads en minutes',
          ],
        },
        {
          title: 'n8n : Automatisation no-code avancée',
          description: 'Créez des automatisations complexes sans coder. Connectez tous vos outils et automatisez vos processus métier.',
          duration: '2 journées (14h)',
          level: 'Intermédiaire',
          topics: [
            'Fondamentaux de n8n et architecture',
            'Connexions API et webhooks',
            'Workflows complexes avec conditions et boucles',
            'Gestion des erreurs et monitoring',
            'Intégrations CRM, email et outils marketing',
            'Automatisations multi-étapes avancées',
          ],
          outcomes: [
            'Créer vos propres automatisations n8n',
            'Connecter tous vos outils entre eux',
            'Economiser 10-20h/semaine sur les tâches répétitives',
          ],
        },
      ],
      sales: [
        {
          title: 'Cold Email mastery : De 0 à 30 RDV/mois',
          description: 'La formation complète pour lancer et scaler votre machine à générer des rendez-vous qualifiés par email.',
          duration: '2 journées (14h)',
          level: 'Tous niveaux',
          topics: [
            'Infrastructure technique (domaines, SPF, DKIM, warm-up)',
            'Définition d\'ICP et recherche de prospects',
            'Copywriting de cold emails qui convertissent',
            'Séquences multicanales (email + LinkedIn)',
            'Délivrabilité et éviter les spams',
            'A/B testing et optimisation continue',
            'Scaling de 100 à 10,000 prospects/mois',
          ],
          outcomes: [
            'Générer 20-30 RDV qualifiés par mois',
            'Atteindre 5-10% de taux de réponse',
            'Construire un système scalable et prévisible',
          ],
        },
        {
          title: 'LinkedIn Outbound : Prospection automatisée',
          description: 'Transformez LinkedIn en machine à générer des leads qualifiés avec des stratégies avancées et des outils d\'automatisation.',
          duration: '1 journée (7h)',
          level: 'Intermédiaire',
          topics: [
            'Optimisation de profil pour la prospection',
            'Stratégies de connexion et d\'engagement',
            'Messages InMail qui génèrent des réponses',
            'Automatisation avec outils (Lemlist, Waalaxy)',
            'Synchronisation email + LinkedIn',
            'Mesure et optimisation des performances',
          ],
          outcomes: [
            'Générer 50+ connexions qualifiées/semaine',
            'Automatiser 80% de votre outreach LinkedIn',
            'Combiner email + LinkedIn pour 2x de résultats',
          ],
        },
      ],
      tools: [
        {
          title: 'Lemlist & Apollo.io : Stack complet de prospection',
          description: 'Maîtrisez les deux outils essentiels pour trouver, enrichir et contacter vos prospects à grande échelle.',
          duration: '1 journée (7h)',
          level: 'Débutant à Intermédiaire',
          topics: [
            'Apollo.io : recherche et enrichissement de leads',
            'Lemlist : séquences multicanales automatisées',
            'Intégration Apollo → Lemlist',
            'Personnalisation à grande échelle (variables dynamiques)',
            'Tracking et analytics avancés',
            'Optimisation des taux d\'ouverture et de réponse',
          ],
          outcomes: [
            'Trouver 1000+ prospects qualifiés en 1 heure',
            'Lancer des campagnes email+LinkedIn en 30 min',
            'Atteindre 40-60% de taux d\'ouverture',
          ],
        },
        {
          title: 'Stack d\'automatisation complet : De l\'idée à la prod',
          description: 'Concevez et déployez un système d\'automatisation complet qui connecte tous vos outils et processus.',
          duration: '3 journées (21h)',
          level: 'Avancé',
          topics: [
            'Architecture de systèmes d\'automatisation',
            'Intégrations CRM (HubSpot, Pipedrive, Salesforce)',
            'Webhooks, APIs et authentification',
            'Data warehousing et synchronisation',
            'Error handling et monitoring',
            'Sécurité et conformité (RGPD)',
            'Scaling et performance',
          ],
          outcomes: [
            'Concevoir des architectures d\'automatisation complexes',
            'Intégrer n\'importe quels outils entre eux',
            'Devenir autonome sur votre stack technique',
          ],
        },
      ],
    },

    formats: {
      title: 'Formats de formation',
      options: [
        {
          name: 'Présentiel',
          description: 'Dans vos locaux ou dans un espace dédié',
          icon: Users,
        },
        {
          name: 'À distance',
          description: 'Sessions live interactives en visio',
          icon: Zap,
        },
        {
          name: 'Hybride',
          description: 'Combinaison présentiel + suivi à distance',
          icon: TrendingUp,
        },
      ],
    },

    benefits: {
      title: 'Pourquoi nos formations sont différentes',
      points: [
        'Formations pratiques avec 80% d\'exercices réels',
        'Accès à vie à nos playbooks et ressources',
        'Suivi post-formation de 30 jours inclus',
        'Cas d\'usage adaptés à votre secteur',
        'Formateur expert avec 100+ projets réalisés',
        'Groupes limités à 8 personnes max',
      ],
    },

    pricing: {
      title: 'Tarification',
      subtitle: 'Formations éligibles au financement OPCO',
      intra: 'Intra-entreprise',
      inter: 'Inter-entreprises',
      custom: 'Sur mesure',
    },

    cta: 'Demander un programme de formation',
    badge: 'Certification délivrée en fin de formation',
  },
  EN: {
    eyebrow: 'TRAINING',
    title: 'Make your teams autonomous on AI and automation',
    subtitle:
      'Practical and intensive training to master AI tools, automation, and lead generation. From beginner to expert.',

    categories: [
      {
        id: 'ai',
        name: 'AI & Automation',
        icon: Bot,
        description: 'Master Claude, ChatGPT, and no-code automation tools',
      },
      {
        id: 'sales',
        name: 'Lead Generation',
        icon: Target,
        description: 'B2B outbound, cold email, LinkedIn and multichannel strategies',
      },
      {
        id: 'tools',
        name: 'Tools & Stack',
        icon: Code,
        description: 'n8n, Lemlist, Apollo.io and advanced integrations',
      },
    ],

    modules: {
      ai: [
        {
          title: 'Claude Code: The AI Developer in Your Terminal',
          description: 'Learn to use Claude Code to automate development tasks, generate quality code, and create intelligent workflows.',
          duration: '1 day (7h)',
          level: 'Intermediate',
          topics: [
            'Introduction to Claude Code and installation',
            'Essential commands and workflows',
            'Automated code generation and refactoring',
            'Creating automation scripts',
            'Git and CI/CD integration',
            'Best practices and advanced patterns',
          ],
          outcomes: [
            'Automate 50% of your repetitive dev tasks',
            'Generate production-ready code with AI',
            'Create your own Claude Code workflows',
          ],
        },
        {
          title: 'Claude AI & ChatGPT for B2B Prospecting',
          description: 'Use AI to write ultra-personalized messages, qualify prospects, and automate lead research.',
          duration: '0.5 day (3.5h)',
          level: 'Beginner',
          topics: [
            'Prompt engineering for B2B sales',
            'Personalized cold email generation',
            'AI-powered data enrichment',
            'Automatic prospect qualification',
            'Multichannel sequence creation',
          ],
          outcomes: [
            'Write cold emails 10x faster',
            'Personalize at scale',
            'Qualify thousands of leads in minutes',
          ],
        },
        {
          title: 'n8n: Advanced No-Code Automation',
          description: 'Create complex automations without coding. Connect all your tools and automate your business processes.',
          duration: '2 days (14h)',
          level: 'Intermediate',
          topics: [
            'n8n fundamentals and architecture',
            'API connections and webhooks',
            'Complex workflows with conditions and loops',
            'Error handling and monitoring',
            'CRM, email, and marketing tool integrations',
            'Advanced multi-step automations',
          ],
          outcomes: [
            'Create your own n8n automations',
            'Connect all your tools together',
            'Save 10-20h/week on repetitive tasks',
          ],
        },
      ],
      sales: [
        {
          title: 'Cold Email Mastery: From 0 to 30 Meetings/Month',
          description: 'Complete training to launch and scale your qualified meeting generation machine via email.',
          duration: '2 days (14h)',
          level: 'All levels',
          topics: [
            'Technical infrastructure (domains, SPF, DKIM, warm-up)',
            'ICP definition and prospect research',
            'Converting cold email copywriting',
            'Multichannel sequences (email + LinkedIn)',
            'Deliverability and avoiding spam',
            'A/B testing and continuous optimization',
            'Scaling from 100 to 10,000 prospects/month',
          ],
          outcomes: [
            'Generate 20-30 qualified meetings per month',
            'Achieve 5-10% reply rate',
            'Build a scalable and predictable system',
          ],
        },
        {
          title: 'LinkedIn Outbound: Automated Prospecting',
          description: 'Transform LinkedIn into a qualified lead generation machine with advanced strategies and automation tools.',
          duration: '1 day (7h)',
          level: 'Intermediate',
          topics: [
            'Profile optimization for prospecting',
            'Connection and engagement strategies',
            'InMail messages that generate responses',
            'Automation with tools (Lemlist, Waalaxy)',
            'Email + LinkedIn synchronization',
            'Performance measurement and optimization',
          ],
          outcomes: [
            'Generate 50+ qualified connections/week',
            'Automate 80% of your LinkedIn outreach',
            'Combine email + LinkedIn for 2x results',
          ],
        },
      ],
      tools: [
        {
          title: 'Lemlist & Apollo.io: Complete Prospecting Stack',
          description: 'Master the two essential tools to find, enrich, and contact your prospects at scale.',
          duration: '1 day (7h)',
          level: 'Beginner to Intermediate',
          topics: [
            'Apollo.io: lead research and enrichment',
            'Lemlist: automated multichannel sequences',
            'Apollo → Lemlist integration',
            'Scale personalization (dynamic variables)',
            'Advanced tracking and analytics',
            'Optimizing open and reply rates',
          ],
          outcomes: [
            'Find 1000+ qualified prospects in 1 hour',
            'Launch email+LinkedIn campaigns in 30 min',
            'Achieve 40-60% open rates',
          ],
        },
        {
          title: 'Complete Automation Stack: From Idea to Production',
          description: 'Design and deploy a complete automation system that connects all your tools and processes.',
          duration: '3 days (21h)',
          level: 'Advanced',
          topics: [
            'Automation system architecture',
            'CRM integrations (HubSpot, Pipedrive, Salesforce)',
            'Webhooks, APIs, and authentication',
            'Data warehousing and synchronization',
            'Error handling and monitoring',
            'Security and compliance (GDPR)',
            'Scaling and performance',
          ],
          outcomes: [
            'Design complex automation architectures',
            'Integrate any tools together',
            'Become autonomous on your tech stack',
          ],
        },
      ],
    },

    formats: {
      title: 'Training formats',
      options: [
        {
          name: 'On-site',
          description: 'At your premises or dedicated space',
          icon: Users,
        },
        {
          name: 'Remote',
          description: 'Live interactive video sessions',
          icon: Zap,
        },
        {
          name: 'Hybrid',
          description: 'On-site + remote follow-up combination',
          icon: TrendingUp,
        },
      ],
    },

    benefits: {
      title: 'Why our training is different',
      points: [
        'Hands-on training with 80% real exercises',
        'Lifetime access to our playbooks and resources',
        '30-day post-training support included',
        'Use cases adapted to your industry',
        'Expert trainer with 100+ completed projects',
        'Groups limited to 8 people max',
      ],
    },

    pricing: {
      title: 'Pricing',
      subtitle: 'Training eligible for OPCO funding',
      intra: 'In-company',
      inter: 'Inter-company',
      custom: 'Custom',
    },

    cta: 'Request a training program',
    badge: 'Certification delivered upon completion',
  },
};

export default function Training({ lang }: { lang: Lang }) {
  const t = content[lang];
  const [selectedCategory, setSelectedCategory] = useState<'ai' | 'sales' | 'tools'>('ai');

  return (
    <section id="formations" className="py-24 lg:py-32 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-spark text-xs font-semibold tracking-[0.15em] uppercase mb-4 px-3 py-1 rounded bg-spark-light border border-spark/15">
            {t.eyebrow}
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-6">
            {t.title}
          </h2>
          <p className="text-text-muted text-lg leading-relaxed max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        {/* Categories */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {t.categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`p-6 rounded-xl text-left transition-all ${
                  isSelected
                    ? 'bg-spark text-white shadow-lg'
                    : 'bg-white border border-border hover:border-spark/30 hover:shadow-md'
                }`}
              >
                <Icon className={`w-8 h-8 mb-3 ${isSelected ? 'text-white' : 'text-spark'}`} />
                <h3 className={`font-bold mb-2 ${isSelected ? 'text-white' : 'text-text'}`}>
                  {cat.name}
                </h3>
                <p className={`text-sm ${isSelected ? 'text-white/80' : 'text-text-muted'}`}>
                  {cat.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Modules */}
        <div className="space-y-6 mb-16">
          {t.modules[selectedCategory].map((module, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl border border-border p-8 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Left: Info */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-text mb-2">{module.title}</h3>
                      <p className="text-text-muted mb-4">{module.description}</p>
                      <div className="flex flex-wrap gap-3">
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4 text-spark" />
                          <span className="font-medium">{module.duration}</span>
                        </div>
                        <div className="px-3 py-1 rounded-full bg-spark-light border border-spark/20 text-spark text-xs font-semibold">
                          {module.level}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Topics */}
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-3">
                      {lang === 'FR' ? 'Programme' : 'Program'}
                    </h4>
                    <div className="grid md:grid-cols-2 gap-2">
                      {module.topics.map((topic, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-spark flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-text-muted">{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: Outcomes */}
                <div className="lg:w-80">
                  <div className="bg-spark-light rounded-xl p-6 border border-spark/20">
                    <h4 className="text-sm font-bold text-spark uppercase tracking-wider mb-4">
                      {lang === 'FR' ? 'Résultats attendus' : 'Expected outcomes'}
                    </h4>
                    <div className="space-y-3">
                      {module.outcomes.map((outcome, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Target className="w-5 h-5 text-spark flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-text font-medium leading-relaxed">{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Formats */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-text mb-6 text-center">{t.formats.title}</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {t.formats.options.map((format, idx) => {
              const Icon = format.icon;
              return (
                <div key={idx} className="bg-white rounded-xl border border-border p-6 text-center">
                  <Icon className="w-8 h-8 text-spark mx-auto mb-3" />
                  <h4 className="font-bold text-text mb-2">{format.name}</h4>
                  <p className="text-sm text-text-muted">{format.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Benefits */}
        <div className="bg-navy rounded-2xl p-10 text-white mb-12">
          <h3 className="text-2xl font-bold mb-6 text-center">{t.benefits.title}</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.benefits.points.map((point, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-spark flex-shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="https://cal.com/sparkflow/decouverte"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-spark hover:bg-spark-hover text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors group"
          >
            {t.cta}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <div className="mt-6 flex items-center justify-center gap-2 text-text-muted text-sm">
            <GraduationCap className="w-4 h-4" />
            <span>{t.badge}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
