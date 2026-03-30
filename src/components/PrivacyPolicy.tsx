import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import type { Lang } from '../App';

const content = {
  FR: {
    title: 'Politique de Confidentialité',
    lastUpdated: 'Dernière mise à jour : Mars 2025',
    sections: [
      {
        heading: '1. Introduction et responsable',
        text: 'Sparkflow, opéré par Guillaume Vaudescal depuis le Québec (Canada), s\'engage à protéger les renseignements personnels de ses utilisateurs conformément à la Loi sur la protection des renseignements personnels dans le secteur privé du Québec (Loi 25) et à la Loi sur la protection des renseignements personnels et les documents électroniques (LPRPDE/PIPEDA) du Canada.\n\nResponsable de la protection des renseignements personnels :\nGuillaume Vaudescal\nEmail : vaudescal.guillaumepro@gmail.com',
      },
      {
        heading: '2. Renseignements collectés',
        text: 'Nous collectons les renseignements suivants :\n\n• Renseignements de contact : nom, prénom, adresse courriel, numéro de téléphone, nom de l\'entreprise, poste occupé, fournis volontairement via nos formulaires de contact ou lors de la prise de rendez-vous.\n\n• Renseignements de navigation : adresse IP, type de navigateur, pages visitées, durée de visite, collectés automatiquement.\n\n• Renseignements de prospection : dans le cadre de nos services B2B, nous traitons des renseignements professionnels publiquement accessibles (profils LinkedIn publics, informations d\'entreprise publiques).',
      },
      {
        heading: '3. Finalités de la collecte',
        text: 'Vos renseignements sont utilisés pour :\n\n• Répondre à vos demandes de contact et de rendez-vous\n• Fournir nos services de prospection B2B\n• Améliorer notre site web et nos services\n• Envoyer des communications commerciales (uniquement avec votre consentement explicite)\n• Respecter nos obligations légales',
      },
      {
        heading: '4. Consentement',
        text: 'Conformément à la Loi 25, votre consentement est requis avant toute collecte de renseignements personnels. Ce consentement doit être libre, éclairé et donné à des fins spécifiques.\n\nVous pouvez retirer votre consentement à tout moment en nous contactant. Le retrait du consentement n\'affecte pas la légalité du traitement effectué avant le retrait.\n\nLes paramètres de confidentialité sont configurés au niveau de protection le plus élevé par défaut.',
      },
      {
        heading: '5. Durée de conservation',
        text: 'Vos renseignements personnels sont conservés uniquement pour la durée nécessaire aux finalités pour lesquelles ils ont été collectés :\n\n• Renseignements de contact : 3 ans à compter du dernier contact\n• Renseignements clients : durée du contrat + 5 ans (obligations comptables)\n• Renseignements de navigation : 13 mois maximum\n• Renseignements de prospection : 3 ans à compter de la collecte\n\nÀ l\'expiration de ces délais, les renseignements sont détruits de manière sécurisée.',
      },
      {
        heading: '6. Partage et transferts transfrontaliers',
        text: 'Vos renseignements ne sont jamais vendus à des tiers. Ils peuvent être communiqués à :\n\n• Nos sous-traitants techniques dans le cadre strict de la prestation de services :\n  - Vercel Inc. (hébergement, États-Unis)\n  - Cal.com (prise de rendez-vous)\n  - Outils d\'envoi de courriels et CRM\n\n• Les autorités compétentes en cas d\'obligation légale\n\nLorsque des renseignements sont transférés hors du Québec, nous nous assurons qu\'un niveau de protection adéquat est en place, conformément à l\'article 17 de la Loi 25. Tous nos sous-traitants sont soumis à des ententes de confidentialité.',
      },
      {
        heading: '7. Vos droits',
        text: 'Conformément à la Loi 25, vous disposez des droits suivants :\n\n• Droit d\'accès : obtenir une copie de vos renseignements personnels\n• Droit de rectification : corriger vos renseignements inexacts ou incomplets\n• Droit à l\'effacement : demander la suppression de vos renseignements lorsqu\'ils ne sont plus nécessaires\n• Droit à la portabilité : recevoir vos renseignements dans un format technologique structuré et couramment utilisé\n• Droit de retrait du consentement : retirer votre consentement à tout moment\n• Droit de désindexation : demander la cessation de la diffusion de vos renseignements\n\nNous répondons à toute demande dans un délai de 30 jours. Pour exercer ces droits, contactez-nous à : vaudescal.guillaumepro@gmail.com',
      },
      {
        heading: '8. Cookies et technologies de suivi',
        text: 'Notre site peut utiliser les technologies suivantes :\n\n• Cookies essentiels : nécessaires au bon fonctionnement du site (aucun consentement requis)\n• Cookies analytiques : pour mesurer la fréquentation du site (consentement requis)\n\nConformément à la Loi 25, les cookies non essentiels ne sont activés qu\'après avoir obtenu votre consentement explicite. Vous pouvez modifier vos préférences à tout moment.',
      },
      {
        heading: '9. Sécurité des renseignements',
        text: 'Nous mettons en oeuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos renseignements personnels :\n\n• Protocole HTTPS pour sécuriser les échanges\n• Accès restreint aux renseignements sur la base du besoin\n• Sous-traitants soumis à des obligations contractuelles de sécurité',
      },
      {
        heading: '10. Incidents de confidentialité',
        text: 'En cas d\'incident de confidentialité présentant un risque de préjudice sérieux, nous en aviserons la Commission d\'accès à l\'information du Québec (CAI) ainsi que les personnes concernées, conformément aux articles 3.5 et suivants de la Loi 25.\n\nNous maintenons un registre des incidents de confidentialité.',
      },
      {
        heading: '11. Modifications',
        text: 'Cette politique peut être modifiée à tout moment. La date de dernière mise à jour est indiquée en haut de cette page. Nous vous encourageons à consulter cette politique régulièrement.',
      },
      {
        heading: '12. Plainte et recours',
        text: 'Pour toute question ou plainte relative à la protection de vos renseignements personnels :\n\nGuillaume Vaudescal\nEmail : vaudescal.guillaumepro@gmail.com\nQuébec, Canada\n\nSi vous n\'êtes pas satisfait de notre réponse, vous pouvez adresser une plainte à la Commission d\'accès à l\'information du Québec (CAI) :\nwww.cai.gouv.qc.ca\nTéléphone : 1-888-528-7741',
      },
    ],
  },
  EN: {
    title: 'Privacy Policy',
    lastUpdated: 'Last updated: March 2025',
    sections: [
      {
        heading: '1. Introduction and Officer',
        text: 'Sparkflow, operated by Guillaume Vaudescal from Quebec (Canada), is committed to protecting the personal information of its users in accordance with Quebec\'s Act respecting the protection of personal information in the private sector (Law 25) and Canada\'s Personal Information Protection and Electronic Documents Act (PIPEDA).\n\nPersonal Information Officer:\nGuillaume Vaudescal\nEmail: vaudescal.guillaumepro@gmail.com',
      },
      {
        heading: '2. Information Collected',
        text: 'We collect the following personal information:\n\n• Contact information: name, email address, phone number, company name, position, provided voluntarily through our contact forms or when booking appointments.\n\n• Browsing information: IP address, browser type, pages visited, visit duration, collected automatically.\n\n• Prospecting information: as part of our B2B services, we process publicly available professional data (public LinkedIn profiles, public company information).',
      },
      {
        heading: '3. Purposes of Collection',
        text: 'Your information is used to:\n\n• Respond to your contact and appointment requests\n• Provide our B2B prospecting services\n• Improve our website and services\n• Send commercial communications (only with your explicit consent)\n• Comply with our legal obligations',
      },
      {
        heading: '4. Consent',
        text: 'In accordance with Law 25, your consent is required before any collection of personal information. This consent must be free, informed and given for specific purposes.\n\nYou may withdraw your consent at any time by contacting us. Withdrawal of consent does not affect the lawfulness of processing carried out before withdrawal.\n\nPrivacy settings are configured at the highest level of protection by default.',
      },
      {
        heading: '5. Data Retention',
        text: 'Your personal information is retained only for as long as necessary for the purposes for which it was collected:\n\n• Contact information: 3 years from the last contact\n• Client information: contract duration + 5 years (accounting obligations)\n• Browsing information: 13 months maximum\n• Prospecting information: 3 years from collection\n\nUpon expiry of these periods, information is securely destroyed.',
      },
      {
        heading: '6. Sharing and Cross-Border Transfers',
        text: 'Your information is never sold to third parties. It may be disclosed to:\n\n• Our technical subcontractors strictly within the scope of service delivery:\n  - Vercel Inc. (hosting, United States)\n  - Cal.com (appointment scheduling)\n  - Email sending and CRM tools\n\n• Competent authorities in case of legal obligation\n\nWhen information is transferred outside Quebec, we ensure adequate protection is in place, in accordance with section 17 of Law 25. All subcontractors are bound by confidentiality agreements.',
      },
      {
        heading: '7. Your Rights',
        text: 'Under Law 25, you have the following rights:\n\n• Right of access: obtain a copy of your personal information\n• Right of rectification: correct inaccurate or incomplete information\n• Right to erasure: request deletion of your information when no longer necessary\n• Right to portability: receive your information in a structured, commonly used technological format\n• Right to withdraw consent: withdraw your consent at any time\n• Right to de-indexation: request cessation of dissemination of your information\n\nWe respond to all requests within 30 days. To exercise these rights, contact us at: vaudescal.guillaumepro@gmail.com',
      },
      {
        heading: '8. Cookies and Tracking Technologies',
        text: 'Our site may use the following technologies:\n\n• Essential cookies: necessary for proper site functionality (no consent required)\n• Analytical cookies: to measure site traffic (consent required)\n\nIn accordance with Law 25, non-essential cookies are only activated after obtaining your explicit consent. You may change your preferences at any time.',
      },
      {
        heading: '9. Information Security',
        text: 'We implement appropriate technical and organizational security measures to protect your personal information:\n\n• HTTPS protocol to secure data exchanges\n• Restricted access to information on a need-to-know basis\n• Subcontractors bound by contractual security obligations',
      },
      {
        heading: '10. Confidentiality Incidents',
        text: 'In the event of a confidentiality incident presenting a risk of serious harm, we will notify the Commission d\'acces a l\'information du Quebec (CAI) and the affected individuals, in accordance with sections 3.5 and following of Law 25.\n\nWe maintain a register of confidentiality incidents.',
      },
      {
        heading: '11. Changes',
        text: 'This policy may be modified at any time. The date of the last update is indicated at the top of this page. We encourage you to review this policy regularly.',
      },
      {
        heading: '12. Complaints and Recourse',
        text: 'For any questions or complaints regarding the protection of your personal information:\n\nGuillaume Vaudescal\nEmail: vaudescal.guillaumepro@gmail.com\nQuebec, Canada\n\nIf you are not satisfied with our response, you may file a complaint with the Commission d\'acces a l\'information du Quebec (CAI):\nwww.cai.gouv.qc.ca\nPhone: 1-888-528-7741',
      },
    ],
  },
};

export default function PrivacyPolicy({ lang }: { lang: Lang }) {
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
            <Shield className="w-4 h-4 text-spark" />
            <span className="text-sm font-medium text-spark">{lang === 'FR' ? 'Confidentialité' : 'Privacy'}</span>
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
              transition={{ delay: idx * 0.04 }}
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
