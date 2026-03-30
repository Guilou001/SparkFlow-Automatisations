import { useState } from 'react';
import { ChevronRight, FlaskConical, Flame, Rocket, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Lang } from '../App';

const content = {
  FR: {
    title: 'Votre pipeline d\'automatisation avec Sparkflow',
    subtitle: '',
    stepsLabel: 'NOTRE PROCESSUS',
    steps: [
      {
        title: 'L\'Audit',
        subtitle: 'Semaine 1',
        desc: 'Cartographie de vos processus existants • Identification des tâches chronophages et répétitives • Analyse des outils et intégrations en place • Priorisation des automatisations par impact ROI',
        icon: FlaskConical,
      },
      {
        title: 'Le Design',
        subtitle: 'Semaine 2',
        desc: 'Conception des workflows sur mesure • Choix des outils optimaux (n8n, Make, APIs) • Définition des inputs/outputs de chaque automatisation • Validation du plan avec votre équipe',
        icon: Flame,
      },
      {
        title: 'Le Déploiement',
        subtitle: 'Semaine 3-4',
        desc: 'Développement et configuration des workflows • Tests rigoureux et validation des scénarios • Déploiement progressif en production • Formation de votre équipe aux nouveaux processus',
        icon: Rocket,
      },
      {
        title: 'L\'Optimisation',
        subtitle: 'Semaine 5+',
        desc: 'Monitoring des performances en temps réel • Ajustements et améliorations continues • Identification de nouvelles opportunités d\'automatisation • Support technique dédié',
        icon: Trophy,
      },
    ],
    funnel: [
      { label: 'PROCESSUS', value: '12+', sublabel: 'processus analysés' },
      { label: 'WORKFLOWS', value: '8+', sublabel: 'workflows déployés' },
      { label: 'HEURES', value: '20h+', sublabel: 'économisées/semaine' },
      { label: 'ROI', value: '3x', sublabel: 'retour sur investissement' },
    ],
    note: '* Résultats moyens par projet. Varient selon la complexité et le nombre de processus.',
  },
  EN: {
    title: 'Your automation pipeline with Sparkflow',
    subtitle: '',
    stepsLabel: 'OUR PROCESS',
    steps: [
      {
        title: 'The Audit',
        subtitle: 'Week 1',
        desc: 'Mapping of your existing processes • Identification of time-consuming repetitive tasks • Analysis of existing tools and integrations • Prioritization of automations by ROI impact',
        icon: FlaskConical,
      },
      {
        title: 'The Design',
        subtitle: 'Week 2',
        desc: 'Custom workflow design • Selection of optimal tools (n8n, Make, APIs) • Definition of inputs/outputs for each automation • Plan validation with your team',
        icon: Flame,
      },
      {
        title: 'The Deployment',
        subtitle: 'Week 3-4',
        desc: 'Workflow development and configuration • Rigorous testing and scenario validation • Progressive deployment to production • Training your team on new processes',
        icon: Rocket,
      },
      {
        title: 'The Optimization',
        subtitle: 'Week 5+',
        desc: 'Real-time performance monitoring • Continuous adjustments and improvements • Identification of new automation opportunities • Dedicated technical support',
        icon: Trophy,
      },
    ],
    funnel: [
      { label: 'PROCESSES', value: '12+', sublabel: 'processes analyzed' },
      { label: 'WORKFLOWS', value: '8+', sublabel: 'workflows deployed' },
      { label: 'HOURS', value: '20h+', sublabel: 'saved/week' },
      { label: 'ROI', value: '3x', sublabel: 'return on investment' },
    ],
    note: '* Average results per project. Vary based on complexity and number of processes.',
  },
};

const funnelWidths = ['100%', '70%', '45%', '28%'];
const funnelColors = ['#FB923C', '#F97316', '#EA580C', '#9A3412'];

export default function Pipeline({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const t = content[lang];

  return (
    <section id="methode" className="py-24 lg:py-32 px-6 bg-navy text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-5">
            {t.title}
          </h2>
          <p className="text-white/45 text-lg">{t.subtitle}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
          {/* Left: Interactive steps */}
          <div>
            <p className="text-white/35 text-xs uppercase tracking-[0.2em] font-semibold mb-8">
              {t.stepsLabel}
            </p>
            <div className="space-y-3">
              {t.steps.map((step, i) => {
                const Icon = step.icon;
                const isActive = active === i;
                return (
                  <div
                    key={i}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`p-5 rounded-xl border cursor-pointer transition-all duration-200 ${
                      isActive
                        ? 'bg-white/[0.06] border-white/15'
                        : 'border-white/[0.05] hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                            isActive ? 'bg-spark text-white' : 'bg-white/10 text-white/35'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className={`font-bold transition-colors ${isActive ? 'text-white' : 'text-white/50'}`}>
                            {step.title}
                          </h4>
                          <span className="text-xs text-white/25">{step.subtitle}</span>
                        </div>
                      </div>
                      {isActive && <ChevronRight className="w-4 h-4 text-spark" />}
                    </div>
                    <AnimatePresence>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-white/40 text-sm leading-relaxed mt-3 pl-12"
                        >
                          {step.desc}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Funnel visualization — hover/click also controls active step */}
          <div className="bg-white/[0.03] rounded-2xl border border-white/[0.06] p-8 lg:p-10 lg:sticky lg:top-28">
            <div className="flex flex-col items-center gap-2">
              {t.funnel.map((stage, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center w-full"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                >
                  <span className="text-[10px] font-semibold text-white/30 uppercase tracking-widest mb-1.5">
                    {stage.label}
                  </span>
                  <motion.div
                    style={{ width: funnelWidths[i], backgroundColor: funnelColors[i] }}
                    animate={{ opacity: active >= i ? 1 : 0.35 }}
                    transition={{ duration: 0.3 }}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`rounded-xl py-4 text-center cursor-pointer transition-shadow ${active === i ? 'ring-2 ring-white/20' : 'hover:ring-1 hover:ring-white/10'}`}
                  >
                    <div className="text-lg font-black">{stage.value}</div>
                    <div className="text-xs text-white/50 mt-0.5">{stage.sublabel}</div>
                  </motion.div>
                  {i < t.funnel.length - 1 && (
                    <div className="w-px h-3 bg-white/10 my-0.5" />
                  )}
                </motion.div>
              ))}
            </div>
            <p className="text-white/20 text-[11px] text-center mt-6">{t.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
