import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Rocket, Target, Zap, TrendingUp, Settings, Calendar, X } from 'lucide-react';
import { useState } from 'react';

type Lang = 'FR' | 'EN';

interface RoadmapProps {
  lang: Lang;
}

interface Phase {
  id: number;
  name: { FR: string; EN: string };
  startWeek: number;
  duration: number;
  isOpenEnded?: boolean;
  activities: { FR: string[]; EN: string[] };
  deliverables: { FR: string[]; EN: string[] };
  icon: any;
  color: string;
  description: { FR: string; EN: string };
}

const phases: Phase[] = [
  {
    id: 1,
    name: { FR: 'Découverte', EN: 'Discovery' },
    startWeek: 1,
    duration: 1,
    icon: Rocket,
    color: '#3B82F6',
    description: {
      FR: 'Audit de vos processus et définition de la roadmap',
      EN: 'Audit of your processes and roadmap definition'
    },
    activities: {
      FR: [
        'Appel découverte de 30 min',
        'Analyse de vos processus actuels',
        'Identification des quick wins',
        'Proposition de roadmap personnalisée'
      ],
      EN: [
        '30-minute discovery call',
        'Analysis of your current processes',
        'Identification of quick wins',
        'Personalized roadmap proposal'
      ]
    },
    deliverables: {
      FR: [
        'Rapport d\'audit des processus',
        'Roadmap d\'automatisation priorisée',
        'Estimation du ROI attendu'
      ],
      EN: [
        'Process audit report',
        'Prioritized automation roadmap',
        'Expected ROI estimate'
      ]
    }
  },
  {
    id: 2,
    name: { FR: 'Conception', EN: 'Design' },
    startWeek: 2,
    duration: 1,
    icon: Target,
    color: '#8B5CF6',
    description: {
      FR: 'Architecture des workflows et sélection des outils',
      EN: 'Workflow architecture and tool selection'
    },
    activities: {
      FR: [
        'Architecture des workflows',
        'Sélection des outils et intégrations',
        'Maquettage des automatisations',
        'Validation avec votre équipe'
      ],
      EN: [
        'Workflow architecture',
        'Tool and integration selection',
        'Automation prototyping',
        'Validation with your team'
      ]
    },
    deliverables: {
      FR: [
        'Schémas des workflows détaillés',
        'Liste des intégrations requises',
        'Planning de développement'
      ],
      EN: [
        'Detailed workflow diagrams',
        'Required integrations list',
        'Development schedule'
      ]
    }
  },
  {
    id: 3,
    name: { FR: 'Développement', EN: 'Development' },
    startWeek: 3,
    duration: 1,
    icon: Zap,
    color: '#EA580C',
    description: {
      FR: 'Construction et tests des workflows automatisés',
      EN: 'Building and testing automated workflows'
    },
    activities: {
      FR: [
        'Construction des workflows dans n8n/Make',
        'Configuration des intégrations API',
        'Développement des logiques métier',
        'Tests unitaires de chaque composant'
      ],
      EN: [
        'Building workflows in n8n/Make',
        'API integration configuration',
        'Business logic development',
        'Unit testing of each component'
      ]
    },
    deliverables: {
      FR: [
        'Workflows fonctionnels en environnement test',
        'Documentation technique',
        'Rapports de tests'
      ],
      EN: [
        'Functional workflows in test environment',
        'Technical documentation',
        'Test reports'
      ]
    }
  },
  {
    id: 4,
    name: { FR: 'Déploiement', EN: 'Deployment' },
    startWeek: 4,
    duration: 1,
    icon: TrendingUp,
    color: '#10B981',
    description: {
      FR: 'Mise en production et formation de votre équipe',
      EN: 'Production deployment and team training'
    },
    activities: {
      FR: [
        'Migration vers l\'environnement de production',
        'Tests d\'intégration end-to-end',
        'Formation de votre équipe',
        'Mise en place du monitoring'
      ],
      EN: [
        'Migration to production environment',
        'End-to-end integration testing',
        'Team training',
        'Monitoring setup'
      ]
    },
    deliverables: {
      FR: [
        'Automatisations en production',
        'Guide utilisateur',
        'Tableau de bord de monitoring',
        'Équipe formée et autonome'
      ],
      EN: [
        'Automations in production',
        'User guide',
        'Monitoring dashboard',
        'Trained and autonomous team'
      ]
    }
  },
  {
    id: 5,
    name: { FR: 'Optimisation', EN: 'Optimization' },
    startWeek: 5,
    duration: 1,
    isOpenEnded: true,
    icon: Settings,
    color: '#F59E0B',
    description: {
      FR: 'Analyse des performances et amélioration continue',
      EN: 'Performance analysis and continuous improvement'
    },
    activities: {
      FR: [
        'Analyse des performances réelles',
        'Ajustements et optimisations',
        'Identification de nouvelles automatisations',
        'Plan de scaling long terme'
      ],
      EN: [
        'Analysis of real performance',
        'Adjustments and optimizations',
        'Identification of new automations',
        'Long-term scaling plan'
      ]
    },
    deliverables: {
      FR: [
        'Rapport de performance',
        'Recommandations d\'optimisation',
        'Plan d\'évolution à 6 mois'
      ],
      EN: [
        'Performance report',
        'Optimization recommendations',
        '6-month evolution plan'
      ]
    }
  }
];

