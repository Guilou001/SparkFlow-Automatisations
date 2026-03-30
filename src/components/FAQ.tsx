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
        q: 'Combien de temps faut-il pour mettre en place une automatisation ?',
        a: 'Les automatisations simples (1-2 workflows) sont opérationnelles en 2-3 semaines. Les projets plus complexes multi-départements prennent 4-8 semaines. Dès la semaine 1, vous recevez un audit complet avec une roadmap détaillée.',
      },
      {
        q: 'Est-ce que ça fonctionne avec mes outils existants ?',
        a: "Oui. Nous nous intégrons avec plus de 500 outils : CRM (HubSpot, Pipedrive, Salesforce), ERP, Google Workspace, Slack, outils comptables (QuickBooks, Xero), et bien plus. Si votre outil a une API, nous pouvons l'automatiser.",
      },
      {
        q: "Qu'est-ce qui vous différencie des autres agences d'automatisation ?",
        a: "Notre approche combine automatisation no-code (n8n, Make) et IA (Claude, GPT) pour des workflows intelligents qui s'adaptent. Nous ne vendons pas de templates génériques : chaque solution est conçue sur mesure pour vos processus spécifiques.",
      },
      {
        q: 'Dois-je avoir des compétences techniques ?',
        a: "Non. Nous gérons toute la partie technique : conception, développement, tests et déploiement. Nous formons ensuite votre équipe à utiliser les automatisations. Vous n'avez besoin d'aucune compétence en code.",
      },
      {
        q: 'Comment se passe le premier appel ?',
        a: "C'est un appel découverte gratuit de 30 minutes, sans engagement. Nous analysons ensemble vos processus actuels, identifions les opportunités d'automatisation et estimons le ROI potentiel.",
      },
      {
        q: "Et si l'automatisation ne fonctionne pas comme prévu ?",
        a: "Chaque automatisation passe par une phase de test rigoureuse avant le déploiement. Un point de validation est prévu à chaque étape. Si quelque chose ne correspond pas à vos attentes, nous ajustons sans frais supplémentaires.",
      },
    ],
  },
  EN: {
    title: 'Frequently asked questions',
    subtitle: 'Everything you need to know before getting started.',
    items: [
      {
        q: 'How long does it take to set up an automation?',
        a: 'Simple automations (1-2 workflows) are operational in 2-3 weeks. More complex multi-department projects take 4-8 weeks. From week 1, you receive a complete audit with a detailed roadmap.',
      },
      {
        q: 'Does it work with my existing tools?',
        a: 'Yes. We integrate with 500+ tools: CRM (HubSpot, Pipedrive, Salesforce), ERP, Google Workspace, Slack, accounting tools (QuickBooks, Xero), and more. If your tool has an API, we can automate it.',
      },
      {
        q: 'What makes you different from other automation agencies?',
        a: "Our approach combines no-code automation (n8n, Make) and AI (Claude, GPT) for intelligent, adaptive workflows. We don't sell generic templates: every solution is custom-designed for your specific processes.",
      },
      {
        q: 'Do I need technical skills?',
        a: "No. We handle all the technical aspects: design, development, testing, and deployment. We then train your team to use the automations. You don't need any coding skills.",
      },
      {
        q: 'How does the first call work?',
        a: "It's a free 30-minute discovery call with no commitment. We analyze your current processes together, identify automation opportunities, and estimate potential ROI.",
      },
      {
        q: "What if the automation doesn't work as expected?",
        a: 'Every automation goes through a rigorous testing phase before deployment. A validation checkpoint is scheduled at each stage. If something doesn\'t meet your expectations, we adjust at no additional cost.',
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
