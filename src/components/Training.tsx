import { GraduationCap, Bot, Users, ArrowRight, Code, Zap, Target, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import type { Lang } from '../App';

const content = {
  FR: {
    eyebrow: 'FORMATIONS',
    title: 'Rendez vos équipes autonomes sur l\'automatisation et l\'IA',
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
        name: 'Processus & Opérations',
        icon: Target,
        description: 'Audit de processus, optimisation et intégration API',
      },
      {
        id: 'tools',
        name: 'Outils & Stack',
        icon: Code,
        description: 'n8n, Make.com, Claude Code et intégrations avancées',
      },
    ],

    modules: {
      ai: [
        {
          title: 'n8n : Automatisation No-Code Avancée',
          description: 'Créez des automatisations complexes sans coder. Connectez tous vos outils et automatisez vos processus métier.',
          duration: '2 jours (14h)',
          level: 'Intermédiaire',
          topics: [
            'Fondamentaux n8n et logique de workflows',
            'Connexions API et webhooks',
            'Workflows complexes multi-étapes',
            'Gestion d\'erreurs et monitoring',
            'Intégrations CRM, email, comptabilité',
            'Workflows IA avec Claude et GPT',
          ],
          outcomes: [
            'Créer vos propres automatisations de A à Z',
            'Connecter tous vos outils entre eux',
            'Économiser 10-20h/semaine sur les tâches répétitives',
          ],
        },
        {
          title: 'Make.com : Automatisation pour Non-Techniques',
          description: 'Maîtrisez Make.com pour automatiser vos processus sans aucune compétence technique requise.',
          duration: '1 jour (7h)',
          level: 'Débutant',
          topics: [
            'Interface Make.com et concepts clés',
            'Création de scénarios simples et avancés',
            'Intégrations avec 500+ applications',
            'Filtres, routeurs et gestion d\'erreurs',
            'Cas pratiques : CRM, email, facturation',
          ],
          outcomes: [
            'Autonomie complète sur Make.com',
            'Automatiser vos processus sans coder',
            'Créer des workflows multi-applications',
          ],
        },
        {
          title: 'Claude AI & ChatGPT pour l\'Automatisation',
          description: 'Intégrez l\'IA dans vos workflows d\'automatisation pour créer des systèmes intelligents et adaptatifs.',
          duration: '0.5 jour (3.5h)',
          level: 'Débutant',
          topics: [
            'Prompt engineering avancé',
            'Intégration IA dans les workflows n8n/Make',
            'Génération et traitement de contenu automatisé',
            'Classification et extraction de données par IA',
            'Cas pratiques : emails, rapports, support client',
          ],
          outcomes: [
            'Intégrer l\'IA dans vos automatisations',
            'Automatiser la rédaction et l\'analyse',
            'Créer des workflows intelligents et adaptatifs',
          ],
        },
      ],
      sales: [
        {
          title: 'Optimisation des Processus Métier',
          description: 'Apprenez à auditer, cartographier et optimiser vos processus pour identifier les meilleures opportunités d\'automatisation.',
          duration: '1 jour (7h)',
          level: 'Tous niveaux',
          topics: [
            'Méthodologie d\'audit des processus',
            'Identification des goulots d\'étranglement',
            'Cartographie des flux de travail (process mapping)',
            'Priorisation par impact ROI',
            'Conduite du changement et adoption',
          ],
          outcomes: [
            'Auditer vos processus de manière autonome',
            'Identifier les opportunités d\'automatisation',
            'Construire une roadmap d\'optimisation',
          ],
        },
        {
          title: 'Intégration API pour Décideurs',
          description: 'Comprenez le potentiel des APIs et apprenez à piloter des projets d\'automatisation sans compétences techniques.',
          duration: '0.5 jour (3.5h)',
          level: 'Débutant',
          topics: [
            'Comprendre les APIs sans coder',
            'Évaluer les possibilités d\'intégration',
            'Cahier des charges pour projets d\'automatisation',
            'Sécurité et bonnes pratiques',
            'Cas concrets d\'intégrations réussies',
          ],
          outcomes: [
            'Comprendre le potentiel des APIs',
            'Rédiger des cahiers des charges précis',
            'Piloter des projets d\'automatisation',
          ],
        },
      ],
      tools: [
        {
          title: 'Stack d\'Automatisation Complète : De l\'Idée à la Production',
          description: 'Concevez et déployez un système d\'automatisation complet qui connecte tous vos outils et processus.',
          duration: '3 jours (21h)',
          level: 'Avancé',
          topics: [
            'Architecture de systèmes d\'automatisation',
            'Intégration multi-outils (CRM, ERP, comptabilité)',
            'Webhooks, APIs et connecteurs custom',
            'Base de données et data warehousing',
            'Sécurité, monitoring et scaling',
            'Déploiement et maintenance en production',
          ],
          outcomes: [
            'Concevoir des architectures d\'automatisation complexes',
            'Intégrer n\'importe quel outil via API',
            'Devenir autonome sur la gestion de vos workflows',
          ],
        },
        {
          title: 'Claude Code : L\'IA au Service du Développement',
          description: 'Apprenez à utiliser Claude Code pour automatiser vos tâches de développement et créer des workflows intelligents.',
          duration: '1 jour (7h)',
          level: 'Intermédiaire',
          topics: [
            'Installation et commandes essentielles',
            'Génération de code et scripts d\'automatisation',
            'Intégration avec Git et workflows CI/CD',
            'Patterns avancés et bonnes pratiques',
            'Création de workflows d\'automatisation avec Claude',
          ],
          outcomes: [
            'Automatiser 50% de vos tâches de développement',
            'Générer du code production-ready avec l\'IA',
            'Créer des scripts d\'automatisation avancés',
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
    title: 'Make your teams autonomous on automation and AI',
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
        name: 'Processes & Operations',
        icon: Target,
        description: 'Process audit, optimization and API integration',
      },
      {
        id: 'tools',
        name: 'Tools & Stack',
        icon: Code,
        description: 'n8n, Make.com, Claude Code and advanced integrations',
      },
    ],

    modules: {
      ai: [
        {
          title: 'n8n: Advanced No-Code Automation',
          description: 'Create complex automations without coding. Connect all your tools and automate your business processes.',
          duration: '2 days (14h)',
          level: 'Intermediate',
          topics: [
            'n8n fundamentals and workflow logic',
            'API connections and webhooks',
            'Complex multi-step workflows',
            'Error handling and monitoring',
            'CRM, email, accounting integrations',
            'AI workflows with Claude and GPT',
          ],
          outcomes: [
            'Create your own automations from scratch',
            'Connect all your tools together',
            'Save 10-20h/week on repetitive tasks',
          ],
        },
        {
          title: 'Make.com: Automation for Non-Technical Teams',
          description: 'Master Make.com to automate your processes without any technical skills required.',
          duration: '1 day (7h)',
          level: 'Beginner',
          topics: [
            'Make.com interface and key concepts',
            'Simple and advanced scenario creation',
            'Integration with 500+ apps',
            'Filters, routers and error handling',
            'Practical cases: CRM, email, invoicing',
          ],
          outcomes: [
            'Complete autonomy on Make.com',
            'Automate your processes without coding',
            'Create multi-application workflows',
          ],
        },
        {
          title: 'Claude AI & ChatGPT for Automation',
          description: 'Integrate AI into your automation workflows to create smart, adaptive systems.',
          duration: '0.5 day (3.5h)',
          level: 'Beginner',
          topics: [
            'Advanced prompt engineering',
            'AI integration in n8n/Make workflows',
            'Automated content generation and processing',
            'AI data classification and extraction',
            'Practical cases: emails, reports, customer support',
          ],
          outcomes: [
            'Integrate AI into your automations',
            'Automate writing and analysis',
            'Create smart, adaptive workflows',
          ],
        },
      ],
      sales: [
        {
          title: 'Business Process Optimization',
          description: 'Learn to audit, map and optimize your processes to identify the best automation opportunities.',
          duration: '1 day (7h)',
          level: 'All levels',
          topics: [
            'Process audit methodology',
            'Bottleneck identification',
            'Workflow mapping (process mapping)',
            'ROI impact prioritization',
            'Change management and adoption',
          ],
          outcomes: [
            'Audit your processes independently',
            'Identify automation opportunities',
            'Build an optimization roadmap',
          ],
        },
        {
          title: 'API Integration for Decision Makers',
          description: 'Understand API potential and learn to lead automation projects without technical skills.',
          duration: '0.5 day (3.5h)',
          level: 'Beginner',
          topics: [
            'Understanding APIs without coding',
            'Evaluating integration possibilities',
            'Specifications for automation projects',
            'Security and best practices',
            'Real-world successful integration cases',
          ],
          outcomes: [
            'Understand API potential',
            'Write precise project specifications',
            'Lead automation projects',
          ],
        },
      ],
      tools: [
        {
          title: 'Complete Automation Stack: From Idea to Production',
          description: 'Design and deploy a complete automation system that connects all your tools and processes.',
          duration: '3 days (21h)',
          level: 'Advanced',
          topics: [
            'Automation system architecture',
            'Multi-tool integration (CRM, ERP, accounting)',
            'Webhooks, APIs and custom connectors',
            'Database and data warehousing',
            'Security, monitoring and scaling',
            'Deployment and production maintenance',
          ],
          outcomes: [
            'Design complex automation architectures',
            'Integrate any tool via API',
            'Become autonomous in managing your workflows',
          ],
        },
        {
          title: 'Claude Code: AI-Powered Development',
          description: 'Learn to use Claude Code to automate development tasks and create intelligent workflows.',
          duration: '1 day (7h)',
          level: 'Intermediate',
          topics: [
            'Installation and essential commands',
            'Code generation and automation scripts',
            'Git integration and CI/CD workflows',
            'Advanced patterns and best practices',
            'Creating automation workflows with Claude',
          ],
          outcomes: [
            'Automate 50% of your development tasks',
            'Generate production-ready code with AI',
            'Create advanced automation scripts',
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
