import { Zap, PenLine, Shield, BarChart3, Handshake, MessageSquare, Check, X as XIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Lang } from '../App';

const content = {
  FR: {
    eyebrow: 'POURQUOI SPARKFLOW',
    title: 'Arrêtez de prospecter à l\'aveugle',
    subtitle: 'Découvrez ce qui change quand vous passez d\'une approche artisanale à une méthode structurée, pilotée par la data et l\'IA.',
    colOld: 'Sans Sparkflow',
    colNew: 'Avec Sparkflow',
    items: [
      {
        icon: Zap,
        label: 'Stratégie',
        old: 'Templates génériques envoyés en masse',
        spark: 'Campagnes sur-mesure basées sur votre ICP et vos objectifs',
      },
      {
        icon: PenLine,
        label: 'Copywriting',
        old: 'Messages spam qui finissent à la corbeille',
        spark: 'Séquences qui résonnent avec les douleurs de vos prospects',
      },
      {
        icon: Shield,
        label: 'Infrastructure',
        old: 'Délivrabilité catastrophique, emails en spam',
        spark: 'SPF, DKIM, DMARC, warm-up, rotation de domaines',
      },
      {
        icon: BarChart3,
        label: 'Performance',
        old: 'Aucune visibilité sur vos résultats',
        spark: 'A/B testing continu et optimisation data-driven',
      },
      {
        icon: MessageSquare,
        label: 'Canaux',
        old: 'Un seul canal, aucune coordination',
        spark: 'Email + LinkedIn + Téléphone orchestrés',
      },
      {
        icon: Handshake,
        label: 'Relation',
        old: 'Un prestataire opaque parmi d\'autres',
        spark: 'Un partenaire intégré, transparent sur chaque métrique',
      },
    ],
  },
  EN: {
    eyebrow: 'WHY SPARKFLOW',
    title: 'Stop prospecting blind',
    subtitle: 'See what changes when you move from a manual approach to a structured method, powered by data and AI.',
    colOld: 'Without Sparkflow',
    colNew: 'With Sparkflow',
    items: [
      {
        icon: Zap,
        label: 'Strategy',
        old: 'Generic templates sent in bulk',
        spark: 'Custom campaigns based on your ICP and goals',
      },
      {
        icon: PenLine,
        label: 'Copywriting',
        old: 'Spam messages that end in the trash',
        spark: 'Sequences that resonate with your prospects\' pain points',
      },
      {
        icon: Shield,
        label: 'Infrastructure',
        old: 'Terrible deliverability, emails in spam',
        spark: 'SPF, DKIM, DMARC, warm-up, domain rotation',
      },
      {
        icon: BarChart3,
        label: 'Performance',
        old: 'No visibility on your results',
        spark: 'Continuous A/B testing and data-driven optimization',
      },
      {
        icon: MessageSquare,
        label: 'Channels',
        old: 'Single channel, no coordination',
        spark: 'Email + LinkedIn + Phone orchestrated',
      },
      {
        icon: Handshake,
        label: 'Relationship',
        old: 'Just another opaque vendor',
        spark: 'An integrated partner, transparent on every metric',
      },
    ],
  },
};

export default function Comparison({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <section id="services" className="py-24 lg:py-32 px-6 bg-surface">
      <div className="max-w-5xl mx-auto">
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
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            {t.title}
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">{t.subtitle}</p>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm"
        >
          {/* Table header */}
          <div className="grid grid-cols-[1fr_1fr_1fr] border-b border-border">
            <div className="p-5 lg:p-6" />
            <div className="p-5 lg:p-6 bg-red-50/50 border-l border-border text-center">
              <span className="text-sm font-bold text-red-500 uppercase tracking-wider">{t.colOld}</span>
            </div>
            <div className="p-5 lg:p-6 bg-emerald-50/50 border-l border-border text-center">
              <span className="text-sm font-bold text-emerald-600 uppercase tracking-wider">{t.colNew}</span>
            </div>
          </div>

          {/* Rows */}
          {t.items.map((item, idx) => {
            const Icon = item.icon;
            const isLast = idx === t.items.length - 1;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className={`grid grid-cols-[1fr_1fr_1fr] group hover:bg-surface/50 transition-colors ${
                  !isLast ? 'border-b border-border' : ''
                }`}
              >
                {/* Label */}
                <div className="p-4 lg:p-5 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-spark-light flex items-center justify-center flex-shrink-0 group-hover:bg-spark/15 transition-colors">
                    <Icon className="w-4 h-4 text-spark" />
                  </div>
                  <span className="text-sm font-bold text-text">{item.label}</span>
                </div>

                {/* Old way */}
                <div className="p-4 lg:p-5 border-l border-border bg-red-50/30 flex items-start gap-2.5">
                  <XIcon className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-text-muted text-sm leading-relaxed">{item.old}</p>
                </div>

                {/* Sparkflow way */}
                <div className="p-4 lg:p-5 border-l border-border bg-emerald-50/30 flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <p className="text-text font-medium text-sm leading-relaxed">{item.spark}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
