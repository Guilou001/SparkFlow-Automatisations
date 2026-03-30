import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Lang } from '../App';

const content = {
  FR: {
    eyebrow: 'AGENCE DE GÉNÉRATION DE LEADS B2B',
    titleLine1: 'Vos meilleurs clients',
    titleLine2: 'existent déjà.',
    titleHighlight: 'Nous les trouvons.',
    subtitle:
      'Sparkflow construit votre système de prospection automatisé pour remplir votre agenda de rendez-vous qualifiés, pendant que vous vous concentrez sur le closing.',
    cta: 'Obtenir un rendez-vous',
    stats: [
      { value: '200+', label: 'RDV qualifiés / an' },
      { value: '95%', label: 'Taux de délivrabilité' },
      { value: '3x', label: 'ROI moyen observé' },
    ],
  },
  EN: {
    eyebrow: 'B2B LEAD GENERATION AGENCY',
    titleLine1: 'Your best clients',
    titleLine2: 'already exist.',
    titleHighlight: 'We find them.',
    subtitle:
      'Sparkflow builds your automated prospecting system to fill your calendar with qualified meetings, while you focus on closing deals.',
    cta: 'Book a meeting',
    stats: [
      { value: '200+', label: 'Qualified meetings / yr' },
      { value: '95%', label: 'Deliverability rate' },
      { value: '3x', label: 'Average ROI' },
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
