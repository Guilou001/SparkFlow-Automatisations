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
          "Dès le premier mois, nous avons signé notre premier contrat grâce aux leads générés. Guillaume a mis en place un pipeline incroyablement robuste et fiable.",
        author: 'Patrick B.',
        role: 'CEO, SaaS Tech',
        rating: 5,
      },
      {
        quote:
          "Une approche data-driven impressionnante. Notre délivrabilité était désastreuse, il l'a réparée et a généré 45 rendez-vous en 30 jours. Le ROI est indiscutable.",
        author: 'Sophie T.',
        role: 'VP Sales, Agency',
        rating: 5,
      },
      {
        quote:
          "Ce n'est pas qu'un outil d'envoi, c'est une vraie stratégie Go-To-Market. Les messages LinkedIn sont tellement bien ciblés qu'ils ne paraissent jamais automatisés.",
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
          'In the first month, we signed our first contract from the generated leads. Guillaume built an incredibly robust and reliable pipeline.',
        author: 'Patrick B.',
        role: 'CEO, SaaS Tech',
        rating: 5,
      },
      {
        quote:
          'An impressive data-driven approach. Our deliverability was disastrous, he fixed it and generated 45 meetings in 30 days. The ROI is undeniable.',
        author: 'Sophie T.',
        role: 'VP Sales, Agency',
        rating: 5,
      },
      {
        quote:
          "It's not just a sending tool, it's a real Go-To-Market strategy. The LinkedIn messages are so well-targeted they never feel automated.",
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
