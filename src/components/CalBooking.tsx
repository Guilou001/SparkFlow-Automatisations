import { motion } from 'framer-motion';
import type { Lang } from '../App';

const content = {
  FR: {
    title: 'Réservez votre appel découverte',
    subtitle:
      'Choisissez un créneau qui vous convient. En 30 minutes, nous analysons ensemble vos processus et identifions les automatisations à fort impact pour votre entreprise.',
  },
  EN: {
    title: 'Book your discovery call',
    subtitle:
      'Choose a time that suits you. In 30 minutes, we\'ll analyze your processes together and identify high-impact automations for your business.',
  },
};

export default function CalBooking({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <section id="booking" className="py-24 lg:py-32 px-6 bg-surface">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            {t.title}
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">{t.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex items-center justify-center rounded-2xl overflow-hidden border border-border bg-white shadow-sm"
        >
          <div className="w-full max-w-3xl mx-auto">
            <iframe
              src={`https://cal.com/guillaume-vaudescal-djxmnj?embed=true&layout=month_view&theme=light&lang=${lang === 'FR' ? 'fr' : 'en'}`}
              title={lang === 'FR' ? 'Calendrier de reservation' : 'Booking calendar'}
              className="w-full border-0"
              style={{ height: '680px', minHeight: '680px' }}
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
