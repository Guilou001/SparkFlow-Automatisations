import { Zap, PenLine, Shield, BarChart3, Handshake, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Lang } from '../App';

const content = {
  FR: {
    eyebrow: 'POURQUOI SPARKFLOW',
    title: 'Tout ce qu\'il faut pour générer des leads qualifiés',
    subtitle: 'Une approche structurée, pilotée par la data et l\'IA, pour transformer votre prospection.',
    items: [
      {
        icon: Zap,
        title: 'Stratégie sur-mesure',
        description: 'Campagnes personnalisées basées sur votre ICP, vos objectifs et votre marché cible.',
      },
      {
        icon: PenLine,
        title: 'Copywriting qui convertit',
        description: 'Séquences de messages qui résonnent avec les douleurs réelles de vos prospects.',
      },
      {
        icon: Shield,
        title: 'Infrastructure blindée',
        description: 'SPF, DKIM, DMARC, warm-up et rotation de domaines pour une délivrabilité maximale.',
      },
      {
        icon: BarChart3,
        title: 'Optimisation data-driven',
        description: 'A/B testing continu et reporting transparent pour améliorer chaque campagne.',
      },
      {
        icon: MessageSquare,
        title: 'Multicanal orchestré',
        description: 'Email, LinkedIn et téléphone coordonnés pour maximiser vos points de contact.',
      },
      {
        icon: Handshake,
        title: 'Partenaire transparent',
        description: 'Accès complet à vos métriques, reporting hebdomadaire et accompagnement dédié.',
      },
    ],
  },
  EN: {
    eyebrow: 'WHY SPARKFLOW',
    title: 'Everything you need to generate qualified leads',
    subtitle: 'A structured approach, powered by data and AI, to transform your prospecting.',
    items: [
      {
        icon: Zap,
        title: 'Custom strategy',
        description: 'Personalized campaigns based on your ICP, goals and target market.',
      },
      {
        icon: PenLine,
        title: 'Copywriting that converts',
        description: 'Message sequences that resonate with your prospects\' real pain points.',
      },
      {
        icon: Shield,
        title: 'Bulletproof infrastructure',
        description: 'SPF, DKIM, DMARC, warm-up and domain rotation for maximum deliverability.',
      },
      {
        icon: BarChart3,
        title: 'Data-driven optimization',
        description: 'Continuous A/B testing and transparent reporting to improve every campaign.',
      },
      {
        icon: MessageSquare,
        title: 'Orchestrated multichannel',
        description: 'Email, LinkedIn and phone coordinated to maximize your touchpoints.',
      },
      {
        icon: Handshake,
        title: 'Transparent partner',
        description: 'Full access to your metrics, weekly reporting and dedicated support.',
      },
    ],
  },
};

export default function Comparison({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <section id="services" className="py-24 lg:py-32 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-spark text-xs font-semibold tracking-[0.15em] uppercase mb-4 px-3 py-1 rounded bg-spark-light border border-spark/15">
            {t.eyebrow}
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            {t.title}
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">{t.subtitle}</p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="bg-white rounded-2xl border border-border p-6 hover:shadow-md hover:border-spark/20 transition-all duration-200 group"
              >
                <div className="w-11 h-11 rounded-xl bg-spark-light flex items-center justify-center mb-4 group-hover:bg-spark/15 transition-colors">
                  <Icon className="w-5 h-5 text-spark" />
                </div>
                <h3 className="text-base font-bold text-text mb-2">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
