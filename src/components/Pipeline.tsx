import { useState } from 'react';
import { ChevronRight, FlaskConical, Flame, Rocket, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Lang } from '../App';

const content = {
  FR: {
    title: 'Votre pipeline avec Sparkflow',
    subtitle: 'Concentrez-vous sur le closing pendant que votre entonnoir se remplit de leads qualifiés.',
    stepsLabel: 'NOTRE PROCESSUS',
    steps: [
      {
        title: 'Le Laboratoire',
        subtitle: 'Audit & Setup',
        desc: 'Diagnostic de votre ICP, configuration de l\'infrastructure d\'envoi (domaines, SPF/DKIM), rédaction des premières séquences copywritées et définition des scénarios A/B.',
        icon: FlaskConical,
      },
      {
        title: 'L\'Activation',
        subtitle: 'Warm-up & Lancement',
        desc: 'Warm-up progressif des domaines, lancement des premières campagnes sur une audience restreinte, monitoring en temps réel de la délivrabilité et des premiers signaux.',
        icon: Flame,
      },
      {
        title: 'Le Scaling',
        subtitle: 'Volume & Optimisation',
        desc: 'Montée en puissance du volume d\'envoi. Identification des séquences gagnantes par split testing. Optimisation continue des taux de réponse et de conversion.',
        icon: Rocket,
      },
      {
        title: 'Le Closing',
        subtitle: 'Votre rôle',
        desc: 'Les rendez-vous qualifiés arrivent dans votre agenda. Vous n\'avez plus qu\'à transformer ces opportunités en clients.',
        icon: Trophy,
      },
    ],
    funnel: [
      { label: 'LEADS', value: '18,000+', sublabel: 'prospects ciblés' },
      { label: 'MQLs', value: '9,000+', sublabel: 'contacts qualifiés' },
      { label: 'SQLs', value: '200+', sublabel: 'rendez-vous bookés' },
      { label: 'DEALS', value: '10-30+', sublabel: 'clients signés' },
    ],
    note: '* Résultats annuels moyens. Varient selon le marché et l\'ICP.',
  },
  EN: {
    title: 'Your pipeline with Sparkflow',
    subtitle: 'Focus on closing while your funnel fills with qualified leads.',
    stepsLabel: 'OUR PROCESS',
    steps: [
      {
        title: 'The Laboratory',
        subtitle: 'Audit & Setup',
        desc: 'ICP diagnostic, sending infrastructure setup (domains, SPF/DKIM), first copywritten sequences, and A/B scenario planning.',
        icon: FlaskConical,
      },
      {
        title: 'Activation',
        subtitle: 'Warm-up & Launch',
        desc: 'Progressive domain warm-up, first campaigns to a limited audience, real-time deliverability monitoring and initial signal tracking.',
        icon: Flame,
      },
      {
        title: 'Scaling',
        subtitle: 'Volume & Optimization',
        desc: 'Ramp up sending volume. Identify winning sequences through split testing. Continuous optimization of response and conversion rates.',
        icon: Rocket,
      },
      {
        title: 'Closing',
        subtitle: 'Your role',
        desc: 'Qualified meetings land in your calendar. All you need to do is turn those opportunities into clients.',
        icon: Trophy,
      },
    ],
    funnel: [
      { label: 'LEADS', value: '18,000+', sublabel: 'targeted prospects' },
      { label: 'MQLs', value: '9,000+', sublabel: 'qualified contacts' },
      { label: 'SQLs', value: '200+', sublabel: 'booked meetings' },
      { label: 'DEALS', value: '10-30+', sublabel: 'signed clients' },
    ],
    note: '* Average yearly outcomes. Results vary by market and ICP.',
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
