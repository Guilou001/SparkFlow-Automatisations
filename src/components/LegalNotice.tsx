import { motion } from 'framer-motion';
import { Scale } from 'lucide-react';
import type { Lang } from '../App';

const content = {
  FR: {
    title: 'Mentions Légales',
    lastUpdated: 'Dernière mise à jour : 20 mars 2025',
    sections: [
      {
        heading: '1. Éditeur du site',
        text: 'Le site sparkflow-landing.vercel.app est édité par Guillaume Vaudescal, entrepreneur individuel, basé au Québec, Canada.\n\nEmail : vaudescal.guillaumepro@gmail.com\nDirecteur de la publication : Guillaume Vaudescal',
      },
      {
        heading: '2. Acceptation des conditions',
        text: 'L\'accès et l\'utilisation du site sparkflow-landing.vercel.app impliquent l\'acceptation pleine et entière des présentes mentions légales. Si vous n\'acceptez pas ces conditions, veuillez ne pas utiliser ce site.\n\nSparkflow se réserve le droit de modifier les présentes mentions légales à tout moment. Les modifications prennent effet dès leur publication sur le site.',
      },
      {
        heading: '3. Description des services',
        text: 'Sparkflow est une agence spécialisée en génération de leads B2B. Le site a pour objet de présenter les services offerts par l\'entreprise, de fournir des informations sur la prospection B2B et de permettre aux visiteurs de prendre contact.\n\nLes informations et contenus publiés sur le site (articles de blog, calculateur ROI, descriptions de services) sont fournis à titre informatif et ne constituent pas un engagement contractuel.',
      },
      {
        heading: '4. Responsable de la protection des renseignements personnels',
        text: 'Conformément à la Loi 25 sur la protection des renseignements personnels dans le secteur privé du Québec, la personne responsable de la protection des renseignements personnels est :\n\nGuillaume Vaudescal\nEmail : vaudescal.guillaumepro@gmail.com\n\nPour toute question ou demande relative à la protection de vos renseignements personnels, veuillez communiquer avec le responsable aux coordonnées ci-dessus.',
      },
      {
        heading: '5. Hébergement',
        text: 'Le site est hébergé par Vercel Inc.\nAdresse : 340 S Lemon Ave #4133, Walnut, CA 91789, USA\nSite web : https://vercel.com\n\nLes données peuvent être transférées et traitées aux États-Unis. Des mesures de protection appropriées sont en place conformément à la Loi 25.',
      },
      {
        heading: '6. Propriété intellectuelle',
        text: 'L\'ensemble des contenus présents sur le site Sparkflow (textes, images, graphismes, logo, icônes, logiciels, etc.) sont protégés par les lois canadiennes et internationales en vigueur sur la propriété intellectuelle, notamment la Loi sur le droit d\'auteur (L.R.C., 1985, ch. C-42).\n\nToute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sauf autorisation écrite préalable de Guillaume Vaudescal.',
      },
      {
        heading: '7. Limitation de responsabilité',
        text: 'Les informations contenues sur ce site sont fournies à titre informatif et sont mises à jour périodiquement. Elles peuvent toutefois contenir des inexactitudes ou des omissions.\n\nSparkflow ne pourra être tenu responsable des dommages directs ou indirects résultant de l\'accès au site ou de l\'utilisation des informations qui y sont présentées. L\'utilisateur reconnaît utiliser ces informations sous sa propre responsabilité.',
      },
      {
        heading: '8. Liens hypertextes',
        text: 'Le site Sparkflow peut contenir des liens vers des sites tiers. Sparkflow n\'exerce aucun contrôle sur le contenu de ces sites et décline toute responsabilité quant à leur contenu ou à leurs pratiques en matière de protection des renseignements personnels.',
      },
      {
        heading: '9. Langue',
        text: 'Conformément à la Charte de la langue française du Québec, le contenu de ce site est disponible en français. Une version anglaise est également proposée à titre de service.',
      },
      {
        heading: '10. Droit applicable et juridiction',
        text: 'Les présentes mentions légales sont régies par les lois applicables au Québec et les lois fédérales du Canada qui s\'y appliquent. Tout litige découlant de l\'utilisation du site sparkflow-landing.vercel.app sera soumis à la compétence exclusive des tribunaux du district judiciaire de Québec.',
      },
      {
        heading: '11. Contact',
        text: 'Pour toute question concernant le site ou les présentes mentions légales :\n\nGuillaume Vaudescal\nEmail : vaudescal.guillaumepro@gmail.com\nQuébec, Canada',
      },
    ],
  },
  EN: {
    title: 'Legal Notice',
    lastUpdated: 'Last updated: March 20, 2025',
    sections: [
      {
        heading: '1. Site Publisher',
        text: 'The website sparkflow-landing.vercel.app is published by Guillaume Vaudescal, sole proprietor, based in Quebec, Canada.\n\nEmail: vaudescal.guillaumepro@gmail.com\nPublication Director: Guillaume Vaudescal',
      },
      {
        heading: '2. Acceptance of Terms',
        text: 'Accessing and using the sparkflow-landing.vercel.app website implies full acceptance of these legal notices. If you do not accept these terms, please do not use this site.\n\nSparkflow reserves the right to modify these legal notices at any time. Changes take effect upon publication on the site.',
      },
      {
        heading: '3. Description of Services',
        text: 'Sparkflow is an agency specializing in B2B lead generation. The purpose of this site is to present the services offered by the company, provide information on B2B prospecting, and allow visitors to get in touch.\n\nInformation and content published on the site (blog articles, ROI calculator, service descriptions) are provided for informational purposes and do not constitute a contractual commitment.',
      },
      {
        heading: '4. Personal Information Officer',
        text: 'In accordance with Quebec\'s Law 25 (An Act respecting the protection of personal information in the private sector), the person responsible for the protection of personal information is:\n\nGuillaume Vaudescal\nEmail: vaudescal.guillaumepro@gmail.com\n\nFor any questions or requests regarding the protection of your personal information, please contact the officer at the above coordinates.',
      },
      {
        heading: '5. Hosting',
        text: 'The site is hosted by Vercel Inc.\nAddress: 340 S Lemon Ave #4133, Walnut, CA 91789, USA\nWebsite: https://vercel.com\n\nData may be transferred and processed in the United States. Appropriate protection measures are in place in accordance with Law 25.',
      },
      {
        heading: '6. Intellectual Property',
        text: 'All content on the Sparkflow website (texts, images, graphics, logos, icons, software, etc.) is protected by Canadian and international intellectual property laws, including the Copyright Act (R.S.C., 1985, c. C-42).\n\nAny reproduction, representation, modification, publication, or adaptation of all or part of the site elements, by any means or process, is prohibited without prior written authorization from Guillaume Vaudescal.',
      },
      {
        heading: '7. Limitation of Liability',
        text: 'The information contained on this site is provided for informational purposes and is periodically updated. It may nevertheless contain inaccuracies or omissions.\n\nSparkflow cannot be held responsible for direct or indirect damages resulting from accessing the site or using the information presented therein. The user acknowledges using this information at their own risk.',
      },
      {
        heading: '8. Hyperlinks',
        text: 'The Sparkflow site may contain links to third-party websites. Sparkflow exercises no control over the content of these sites and disclaims any responsibility for their content or their personal information protection practices.',
      },
      {
        heading: '9. Language',
        text: 'In accordance with Quebec\'s Charter of the French Language, the content of this site is available in French. An English version is also provided as a courtesy.',
      },
      {
        heading: '10. Applicable Law and Jurisdiction',
        text: 'These legal notices are governed by the laws applicable in Quebec and the federal laws of Canada applicable therein. Any dispute arising from the use of the sparkflow-landing.vercel.app website shall be submitted to the exclusive jurisdiction of the courts of the judicial district of Quebec.',
      },
      {
        heading: '11. Contact',
        text: 'For any questions regarding the site or these legal notices:\n\nGuillaume Vaudescal\nEmail: vaudescal.guillaumepro@gmail.com\nQuebec, Canada',
      },
    ],
  },
};

export default function LegalNotice({ lang }: { lang: Lang }) {
  const t = content[lang];

  return (
    <section className="py-24 lg:py-32 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-spark-light border border-spark/20 mb-6">
            <Scale className="w-4 h-4 text-spark" />
            <span className="text-sm font-medium text-spark">{lang === 'FR' ? 'Juridique' : 'Legal'}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-2">
            {t.title}
          </h1>
          <p className="text-text-muted text-sm">{t.lastUpdated}</p>
        </motion.div>

        <div className="space-y-10">
          {t.sections.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <h2 className="text-xl font-bold text-text mb-3">{section.heading}</h2>
              <div className="text-text-muted text-sm leading-relaxed whitespace-pre-line">
                {section.text}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
