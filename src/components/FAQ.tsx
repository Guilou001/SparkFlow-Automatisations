import { useState, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Lang } from '../App';

const content = {
  FR: {
    title: 'Questions fréquentes',
    subtitle: 'Tout ce que vous devez savoir avant de commencer.',
    items: [
      {
        q: 'Combien de temps faut-il pour voir les premiers résultats ?',
        a: 'Les premières campagnes sont lancées sous 2 à 3 semaines après le diagnostic initial. Les premiers rendez-vous qualifiés arrivent généralement dans le premier mois. La phase de scaling intervient à partir du mois 2.',
      },
      {
        q: 'Est-ce que ça fonctionne dans mon secteur ?',
        a: "Notre méthode s'adapte à tous les secteurs B2B : SaaS, conseil, agences, services financiers, industrie, recrutement... L'audit initial nous permet d'adapter notre approche à votre marché spécifique et à votre ICP.",
      },
      {
        q: "Quelle est la différence avec une agence classique ?",
        a: "Nous ne vendons pas de leads froids depuis une base de données. Nous construisons un système sur mesure qui cible vos prospects idéaux avec des messages hyper-personnalisés, et nous optimisons en continu via l'A/B testing et l'analyse des données.",
      },
      {
        q: 'Dois-je gérer les outils moi-même ?',
        a: "Non. Nous gérons l'intégralité de la configuration technique : domaines, boîtes mail, séquences d'emails, copywriting, automatisations et monitoring. Vous n'avez qu'à prendre les rendez-vous qualifiés qui arrivent dans votre agenda.",
      },
      {
        q: 'Comment se passe le premier échange ?',
        a: "On commence par un appel découverte gratuit de 30 minutes. On analyse votre marché, votre ICP et vos objectifs pour déterminer si notre approche est la bonne pour vous. Aucun engagement, juste une discussion stratégique pour voir si on peut travailler ensemble.",
      },
      {
        q: 'Et si les résultats ne sont pas au rendez-vous ?',
        a: "Notre approche en deux phases (Laboratoire puis Automatisation) est conçue pour minimiser les risques. La phase Laboratoire permet de tester et valider les hypothèses avant de passer au scaling. Un Go/NoGo formel est prévu avant chaque étape.",
      },
    ],
  },
  EN: {
    title: 'Frequently asked questions',
    subtitle: 'Everything you need to know before getting started.',
    items: [
      {
        q: 'How long before I see results?',
        a: 'First campaigns launch within 2-3 weeks after the initial diagnostic. First qualified meetings typically arrive within the first month. Scaling begins from month 2 onward.',
      },
      {
        q: 'Does this work in my industry?',
        a: 'Our method adapts to all B2B sectors: SaaS, consulting, agencies, financial services, manufacturing, recruiting... The initial audit lets us tailor our approach to your specific market and ICP.',
      },
      {
        q: "What's different from a typical agency?",
        a: "We don't sell cold leads from a database. We build a custom system targeting your ideal prospects with hyper-personalized messages, continuously optimized through A/B testing and data analysis.",
      },
      {
        q: 'Do I need to manage the tools myself?',
        a: "No. We handle all technical configuration: domains, mailboxes, email sequences, copywriting, automations, and monitoring. You just need to take the qualified meetings that land in your calendar.",
      },
      {
        q: 'How does the first call work?',
        a: 'We start with a free 30-minute discovery call. We analyze your market, your ICP and your goals to determine if our approach is the right fit. No commitment, just a strategic conversation to see if we can work together.',
      },
      {
        q: "What if results don't meet expectations?",
        a: 'Our two-phase approach (Laboratory then Automation) is designed to minimize risk. The Laboratory phase tests and validates hypotheses before scaling. A formal Go/NoGo review is built into each stage.',
      },
    ],
  },
};

export default function FAQ({ lang }: { lang: Lang }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = content[lang];

  // Inject FAQPage JSON-LD for rich snippets (always French to match html lang="fr")
  useEffect(() => {
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.FR.items.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'faq-schema';
    script.textContent = JSON.stringify(faqSchema);
    document.getElementById('faq-schema')?.remove();
    document.head.appendChild(script);
    return () => { document.getElementById('faq-schema')?.remove(); };
  }, []);

  return (
    <section id="faq" className="py-24 lg:py-32 px-6">
      <div className="max-w-3xl mx-auto">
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

        <div className="space-y-2">
          {t.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                className={`rounded-xl border transition-colors ${
                  isOpen ? 'border-spark/20 bg-spark-light/40' : 'border-border bg-white'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                >
                  <span className={`font-semibold text-sm ${isOpen ? 'text-spark' : 'text-text'}`}>
                    {item.q}
                  </span>
                  <div
                    className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                      isOpen ? 'bg-spark text-white' : 'bg-surface text-text-muted'
                    }`}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-text-muted text-sm leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