export default function ClientRoadmap({ lang }: RoadmapProps) {
  const [selectedPhase, setSelectedPhase] = useState<number | null>(null);
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null);

  const content = {
    title: { FR: 'Votre parcours avec Sparkflow', EN: 'Your journey with Sparkflow' },
    subtitle: {
      FR: 'Un programme en 5 étapes pour automatiser vos processus et libérer votre potentiel',
      EN: 'A 5-step program to automate your processes and unlock your potential'
    },
    description: {
      FR: 'Une roadmap claire et structurée pour transformer vos processus manuels en automatisations performantes',
      EN: 'A clear and structured roadmap to transform your manual processes into high-performing automations'
    },
    weekLabel: { FR: 'Semaine', EN: 'Week' },
    activitiesLabel: { FR: 'Ce que nous faisons', EN: 'What we do' },
    deliverablesLabel: { FR: 'Ce que vous obtenez', EN: 'What you get' },
    durationLabel: { FR: 'semaines', EN: 'weeks' },
    closeLabel: { FR: 'Fermer', EN: 'Close' }
  };

  const getWeekDisplay = (week: number) => {
    if (week === 5) return '5+';
    return week.toString();
  };

  const getPhaseWeekRange = (phase: Phase) => {
    const start = phase.startWeek;
    const end = phase.startWeek + phase.duration - 1;
    if (phase.isOpenEnded) {
      return `${start}-${end}+`;
    }
    return `${start}-${end}`;
  };

  return (
    <section id="roadmap" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 rounded-full border border-border opacity-30"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full border border-border opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-spark-light border border-spark/20 mb-6">
            <Calendar className="w-4 h-4 text-spark" />
            <span className="text-sm font-medium text-spark">Roadmap</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4">
            {content.title[lang]}
          </h2>
          <p className="text-xl text-text-muted mb-2 max-w-3xl mx-auto">
            {content.subtitle[lang]}
          </p>
          <p className="text-text-muted max-w-2xl mx-auto">
            {content.description[lang]}
          </p>
        </motion.div>

        {/* Timeline Grid - Desktop */}
        <div className="hidden lg:block">
          {/* Week headers */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-6 gap-2 mb-8"
          >
            <div className="text-sm font-semibold text-text-muted"></div>
            {[1, 2, 3, 4, 5].map((week) => (
              <div key={week} className="text-center">
                <div className="text-xs text-text-muted mb-1">{content.weekLabel[lang]}</div>
                <div className="text-sm font-bold text-text">{getWeekDisplay(week)}</div>
              </div>
            ))}
          </motion.div>

          {/* Phases */}
          <div className="space-y-4">
            {phases.map((phase, index) => {
              const isHovered = hoveredPhase === phase.id;
              const isSelected = selectedPhase === phase.id;
              const isActive = isHovered || isSelected;

              return (
                <motion.div
                  key={phase.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="grid grid-cols-6 gap-2 items-center"
                >
                  {/* Phase label */}
                  <div className="flex items-center gap-2">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${phase.color}20` }}
                    >
                      <phase.icon className="w-5 h-5" style={{ color: phase.color }} />
                    </div>
                    <div className="text-sm font-medium text-text hidden xl:block">
                      Phase {phase.id}
                    </div>
                  </div>

                  {/* Timeline bar */}
                  <div className="col-span-5 relative">
                    <div className="relative h-20 flex items-center">
                      {/* Background grid */}
                      <div className="absolute inset-0 grid grid-cols-5 gap-2">
                        {[...Array(5)].map((_, i) => (
                          <div key={i} className="border-l border-border/30"></div>
                        ))}
                      </div>

                      {/* Phase bar */}
                      <motion.button
                        onClick={() => setSelectedPhase(isSelected ? null : phase.id)}
                        onMouseEnter={() => setHoveredPhase(phase.id)}
                        onMouseLeave={() => setHoveredPhase(null)}
                        className="absolute rounded-lg shadow-lg border-2 border-white overflow-hidden cursor-pointer"
                        style={{
                          backgroundColor: phase.color,
                          left: `${((phase.startWeek - 1) / 5) * 100}%`,
                          width: `${(phase.duration / 5) * 100}%`,
                          height: isActive ? '70px' : '56px',
                          top: isActive ? '0px' : '7px'
                        }}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="h-full px-2 lg:px-4 flex items-center justify-center text-white overflow-hidden">
                          <phase.icon className="w-4 h-4 lg:w-5 lg:h-5 mr-1.5 lg:mr-2 flex-shrink-0" />
                          <span className="font-semibold text-xs lg:text-sm whitespace-nowrap">
                            {phase.name[lang]}
                          </span>
                        </div>

                        {/* Progress indicator */}
                        {isActive && (
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 1.5, ease: 'easeInOut' }}
                            className="absolute bottom-0 left-0 h-1 bg-white/30"
                          />
                        )}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile/Tablet Version */}
        <div className="lg:hidden space-y-4">
          {phases.map((phase, index) => (
            <motion.button
              key={phase.id}
              onClick={() => setSelectedPhase(selectedPhase === phase.id ? null : phase.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="w-full text-left"
            >
              <div
                className="p-6 rounded-xl border-2 border-white shadow-lg"
                style={{ backgroundColor: `${phase.color}20` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: phase.color }}
                    >
                      <phase.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-medium" style={{ color: phase.color }}>
                        Phase {phase.id}
                      </div>
                      <div className="text-lg font-bold text-text">
                        {phase.name[lang]}
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-text-muted">
                  {phase.description[lang]}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Phase Details Modal */}
        <AnimatePresence>
          {selectedPhase !== null && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPhase(null)}
                className="fixed inset-0 bg-navy/80 backdrop-blur-sm z-40"
              />

              {/* Modal */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-3xl bg-white rounded-2xl shadow-2xl z-50"
              >
                {(() => {
                  const phase = phases.find(p => p.id === selectedPhase);
                  if (!phase) return null;

                  return (
                    <>
                      {/* Header */}
                      <div
                        className="p-6 md:p-8 text-white relative rounded-t-2xl"
                        style={{ backgroundColor: phase.color }}
                      >
                        {/* Close button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPhase(null);
                          }}
                          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                          aria-label={content.closeLabel[lang]}
                        >
                          <X className="w-5 h-5" />
                        </button>

                        <div className="flex items-center gap-4 pr-12">
                          <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                            <phase.icon className="w-7 h-7" />
                          </div>
                          <div>
                            <div className="text-xs font-medium opacity-90 mb-1">
                              Phase {phase.id} • {content.weekLabel[lang]} {getPhaseWeekRange(phase)}
                            </div>
                            <h3 className="text-2xl md:text-3xl font-bold">
                              {phase.name[lang]}
                            </h3>
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 md:p-8 grid md:grid-cols-2 gap-6">
                        {/* Activities */}
                        <div>
                          <h4 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-4">
                            {content.activitiesLabel[lang]}
                          </h4>
                          <div className="space-y-3">
                            {phase.activities[lang].map((activity, i) => (
                              <div key={i} className="flex items-start gap-2">
                                <div
                                  className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2"
                                  style={{ backgroundColor: phase.color }}
                                />
                                <span className="text-text-muted text-sm leading-relaxed">{activity}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Deliverables */}
                        <div>
                          <h4 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-4">
                            {content.deliverablesLabel[lang]}
                          </h4>
                          <div className="space-y-3">
                            {phase.deliverables[lang].map((deliverable, i) => (
                              <div key={i} className="flex items-start gap-2">
                                <CheckCircle2
                                  className="w-4 h-4 flex-shrink-0 mt-0.5"
                                  style={{ color: phase.color }}
                                />
                                <span className="text-text text-sm font-medium leading-relaxed">{deliverable}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
