import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Lang } from '../App';

const content = {
  FR: {
    eyebrow: 'AGENCE D\'AUTOMATISATION SUR MESURE',
    titleLine1: 'Vos tâches répétitives',
    titleLine2: 'ralentissent votre croissance.',
    titleHighlight: 'Nous les automatisons.',
    subtitle:
      'Sparkflow conçoit vos automatisations sur mesure pour éliminer les tâches manuelles, réduire les erreurs et vous faire gagner des heures chaque semaine.',
    cta: 'Obtenir un rendez-vous',
    stats: [
      { value: '50+', label: 'Automatisations déployées' },
      { value: '20h+', label: 'Économisées par client/semaine' },
      { value: '3x', label: 'ROI moyen en 8 semaines' },
    ],
  },
  EN: {
    eyebrow: 'CUSTOM AUTOMATION AGENCY',
    titleLine1: 'Your repetitive tasks',
    titleLine2: 'slow down your growth.',
    titleHighlight: 'We automate them.',
    subtitle:
      'Sparkflow builds custom automations to eliminate manual tasks, reduce errors, and save you hours every week.',
    cta: 'Book a meeting',
    stats: [
      { value: '50+', label: 'Automations deployed' },
      { value: '20h+', label: 'Saved per client/week' },
      { value: '3x', label: 'Average ROI in 8 weeks' },
    ],
  },
};

export default function Hero({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <section className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 px-6 overflow-hidden">
      {/* Subtle decorative circles — Belkins style */}
      <div className="absolute top-16 right-[12%] w-64 h-64 rounded-full border border-border/40 -z-10" />
      <div className="absolute top-24 right-[14%] w-48 h-48 rounded-full border border-border/30 -z-10" />
      <div className="absolute bottom-20 left-[8%] w-40 h-40 rounded-full border border-border/25 -z-10" />
      <div className="absolute top-32 left-[5%] w-3 h-3 rounded-full bg-spark/20 -z-10" />
      <div className="absolute top-48 right-[20%] w-2 h-2 rounded-full bg-spark/15 -z-10" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="inline-block text-spark text-xs font-semibold tracking-[0.15em] uppercase mb-6 px-4 py-1.5 rounded-full bg-spark-light border border-spark/15">
            {t.eyebrow}
          </span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] mb-6">
            {t.titleLine1}
            <br />
            {t.titleLine2}
            <br />
            <span className="text-spark">{t.titleHighlight}</span>
          </h1>

          <p className="text-lg text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            {t.subtitle}
          </p>

          <a
            href="#booking"
            className="inline-flex items-center gap-2 bg-spark hover:bg-spark-hover text-white px-8 py-4 rounded-xl font-semibold text-base transition-colors group"
          >
            {t.cta}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="max-w-2xl mx-auto mt-16 grid grid-cols-3 divide-x divide-border"
        >
          {t.stats.map((stat) => (
            <div key={stat.label} className="text-center px-4">
              <div className="text-3xl md:text-4xl font-black text-text tracking-tight">{stat.value}</div>
              <div className="text-sm text-text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
