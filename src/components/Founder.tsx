import { Linkedin, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Lang } from '../App';

const guillaumePhoto = '/guillaume-vaudescal.webp';

const content = {
  FR: {
    title: "L'expert derrière votre croissance",
    name: 'Guillaume Vaudescal',
    role: 'Fondateur de Sparkflow',
    bio: [
      'Après une maîtrise en économie et finance et une expérience en cabinet de consultation, Guillaume a trouvé sa passion au croisement de l\'analyse de marché et de la stratégie de développement commercial.',
      'Spécialisé dans la génération de leads, il a aidé plusieurs entreprises à augmenter significativement leurs revenus grâce à des systèmes automatisés et performants. Sa philosophie : un bon accompagnement va au-delà des outils : il s\'agit de comprendre les besoins uniques de chaque client et d\'optimiser chaque étape du processus de prospection.',
    ],
    cta: 'Planifier un échange',
    email: 'vaudescal.guillaumepro@gmail.com',
  },
  EN: {
    title: 'The expert behind your growth',
    name: 'Guillaume Vaudescal',
    role: 'Founder of Sparkflow',
    bio: [
      'After earning a master\'s degree in Economics & Finance and working at a major consulting firm, Guillaume found his passion at the intersection of market analysis and business development strategy.',
      'Specializing in lead generation, he has helped multiple companies significantly increase their revenue through automated, high-performance systems. His philosophy: great support goes beyond tools — it\'s about understanding each client\'s unique needs and optimizing every step of the prospecting process.',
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
