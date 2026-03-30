import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Lang } from '../App';

const content = {
  FR: {
    title: 'Ce que disent nos clients',
    subtitle: 'Des résultats concrets, pas des promesses en l\'air.',
    items: [
      {
        quote:
          "Sparkflow a automatisé notre onboarding client de A à Z. Ce qui prenait 4 heures par nouveau client se fait maintenant en 15 minutes, automatiquement. L'impact sur notre productivité est énorme.",
        author: 'Patrick B.',
        role: 'CEO, SaaS Tech',
        rating: 5,
      },
      {
        quote:
          "Nous perdions 25 heures par semaine en tâches manuelles de reporting. Guillaume a mis en place des dashboards automatisés qui se mettent à jour en temps réel. Le ROI a été visible dès la première semaine.",
        author: 'Sophie T.',
        role: 'VP Operations, Agency',
        rating: 5,
      },
      {
        quote:
          "Ce n'est pas juste de l'automatisation technique, c'est une vraie compréhension de nos processus métier. Les workflows sont intelligents, fiables, et notre équipe les a adoptés immédiatement.",
        author: 'Marc L.',
        role: 'Fondateur, Cabinet de Conseil',
        rating: 5,
      },
    ],
  },
  EN: {
    title: 'What our clients say',
    subtitle: 'Real results, not empty promises.',
    items: [
      {
        quote:
          'Sparkflow automated our client onboarding from A to Z. What used to take 4 hours per new client now happens in 15 minutes, automatically. The impact on our productivity is huge.',
        author: 'Patrick B.',
        role: 'CEO, SaaS Tech',
        rating: 5,
      },
      {
        quote:
          'We were losing 25 hours per week on manual reporting tasks. Guillaume set up automated dashboards that update in real time. The ROI was visible from the first week.',
        author: 'Sophie T.',
        role: 'VP Operations, Agency',
        rating: 5,
      },
      {
        quote:
          "It's not just technical automation, it's a real understanding of our business processes. The workflows are smart, reliable, and our team adopted them immediately.",
        author: 'Marc L.',
        role: 'Founder, Consulting',
        rating: 5,
      },
    ],
  },
};

export default function Testimonials({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <section className="py-24 lg:py-32 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            {t.title}
          </h2>
          <p className="text-text-muted text-lg">{t.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {t.items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-white rounded-2xl p-7 border border-border hover:border-spark/20 transition-all flex flex-col"
            >
              {/* Rating */}
              <div className="flex items-center gap-1 mb-5">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-spark fill-spark" />
                ))}
                <span className="text-xs text-text-muted ml-1.5 font-medium">{item.rating}.0</span>
              </div>

              {/* Quote */}
              <p className="text-sm text-text leading-[1.8] mb-7 flex-grow">
                "{item.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-border">
                <div className="w-9 h-9 rounded-full bg-spark-light flex items-center justify-center font-bold text-spark text-sm">
                  {item.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{item.author}</h4>
                  <p className="text-text-muted text-xs">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
