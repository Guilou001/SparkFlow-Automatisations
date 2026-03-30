import { Search, Cpu, Link, BarChart3, Layers, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Lang } from '../App';

const content = {
  FR: {
    eyebrow: 'POURQUOI SPARKFLOW',
    title: 'Tout ce qu\'il faut pour automatiser votre entreprise',
    subtitle: 'Une approche structurée, pilotée par la data et l\'IA, pour transformer vos processus manuels en workflows performants.',
    items: [
      {
        icon: Search,
        title: 'Audit sur-mesure',
        description: 'Analyse approfondie de vos processus pour identifier les opportunités d\'automatisation à fort impact.',
      },
      {
        icon: Cpu,
        title: 'Workflows intelligents',
        description: 'Automatisations conçues avec l\'IA pour s\'adapter à vos cas d\'usage spécifiques.',
      },
      {
        icon: Link,
        title: 'Intégrations robustes',
        description: 'Connexion fiable entre tous vos outils : CRM, ERP, email, facturation, et plus encore.',
      },
      {
        icon: BarChart3,
        title: 'Optimisation continue',
        description: 'Monitoring en temps réel et ajustements proactifs pour maximiser la performance de vos workflows.',
      },
      {
        icon: Layers,
        title: 'Approche multicanale',
        description: 'Automatisations qui couvrent email, CRM, facturation, RH, support client et plus.',
      },
      {
        icon: Eye,
        title: 'Transparence totale',
        description: 'Documentation complète, accès à tous vos workflows, et reporting détaillé de chaque automatisation.',
      },
    ],
  },
  EN: {
    eyebrow: 'WHY SPARKFLOW',
    title: 'Everything you need to automate your business',
    subtitle: 'A structured, data-driven and AI-powered approach to transform your manual processes into high-performance workflows.',
    items: [
      {
        icon: Search,
        title: 'Custom audit',
        description: 'In-depth analysis of your processes to identify high-impact automation opportunities.',
      },
      {
        icon: Cpu,
        title: 'Smart workflows',
        description: 'AI-powered automations designed to adapt to your specific use cases.',
      },
      {
        icon: Link,
        title: 'Robust integrations',
        description: 'Reliable connection between all your tools: CRM, ERP, email, billing, and more.',
      },
      {
        icon: BarChart3,
        title: 'Continuous optimization',
        description: 'Real-time monitoring and proactive adjustments to maximize your workflow performance.',
      },
      {
        icon: Layers,
        title: 'Multi-channel approach',
        description: 'Automations covering email, CRM, billing, HR, customer support and more.',
      },
      {
        icon: Eye,
        title: 'Full transparency',
        description: 'Complete documentation, access to all your workflows, and detailed reporting of every automation.',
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
