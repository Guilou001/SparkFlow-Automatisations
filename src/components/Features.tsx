import { Zap, PenLine, Shield, BarChart3, Handshake, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Lang } from '../App';

const content = {
  FR: {
    title: 'Ce qui nous distingue',
    subtitle: 'Une méthode éprouvée, pas des promesses.',
    items: [
      {
        title: 'Stratégies sur-mesure',
        desc: 'Chaque campagne est conçue autour de votre ICP, votre marché et vos objectifs spécifiques. Zéro template générique.',
        icon: Zap,
      },
      {
        title: 'Copywriting de précision',
        desc: 'Nos séquences résonnent avec les douleurs exactes de vos prospects, pas du spam générique.',
        icon: PenLine,
      },
      {
        title: 'Infrastructure blindée',
        desc: 'SPF, DKIM, DMARC, warm-up, rotation de domaines, votre délivrabilité est notre obsession.',
        icon: Shield,
      },
      {
        title: 'Approche data-driven',
        desc: 'A/B testing continu, analyse des taux de réponse, optimisation perpétuelle basée sur des données réelles.',
        icon: BarChart3,
      },
      {
        title: 'Multi-canal synchronisé',
        desc: 'Email, LinkedIn, téléphone : chaque canal est orchestré pour maximiser l\'impact et multiplier les points de contact.',
        icon: MessageSquare,
      },
      {
        title: 'Un partenaire, pas un prestataire',
        desc: 'Nous travaillons comme une extension de votre équipe commerciale. Reporting transparent, objectifs partagés.',
        icon: Handshake,
      },
    ],
  },
  EN: {
    title: 'What sets us apart',
    subtitle: 'A proven method, not empty promises.',
    items: [
      {
        title: 'Tailored strategies',
        desc: 'Every campaign is designed around your ICP, your market, and your specific goals. Zero generic templates.',
        icon: Zap,
      },
      {
        title: 'Precision copywriting',
        desc: 'Our sequences resonate with your prospects\' exact pain points, not generic spam.',
        icon: PenLine,
      },
      {
        title: 'Bulletproof infrastructure',
        desc: 'SPF, DKIM, DMARC, warm-up, domain rotation, your deliverability is our obsession.',
        icon: Shield,
      },
      {
        title: 'Data-driven approach',
        desc: 'Continuous A/B testing, response rate analysis, perpetual optimization based on real data.',
        icon: BarChart3,
      },
      {
        title: 'Synchronized multi-channel',
        desc: 'Email, LinkedIn, phone: every channel is orchestrated to maximize impact and multiply touchpoints.',
        icon: MessageSquare,
      },
      {
        title: 'A partner, not a vendor',
        desc: 'We work as an extension of your sales team. Transparent reporting, shared goals.',
        icon: Handshake,
      },
    ],
  },
};

export default function Features({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <section id="services" className="py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            {t.title}
          </h2>
          <p className="text-text-muted text-lg max-w-xl mx-auto">{t.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="bg-white rounded-2xl border border-border p-7 hover:border-spark/30 hover:shadow-sm transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-spark-light flex items-center justify-center mb-5 group-hover:bg-spark/15 transition-colors">
                  <Icon className="w-5 h-5 text-spark" />
                </div>
                <h3 className="text-lg font-bold text-text mb-2">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
