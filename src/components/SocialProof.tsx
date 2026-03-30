import Marquee from 'react-fast-marquee';
import type { Lang } from '../App';

const companies = [
  'TechVision',
  'Nexus Digital',
  'DataFlow Systems',
  'CyberShield',
  'ScaleUp Pro',
  'CloudPeak',
  'Synapse AI',
  'BlueWave Corp',
  'Quantum Labs',
  'Vertex Solutions',
];

const label = {
  FR: 'Plus de 30 leaders de la vente nous font confiance',
  EN: 'Trusted by 30+ sales leaders',
};

export default function SocialProof({ lang }: { lang: Lang }) {
  return (
    <section className="py-10 border-y border-border bg-white">
      <p className="text-center text-xs font-semibold text-text-muted uppercase tracking-[0.15em] mb-7">
        {label[lang]}
      </p>
      <Marquee speed={35} gradient gradientColor="transparent" gradientWidth={80} pauseOnHover>
        {companies.map((name) => (
          <span
            key={name}
            className="mx-10 text-xl font-bold text-text/12 hover:text-text/25 transition-colors select-none whitespace-nowrap tracking-tight"
          >
            {name}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
