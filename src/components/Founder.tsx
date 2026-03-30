import { Linkedin, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Lang } from '../App';

const guillaumePhoto = '/guillaume-vaudescal.webp';

const content = {
  FR: {
    title: "L'expert derrière vos automatisations",
    name: 'Guillaume Vaudescal',
    role: 'Fondateur de Sparkflow',
    bio: [
      'Après une maîtrise en économie et finance et une expérience en cabinet de consultation, Guillaume a trouvé sa passion au croisement de l\'optimisation des processus et de l\'intelligence artificielle.',
      'Spécialisé dans l\'automatisation sur mesure, il a aidé plusieurs entreprises à transformer leurs processus manuels en workflows automatisés et performants. Sa philosophie : une bonne automatisation va au-delà de la technique — il s\'agit de comprendre les besoins uniques de chaque client et d\'optimiser chaque étape de leurs opérations.',
    ],
    cta: 'Planifier un échange',
    email: 'vaudescal.guillaumepro@gmail.com',
  },
  EN: {
    title: 'The expert behind your automations',
    name: 'Guillaume Vaudescal',
    role: 'Founder of Sparkflow',
    bio: [
      'After a master\'s in economics and finance and consulting experience, Guillaume found his passion at the intersection of process optimization and artificial intelligence.',
      'Specialized in custom automation, he has helped multiple businesses transform their manual processes into automated, high-performance workflows. His philosophy: good automation goes beyond technology — it\'s about understanding each client\'s unique needs and optimizing every step of their operations.',
    ],
    cta: 'Schedule a call',
    email: 'vaudescal.guillaumepro@gmail.com',
  },
};

export default function Founder({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <section id="apropos" className="py-24 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-[380px_1fr] gap-12 lg:gap-16 items-center"
        >
          {/* Photo */}
          <div className="relative mx-auto lg:mx-0">
            <div className="w-[300px] h-[380px] md:w-[360px] md:h-[450px] rounded-2xl overflow-hidden border border-border">
              <img
                src={guillaumePhoto}
                alt="Guillaume Vaudescal, fondateur de Sparkflow, agence de generation de leads B2B au Quebec"
                className="w-full h-full object-cover object-top"
                loading="lazy"
                width={360}
                height={450}
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-8">
                {t.title}
              </h2>

              <div className="mb-5">
                <h3 className="text-xl font-bold">{t.name}</h3>
                <p className="text-spark font-semibold text-sm mt-1">{t.role}</p>
              </div>

              <div className="space-y-4 mb-8">
                {t.bio.map((paragraph, i) => (
                  <p key={i} className="text-text-muted text-sm leading-[1.8]">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-border">
                <a
                  href="#booking"
                  className="bg-spark hover:bg-spark-hover text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2 group"
                >
                  {t.cta}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href={`mailto:${t.email}`}
                  className="flex items-center gap-2 text-text-muted hover:text-spark transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" />
                  {t.email}
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 text-text-muted hover:text-[#0A66C2] transition-colors text-sm"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
