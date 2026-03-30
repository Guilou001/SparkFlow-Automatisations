import { useState } from 'react';
import { X, ArrowRight, CheckCircle2, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Lang } from '../App';

const tools = [
  { name: 'n8n', logo: '/logo-n8n.png', desc: { FR: 'Orchestration de workflows', EN: 'Workflow orchestration' } },
  { name: 'Make', logo: '/logo-make.png', desc: { FR: 'Automatisation no-code', EN: 'No-code automation' } },
  { name: 'Claude AI', logo: '/logo-claude.webp', desc: { FR: 'Intelligence artificielle', EN: 'Artificial intelligence' } },
  { name: 'Zapier', logo: '/logo-zapier.png', desc: { FR: 'Intégrations 500+ outils', EN: '500+ tool integrations' } },
];

type Category = 'all' | 'marketing' | 'sales' | 'hr' | 'finance' | 'legal' | 'operations';

interface CaseStudy {
  title: string;
  tagline: string;
  challenge: string;
  tools: string[];
  result: string;
  resultSub: string;
  roadmap: { step: string; detail: string }[];
  timeline: string;
  category: Category;
}

const toolLogos: Record<string, string> = {
  'n8n': '/logo-n8n.png',
  'Make': '/logo-make.png',
  'Claude AI': '/logo-claude.webp',
  'Zapier': '/logo-zapier.png',
  'HubSpot': '/logo-hubspot.png',
  'Google Workspace': '/logo-google-workspace.png',
  'Slack': '/logo-slack.png',
  'Mindee OCR': '/logo-mindee.png',
  'QuickBooks': '/logo-quickbooks.png',
  'Google Drive': '/logo-google-drive.png',
  'Calendly': '/logo-calendly.png',
  'Airtable': '/logo-airtable.png',
  'Buffer': '/logo-buffer.png',
  'Notion': '/logo-notion.png',
  'Pipedrive': '/logo-pipedrive.png',
  'Mailchimp': '/logo-mailchimp.png',
  'Shopify API': '/logo-shopify.png',
  'Amazon API': '/logo-amazon.png',
  'Lemlist': '/logo-lemlist.png',
  'Apollo.io': '/logo-apollo.png',
};

const categoryColors: Record<Category, string> = {
  all: '#3B82F6',
  marketing: '#F97316',
  sales: '#10B981',
  hr: '#8B5CF6',
  finance: '#EAB308',
  legal: '#6366F1',
  operations: '#64748B',
};

const categoryEmojis: Record<Category, string> = {
  all: '✨',
  marketing: '📊',
  sales: '💼',
  hr: '👥',
  finance: '💰',
  legal: '📚',
  operations: '⚙️',
};

const categories = {
  FR: [
    { id: 'all' as Category, label: 'Tous' },
    { id: 'sales' as Category, label: 'Ventes' },
    { id: 'marketing' as Category, label: 'Marketing' },
    { id: 'hr' as Category, label: 'RH' },
    { id: 'finance' as Category, label: 'Finance' },
    { id: 'legal' as Category, label: 'Juridique' },
    { id: 'operations' as Category, label: 'Opérations' },
  ],
  EN: [
    { id: 'all' as Category, label: 'All' },
    { id: 'sales' as Category, label: 'Sales' },
    { id: 'marketing' as Category, label: 'Marketing' },
    { id: 'hr' as Category, label: 'HR' },
    { id: 'finance' as Category, label: 'Finance' },
    { id: 'legal' as Category, label: 'Legal' },
    { id: 'operations' as Category, label: 'Operations' },
  ],
};

const projects: Record<Lang, CaseStudy[]> = {
  FR: [
    // SALES — GÉNÉRATION DE LEADS B2B
    {
      category: 'sales',
      title: 'Système complet de génération de leads B2B',
      tagline: 'Un pipeline de prospection automatisé de A à Z : du ciblage ICP aux rendez-vous qualifiés dans votre agenda',
      challenge: 'Une agence de conseil B2B dépendait entièrement du bouche-à-oreille et du réseau personnel pour trouver des clients. Sans pipeline de prospection structuré, le flux de nouveaux clients était imprévisible — certains mois à plein, d\'autres à vide. L\'équipe commerciale passait 20h/semaine en prospection manuelle sur LinkedIn avec un taux de réponse inférieur à 2%.',
      tools: ['n8n', 'Lemlist', 'Apollo.io', 'Claude AI'],
      result: '42 rendez-vous qualifiés en 60 jours',
      resultSub: '32% de taux de réponse (vs 2% avant), pipeline de 240K€ généré',
      roadmap: [
        { step: 'Le Laboratoire — Audit & Infrastructure (Sem. 1-2)', detail: 'Diagnostic approfondi de votre ICP (Ideal Customer Profile) et de votre marché cible. Configuration de l\'infrastructure d\'envoi : domaines dédiés, SPF/DKIM/DMARC, warm-up progressif des adresses email. Rédaction de séquences multicanales copywritées et personnalisées par l\'IA.' },
        { step: 'L\'Activation — Warm-up & Lancement (Sem. 3-4)', detail: 'Warm-up progressif des domaines d\'envoi pour maximiser la délivrabilité. Construction de listes de prospects ultra-ciblés via Apollo.io avec enrichissement IA. Lancement des premières campagnes sur une audience restreinte pour valider les hypothèses.' },
        { step: 'Le Scaling — Volume & Optimisation (Sem. 5-7)', detail: 'Montée en puissance progressive du volume d\'envoi. Split testing continu des séquences (objets, copywriting, timing). Identification et duplication des séquences gagnantes. Ajout du canal LinkedIn pour une approche multicanale coordonnée.' },
        { step: 'Le Closing — Rendez-vous & Conversion (Sem. 8+)', detail: 'Les rendez-vous qualifiés arrivent directement dans votre agenda. Reporting hebdomadaire avec métriques détaillées (taux d\'ouverture, réponse, booking). Optimisation continue basée sur les retours terrain et les taux de closing.' },
      ],
      timeline: '10 jours de setup initial, premiers rendez-vous dès la semaine 3, montée en puissance sur 60 jours',
    },

    // OPERATIONS — ONBOARDING CLIENT
    {
      category: 'operations',
      title: 'Automatisation onboarding client pour agence marketing',
      tagline: 'Chaque nouveau client intégré automatiquement en 15 min au lieu de 4h : comptes créés, accès configurés, équipe notifiée',
      challenge: 'Une agence marketing en croissance rapide perdait 4 heures par nouveau client. Le processus était entièrement manuel : création des comptes dans le CRM, envoi des emails de bienvenue, configuration des accès aux outils de reporting, assignation des tâches à l\'équipe projet. Avec 8-10 nouveaux clients par mois, c\'était l\'équivalent d\'un mi-temps entier consacré à l\'admin.',
      tools: ['n8n', 'HubSpot', 'Google Workspace', 'Slack'],
      result: '-93% de temps d\'onboarding',
      resultSub: '4h → 15 min par client, 0 oubli d\'étape',
      roadmap: [
        { step: 'Audit du parcours d\'intégration', detail: 'Cartographie complète des 23 étapes manuelles de l\'onboarding : de la signature du contrat à la première réunion de kickoff. Identification des tâches automatisables et des points de friction.' },
        { step: 'Design du workflow orchestré', detail: 'Conception d\'un workflow n8n qui se déclenche automatiquement à la signature du contrat dans HubSpot. Chaque étape (création de dossier, envoi d\'emails, notifications Slack) est chaînée avec des conditions et validations.' },
        { step: 'Intégration multi-outils', detail: 'Connexion de HubSpot (CRM), Google Workspace (dossiers Drive, accès Sheets), et Slack (notifications d\'équipe, canal client dédié). Configuration des templates d\'emails personnalisés avec variables dynamiques.' },
        { step: 'Tests pilotes et déploiement', detail: 'Tests avec 3 clients pilotes pour valider chaque étape du workflow. Ajustements des timings et conditions. Formation de l\'équipe à la supervision du processus automatisé.' },
      ],
      timeline: '2 semaines de setup, résultats immédiats dès le premier client',
    },

    // FINANCE — TRAITEMENT FACTURES
    {
      category: 'finance',
      title: 'Traitement automatisé des factures pour cabinet comptable',
      tagline: 'Les factures sont extraites, classées et saisies automatiquement — de 6€ à 1,80€ par facture avec 40x moins d\'erreurs',
      challenge: 'Un cabinet comptable gérant 15 PME traitait manuellement 200+ factures par mois. Chaque facture nécessitait : ouverture du PDF, saisie des données dans QuickBooks, classement dans le bon dossier, rapprochement bancaire. Le taux d\'erreur de saisie atteignait 8%, générant des corrections chronophages et des tensions avec les clients.',
      tools: ['n8n', 'Mindee OCR', 'QuickBooks', 'Google Drive'],
      result: '-70% du coût par facture',
      resultSub: '6€ → 1,80€/facture, taux d\'erreur de 8% à 0,2%',
      roadmap: [
        { step: 'Analyse du flux de facturation', detail: 'Cartographie du processus de réception (email, scan, upload), saisie et validation. Identification des types de factures (fournisseurs récurrents vs ponctuels) et des règles de classification.' },
        { step: 'Configuration OCR et extraction IA', detail: 'Déploiement de Mindee OCR pour extraire automatiquement : fournisseur, montant HT/TTC, TVA, date, numéro de facture. Entraînement du modèle sur les formats de factures les plus fréquents.' },
        { step: 'Automatisation comptable', detail: 'Connexion directe avec QuickBooks : saisie automatique des écritures, affectation aux bons comptes, classement des PDFs dans Google Drive par client et par mois. Alertes automatiques pour les factures nécessitant une validation humaine.' },
        { step: 'Validation progressive et monitoring', detail: 'Déploiement par lots de 50 factures avec vérification humaine. Ajustement des règles d\'extraction. Mise en place d\'un dashboard de monitoring avec taux de précision en temps réel.' },
      ],
      timeline: '3 semaines de setup, ROI dès le mois 1',
    },

    // HR — RECRUTEMENT
    {
      category: 'hr',
      title: 'Système de recrutement automatisé pour startup',
      tagline: 'L\'IA pré-qualifie les candidats, planifie les entretiens et met à jour votre ATS — votre équipe RH ne gère que les entretiens finaux',
      challenge: 'Une startup tech en série A recevait 500+ candidatures par mois sur 12 postes ouverts. L\'équipe RH de 2 personnes passait 30h/semaine à trier les CVs, répondre aux candidats et coordonner les plannings d\'entretien. Le délai moyen d\'embauche était de 45 jours, faisant perdre des candidats de qualité à des concurrents plus rapides.',
      tools: ['n8n', 'Claude AI', 'Calendly', 'Airtable'],
      result: '-80% du temps de screening',
      resultSub: '30h → 6h/semaine, délai d\'embauche de 45 à 22 jours',
      roadmap: [
        { step: 'Cartographie du processus de recrutement', detail: 'Analyse du flux complet : sources de candidatures (Indeed, LinkedIn, site carrière), critères de sélection par poste, étapes d\'entretien, et points de perte. Identification des tâches répétitives : tri de CVs, emails de réponse, relances de planification.' },
        { step: 'Scoring IA des candidatures', detail: 'Configuration de Claude AI pour analyser chaque candidature selon des critères pondérés : compétences techniques, expérience pertinente, adéquation culturelle. Score de 0 à 100 avec justification détaillée. Les candidats >70 passent automatiquement à l\'étape suivante.' },
        { step: 'Automatisation du parcours candidat', detail: 'Emails de confirmation automatiques, prise de RDV via Calendly avec créneaux pré-définis par type d\'entretien, rappels J-1 et J-0. Mise à jour automatique du statut dans Airtable à chaque étape.' },
        { step: 'Dashboards et formation RH', detail: 'Tableaux de bord Airtable en temps réel : pipeline par poste, taux de conversion par étape, temps moyen par phase. Formation de l\'équipe RH au nouveau workflow et aux ajustements des critères de scoring.' },
      ],
      timeline: '3 semaines de setup, résultats dès la semaine 4',
    },

    // MARKETING — CONTENU
    {
      category: 'marketing',
      title: 'Pipeline de contenu automatisé pour coach business',
      tagline: 'Un brief de 5 min génère articles, posts sociaux et newsletters — publié automatiquement sur tous vos canaux',
      challenge: 'Un coach business avec 15K abonnés LinkedIn passait 15h/semaine à créer du contenu : rédaction d\'articles de blog, adaptation pour les réseaux sociaux, préparation de la newsletter hebdomadaire. La qualité était bonne mais la fréquence irrégulière — 2 posts/semaine au lieu des 5 recommandés. Résultat : une visibilité plafonnée et des opportunités manquées.',
      tools: ['Make', 'Claude AI', 'Buffer', 'Notion'],
      result: '-75% du temps de création',
      resultSub: '15h → 3h/semaine, publication x3 (de 2 à 6 posts/semaine)',
      roadmap: [
        { step: 'Audit de la stratégie de contenu', detail: 'Analyse des 50 meilleurs posts (engagement, conversions), identification des piliers de contenu, des formats performants et du ton de voix unique. Création d\'un guide de style IA calibré sur la voix du client.' },
        { step: 'Pipeline de génération IA', detail: 'Configuration de Claude AI avec des prompts optimisés pour chaque format : article long (1500 mots), post LinkedIn (hook + valeur + CTA), thread Twitter, newsletter. Le client entre un brief de 5 min dans Notion, l\'IA génère les brouillons en 3 formats.' },
        { step: 'Distribution multicanale automatisée', detail: 'Workflows Make qui détectent les contenus validés dans Notion et les publient automatiquement via Buffer : LinkedIn (lundi/mercredi/vendredi), newsletter (mardi), blog (jeudi). Hashtags et visuels suggérés par l\'IA.' },
        { step: 'Optimisation et apprentissage', detail: 'Analyse hebdomadaire automatique des performances par format et sujet. Ajustement des prompts IA basé sur les posts à meilleur engagement. Tests A/B de hooks et formats.' },
      ],
      timeline: '2 semaines de setup, premiers contenus publiés dès la semaine 3',
    },

    // SALES — CRM & SCORING
    {
      category: 'sales',
      title: 'CRM et scoring de leads automatisé pour SaaS B2B',
      tagline: 'Chaque lead est analysé et scoré par l\'IA en 2 min — votre équipe commerciale ne contacte que les prospects les plus chauds',
      challenge: 'Une SaaS B2B (ARR 500K€) recevait 300+ leads par mois via son site web, les webinaires et le contenu. Mais l\'équipe commerciale de 4 personnes traitait tous les leads de la même façon, perdant un temps précieux sur des leads non qualifiés. Taux de conversion global : 2%. Les leads chauds attendaient parfois 48h avant d\'être contactés, laissant la porte ouverte aux concurrents.',
      tools: ['n8n', 'HubSpot', 'Claude AI', 'Slack'],
      result: '+180% de taux de conversion',
      resultSub: '2% → 5,6%, temps de réponse de 48h à 12 min',
      roadmap: [
        { step: 'Modèle de qualification', detail: 'Analyse des 100 meilleurs clients existants pour identifier les signaux d\'achat : taille d\'entreprise, secteur, comportement sur le site (pages visitées, temps passé), source d\'acquisition. Création d\'un modèle de scoring pondéré sur 100 points.' },
        { step: 'Scoring IA en temps réel', detail: 'Workflow n8n déclenché à chaque nouveau lead : enrichissement des données via l\'API HubSpot, analyse du profil et du comportement par Claude AI, attribution d\'un score et d\'un segment (Chaud/Tiède/Froid) en moins de 2 minutes.' },
        { step: 'Routing et actions automatiques', detail: 'Leads Chauds (>70) : alerte Slack immédiate au commercial assigné + email de prise de contact envoyé automatiquement. Leads Tièdes (40-70) : séquence de nurturing email. Leads Froids (<40) : ajoutés à la newsletter, relancés dans 30 jours.' },
        { step: 'Boucle d\'optimisation', detail: 'Dashboard de suivi du pipeline par score, taux de conversion par segment, et feedback commercial. A/B testing des seuils de scoring et des séquences. Recalibrage mensuel du modèle IA basé sur les deals gagnés vs perdus.' },
      ],
      timeline: '3 semaines de setup, premiers résultats dès le mois 1',
    },

    // OPERATIONS — SYNC E-COMMERCE
    {
      category: 'operations',
      title: 'Synchronisation multi-plateformes pour e-commerce',
      tagline: 'Stock, prix et commandes synchronisés en temps réel entre Shopify, Amazon et votre site — zéro survente, zéro saisie manuelle',
      challenge: 'Un e-commerce multi-canal vendant sur Shopify, Amazon et son propre site faisait face à un cauchemar logistique : 15% de survente (commandes impossibles à honorer), 3h par jour de mise à jour manuelle des stocks, et des incohérences de prix entre les plateformes qui érodaient les marges. Le dernier incident : 47 commandes annulées en une semaine de Black Friday.',
      tools: ['n8n', 'Shopify API', 'Amazon API', 'Airtable'],
      result: '0% de survente',
      resultSub: '15% → 0% d\'erreurs stock, 3h/jour économisées, +12% de marge',
      roadmap: [
        { step: 'Audit des flux de données', detail: 'Cartographie des 3 plateformes : fréquence de mise à jour des stocks, format des données produits, règles de pricing par canal, gestion des retours. Identification des 47 points de désynchronisation potentiels.' },
        { step: 'Architecture centralisée', detail: 'Mise en place d\'Airtable comme source unique de vérité (Single Source of Truth) pour le catalogue produit. Chaque modification dans Airtable déclenche la synchronisation vers toutes les plateformes en temps réel.' },
        { step: 'Connecteurs API bidirectionnels', detail: 'Workflows n8n pour synchroniser les stocks dans les deux sens : une vente sur Shopify décrémente le stock sur Amazon et inversement. Synchronisation des prix avec règles par canal (marge Amazon différente de Shopify). Gestion automatique des retours.' },
        { step: 'Monitoring et alertes', detail: 'Dashboard temps réel avec état des stocks par plateforme, alertes automatiques en cas de stock bas (<5 unités), rapport quotidien de synchronisation. Alerte immédiate si une désynchronisation est détectée.' },
      ],
      timeline: '4 semaines de setup, résultats immédiats',
    },

    // SALES — NURTURING
    {
      category: 'sales',
      title: 'Relance et nurturing automatisé pour cabinet de conseil',
      tagline: 'Chaque prospect reçoit la bonne relance au bon moment — personnalisée par l\'IA, sans aucune action manuelle',
      challenge: 'Un cabinet de conseil en stratégie avec un panier moyen de 15K€ perdait 40% de ses prospects qualifiés par manque de suivi. Après un premier échange prometteur, les relances étaient aléatoires : parfois trop tôt, parfois trop tard, souvent oubliées. L\'équipe passait 10h/semaine à rédiger des emails de relance génériques. Le cycle de vente moyen de 3 mois rendait le suivi manuel quasi impossible.',
      tools: ['Make', 'Pipedrive', 'Claude AI', 'Mailchimp'],
      result: '+65% de taux de conversion prospect→client',
      resultSub: 'Relance 100% automatique, cycle de vente réduit de 3 à 2 mois',
      roadmap: [
        { step: 'Analyse du pipeline de vente', detail: 'Cartographie du funnel complet : 7 étapes de "Premier contact" à "Signature". Analyse des 50 derniers deals (gagnés et perdus) pour identifier les moments critiques de perte et les délais de relance optimaux par étape.' },
        { step: 'Séquences de nurturing segmentées', detail: 'Création de 5 séquences email adaptées à chaque étape du funnel et au secteur du prospect. Contenu mixte : études de cas pertinentes, articles de thought leadership, témoignages clients du même secteur, invitations à des webinaires.' },
        { step: 'Personnalisation IA dynamique', detail: 'Claude AI adapte chaque email au contexte du prospect : références à leur dernière conversation, actualités de leur entreprise, problématiques spécifiques à leur secteur. Chaque message semble écrit à la main par le consultant.' },
        { step: 'Déploiement et optimisation A/B', detail: 'Lancement progressif par segment. Tests A/B sur les objets, les timings de relance et le contenu. Dashboard Pipedrive enrichi avec le score d\'engagement par prospect et les recommandations de prochaine action.' },
      ],
      timeline: '2 semaines de setup, premiers résultats dès le mois 1',
    },

    // OPERATIONS — GESTION AVIS CLIENTS
    {
      category: 'operations',
      title: 'Automatisation de la gestion des avis clients pour réseau de restaurants',
      tagline: 'Chaque client satisfait est sollicité au bon moment — les avis positifs arrivent sur Google, les négatifs sont traités en interne avant publication',
      challenge: 'Un réseau de 5 restaurants avec une note Google moyenne de 3.8/5 perdait des clients face à des concurrents mieux notés. Les demandes d\'avis étaient manuelles et sporadiques, et les avis négatifs restaient sans réponse pendant des jours, aggravant l\'image en ligne.',
      tools: ['n8n', 'HubSpot', 'Google Workspace', 'Slack'],
      result: '3.8 → 4.6/5 sur Google en 3 mois',
      resultSub: '+180% d\'avis positifs, temps de réponse négatif < 2h',
      roadmap: [
        { step: 'Analyse du parcours de satisfaction', detail: 'Étude du cycle client : réservation → visite → post-visite. Identification du moment optimal pour solliciter un avis (2h après la visite). Analyse des motifs récurrents dans les avis négatifs existants.' },
        { step: 'Workflow de sollicitation intelligent', detail: 'Déclenchement automatique post-visite : SMS/email personnalisé avec le prénom du client. Question de satisfaction préalable : si positif → redirection vers Google/TripAdvisor ; si négatif → formulaire interne avec alerte au manager.' },
        { step: 'Gestion des avis négatifs', detail: 'Alerte Slack immédiate au manager du restaurant concerné. Template de réponse généré par l\'IA et adapté au contexte. Suivi de résolution dans HubSpot avec relance du client après correction.' },
        { step: 'Dashboard et reporting', detail: 'Tableau de bord par restaurant : note moyenne, évolution, taux de réponse, sujets récurrents. Rapport hebdomadaire automatique envoyé au directeur de réseau.' },
      ],
      timeline: '2 semaines de setup, premiers résultats visibles dès le mois 1',
    },
  ],

  EN: [
    // SALES — B2B LEAD GENERATION
    {
      category: 'sales',
      title: 'Complete B2B lead generation system',
      tagline: 'A fully automated prospecting pipeline from ICP targeting to qualified meetings booked directly in your calendar',
      challenge: 'A B2B consulting agency relied entirely on word-of-mouth and personal network for new clients. Without a structured prospecting pipeline, new client flow was unpredictable — some months packed, others empty. The sales team spent 20h/week on manual LinkedIn outreach with a reply rate below 2%.',
      tools: ['n8n', 'Lemlist', 'Apollo.io', 'Claude AI'],
      result: '42 qualified meetings in 60 days',
      resultSub: '32% reply rate (vs 2% before), €240K pipeline generated',
      roadmap: [
        { step: 'The Laboratory — Audit & Infrastructure (Wk 1-2)', detail: 'In-depth ICP (Ideal Customer Profile) diagnostic and target market analysis. Sending infrastructure setup: dedicated domains, SPF/DKIM/DMARC, progressive email warm-up. AI-personalized multichannel copywritten sequences.' },
        { step: 'The Activation — Warm-up & Launch (Wk 3-4)', detail: 'Progressive sending domain warm-up to maximize deliverability. Ultra-targeted prospect list building via Apollo.io with AI enrichment. First campaign launch on a restricted audience to validate hypotheses.' },
        { step: 'The Scaling — Volume & Optimization (Wk 5-7)', detail: 'Progressive sending volume increase. Continuous split testing of sequences (subjects, copy, timing). Identification and duplication of winning sequences. LinkedIn channel addition for coordinated multichannel approach.' },
        { step: 'The Closing — Meetings & Conversion (Wk 8+)', detail: 'Qualified meetings arrive directly in your calendar. Weekly reporting with detailed metrics (open rate, reply rate, booking rate). Continuous optimization based on field feedback and closing rates.' },
      ],
      timeline: '10-day initial setup, first meetings by week 3, full ramp-up over 60 days',
    },

    // OPERATIONS — CLIENT ONBOARDING
    {
      category: 'operations',
      title: 'Client onboarding automation for marketing agency',
      tagline: 'Every new client automatically onboarded in 15 min instead of 4h: accounts created, access configured, team notified',
      challenge: 'A fast-growing marketing agency was losing 4 hours per new client. The process was entirely manual: CRM account creation, welcome emails, reporting tool access setup, project team task assignment. With 8-10 new clients per month, it was equivalent to a half-time position dedicated to admin.',
      tools: ['n8n', 'HubSpot', 'Google Workspace', 'Slack'],
      result: '-93% onboarding time',
      resultSub: '4h → 15 min per client, 0 missed steps',
      roadmap: [
        { step: 'Integration journey audit', detail: 'Complete mapping of all 23 manual onboarding steps: from contract signing to first kickoff meeting. Identification of automatable tasks and friction points.' },
        { step: 'Orchestrated workflow design', detail: 'n8n workflow triggered automatically on contract signature in HubSpot. Each step (folder creation, email sending, Slack notifications) is chained with conditions and validations.' },
        { step: 'Multi-tool integration', detail: 'Connection of HubSpot (CRM), Google Workspace (Drive folders, Sheets access), and Slack (team notifications, dedicated client channel). Personalized email templates with dynamic variables.' },
        { step: 'Pilot testing and deployment', detail: 'Testing with 3 pilot clients to validate each workflow step. Timing and condition adjustments. Team training on automated process supervision.' },
      ],
      timeline: '2 weeks setup, immediate results from the first client',
    },

    // FINANCE — INVOICE PROCESSING
    {
      category: 'finance',
      title: 'Automated invoice processing for accounting firm',
      tagline: 'Invoices are extracted, classified, and entered automatically — from €6 to €1.80 per invoice with 40x fewer errors',
      challenge: 'An accounting firm managing 15 SMBs was manually processing 200+ invoices per month. Each invoice required: PDF opening, QuickBooks data entry, proper folder filing, bank reconciliation. The data entry error rate reached 8%, generating time-consuming corrections and client tensions.',
      tools: ['n8n', 'Mindee OCR', 'QuickBooks', 'Google Drive'],
      result: '-70% cost per invoice',
      resultSub: '€6 → €1.80/invoice, error rate from 8% to 0.2%',
      roadmap: [
        { step: 'Invoicing flow analysis', detail: 'Mapping the reception process (email, scan, upload), data entry and validation. Identification of invoice types (recurring vs one-time suppliers) and classification rules.' },
        { step: 'OCR and AI extraction setup', detail: 'Mindee OCR deployment to automatically extract: supplier, net/gross amount, VAT, date, invoice number. Model training on the most frequent invoice formats.' },
        { step: 'Accounting automation', detail: 'Direct QuickBooks connection: automatic journal entries, proper account assignment, PDF filing in Google Drive by client and month. Automatic alerts for invoices requiring human validation.' },
        { step: 'Progressive validation and monitoring', detail: 'Batch deployment of 50 invoices with human verification. Extraction rule adjustments. Real-time accuracy monitoring dashboard setup.' },
      ],
      timeline: '3 weeks setup, ROI from month 1',
    },

    // HR — RECRUITMENT
    {
      category: 'hr',
      title: 'Automated recruitment system for startup',
      tagline: 'AI pre-qualifies candidates, schedules interviews, and updates your ATS — your HR team only handles final interviews',
      challenge: 'A Series A tech startup received 500+ applications per month across 12 open positions. The 2-person HR team spent 30h/week sorting resumes, responding to candidates, and coordinating interview schedules. Average hiring time was 45 days, losing quality candidates to faster competitors.',
      tools: ['n8n', 'Claude AI', 'Calendly', 'Airtable'],
      result: '-80% screening time',
      resultSub: '30h → 6h/week, hiring time from 45 to 22 days',
      roadmap: [
        { step: 'Recruitment process mapping', detail: 'Complete flow analysis: application sources (Indeed, LinkedIn, career site), selection criteria per position, interview stages, and drop-off points. Identification of repetitive tasks: resume sorting, response emails, scheduling follow-ups.' },
        { step: 'AI application scoring', detail: 'Claude AI configuration to analyze each application against weighted criteria: technical skills, relevant experience, cultural fit. Score from 0 to 100 with detailed justification. Candidates >70 automatically advance to the next stage.' },
        { step: 'Candidate journey automation', detail: 'Automatic confirmation emails, Calendly booking with pre-defined slots by interview type, D-1 and D-0 reminders. Automatic status update in Airtable at each stage.' },
        { step: 'Dashboards and HR training', detail: 'Real-time Airtable dashboards: pipeline by position, conversion rate per stage, average time per phase. HR team training on the new workflow and scoring criteria adjustments.' },
      ],
      timeline: '3 weeks setup, results from week 4',
    },

    // MARKETING — CONTENT
    {
      category: 'marketing',
      title: 'Automated content pipeline for business coach',
      tagline: 'A 5-min brief generates articles, social posts, and newsletters — automatically published across all your channels',
      challenge: 'A business coach with 15K LinkedIn followers spent 15h/week creating content: blog articles, social media adaptation, weekly newsletter preparation. Quality was good but frequency irregular — 2 posts/week instead of the recommended 5. Result: capped visibility and missed opportunities.',
      tools: ['Make', 'Claude AI', 'Buffer', 'Notion'],
      result: '-75% content creation time',
      resultSub: '15h → 3h/week, publishing x3 (from 2 to 6 posts/week)',
      roadmap: [
        { step: 'Content strategy audit', detail: 'Analysis of top 50 posts (engagement, conversions), identification of content pillars, performing formats, and unique voice. Creation of an AI style guide calibrated to the client\'s voice.' },
        { step: 'AI generation pipeline', detail: 'Claude AI configuration with optimized prompts per format: long article (1500 words), LinkedIn post (hook + value + CTA), Twitter thread, newsletter. Client enters a 5-min brief in Notion, AI generates drafts in 3 formats.' },
        { step: 'Automated multichannel distribution', detail: 'Make workflows detect validated content in Notion and auto-publish via Buffer: LinkedIn (Mon/Wed/Fri), newsletter (Tue), blog (Thu). AI-suggested hashtags and visuals.' },
        { step: 'Optimization and learning', detail: 'Automatic weekly performance analysis by format and topic. AI prompt adjustments based on best-performing posts. A/B testing of hooks and formats.' },
      ],
      timeline: '2 weeks setup, first content published by week 3',
    },

    // SALES — CRM & SCORING
    {
      category: 'sales',
      title: 'Automated CRM and lead scoring for B2B SaaS',
      tagline: 'Every lead is analyzed and scored by AI in 2 min — your sales team only contacts the hottest prospects',
      challenge: 'A B2B SaaS (€500K ARR) received 300+ leads per month through its website, webinars, and content. But the 4-person sales team treated all leads equally, wasting precious time on unqualified ones. Overall conversion rate: 2%. Hot leads sometimes waited 48h before being contacted, opening the door to competitors.',
      tools: ['n8n', 'HubSpot', 'Claude AI', 'Slack'],
      result: '+180% conversion rate',
      resultSub: '2% → 5.6%, response time from 48h to 12 min',
      roadmap: [
        { step: 'Qualification model', detail: 'Analysis of top 100 existing customers to identify buying signals: company size, industry, website behavior (pages visited, time spent), acquisition source. Creation of a weighted scoring model out of 100 points.' },
        { step: 'Real-time AI scoring', detail: 'n8n workflow triggered on each new lead: data enrichment via HubSpot API, profile and behavior analysis by Claude AI, score and segment assignment (Hot/Warm/Cold) in under 2 minutes.' },
        { step: 'Routing and automatic actions', detail: 'Hot leads (>70): immediate Slack alert to assigned rep + automatic outreach email. Warm leads (40-70): nurturing email sequence. Cold leads (<40): added to newsletter, re-engaged in 30 days.' },
        { step: 'Optimization loop', detail: 'Pipeline tracking dashboard by score, conversion rate per segment, and sales feedback. A/B testing of scoring thresholds and sequences. Monthly AI model recalibration based on won vs lost deals.' },
      ],
      timeline: '3 weeks setup, first results from month 1',
    },

    // OPERATIONS — E-COMMERCE SYNC
    {
      category: 'operations',
      title: 'Multi-platform synchronization for e-commerce',
      tagline: 'Stock, prices, and orders synchronized in real-time between Shopify, Amazon, and your site — zero overselling, zero manual entry',
      challenge: 'A multi-channel e-commerce selling on Shopify, Amazon, and its own site faced a logistics nightmare: 15% overselling (unfulfillable orders), 3h/day of manual stock updates, and price inconsistencies between platforms eroding margins. Latest incident: 47 cancelled orders in one Black Friday week.',
      tools: ['n8n', 'Shopify API', 'Amazon API', 'Airtable'],
      result: '0% overselling',
      resultSub: '15% → 0% stock errors, 3h/day saved, +12% margin',
      roadmap: [
        { step: 'Data flow audit', detail: 'Mapping of all 3 platforms: stock update frequency, product data format, per-channel pricing rules, return handling. Identification of 47 potential desynchronization points.' },
        { step: 'Centralized architecture', detail: 'Airtable setup as Single Source of Truth for the product catalog. Every change in Airtable triggers real-time synchronization to all platforms.' },
        { step: 'Bidirectional API connectors', detail: 'n8n workflows for two-way stock sync: a Shopify sale decrements Amazon stock and vice versa. Price synchronization with per-channel rules (different Amazon vs Shopify margins). Automatic return handling.' },
        { step: 'Monitoring and alerts', detail: 'Real-time dashboard with per-platform stock status, automatic alerts on low stock (<5 units), daily sync report. Immediate alert if desynchronization detected.' },
      ],
      timeline: '4 weeks setup, immediate results',
    },

    // SALES — NURTURING
    {
      category: 'sales',
      title: 'Automated follow-up and nurturing for consulting firm',
      tagline: 'Every prospect receives the right follow-up at the right time — AI-personalized, with zero manual action',
      challenge: 'A strategy consulting firm with a €15K average deal size was losing 40% of qualified prospects due to poor follow-up. After a promising first meeting, follow-ups were random: sometimes too early, sometimes too late, often forgotten. The team spent 10h/week writing generic follow-up emails. The 3-month average sales cycle made manual tracking nearly impossible.',
      tools: ['Make', 'Pipedrive', 'Claude AI', 'Mailchimp'],
      result: '+65% prospect→client conversion rate',
      resultSub: '100% automated follow-up, sales cycle reduced from 3 to 2 months',
      roadmap: [
        { step: 'Sales pipeline analysis', detail: 'Complete funnel mapping: 7 stages from "First Contact" to "Signed". Analysis of last 50 deals (won and lost) to identify critical loss moments and optimal follow-up timing per stage.' },
        { step: 'Segmented nurturing sequences', detail: 'Creation of 5 email sequences adapted to each funnel stage and prospect sector. Mixed content: relevant case studies, thought leadership articles, same-sector client testimonials, webinar invitations.' },
        { step: 'Dynamic AI personalization', detail: 'Claude AI adapts each email to the prospect\'s context: references to their last conversation, company news, sector-specific challenges. Each message reads as if hand-written by the consultant.' },
        { step: 'Deployment and A/B optimization', detail: 'Progressive launch by segment. A/B testing on subjects, follow-up timing, and content. Enhanced Pipedrive dashboard with engagement score per prospect and next-action recommendations.' },
      ],
      timeline: '2 weeks setup, first results from month 1',
    },

    // OPERATIONS — REVIEW MANAGEMENT
    {
      category: 'operations',
      title: 'Automated customer review management for restaurant chain',
      tagline: 'Every satisfied customer is prompted at the right time — positive reviews go to Google, negative ones are handled internally before publication',
      challenge: 'A 5-restaurant chain with a 3.8/5 Google average rating was losing customers to better-rated competitors. Review requests were manual and sporadic, and negative reviews went unanswered for days, worsening their online image.',
      tools: ['n8n', 'HubSpot', 'Google Workspace', 'Slack'],
      result: '3.8 → 4.6/5 on Google in 3 months',
      resultSub: '+180% positive reviews, negative response time < 2h',
      roadmap: [
        { step: 'Satisfaction journey analysis', detail: 'Study of the customer cycle: reservation → visit → post-visit. Identification of optimal review request timing (2h after visit). Analysis of recurring themes in existing negative reviews.' },
        { step: 'Smart solicitation workflow', detail: 'Automatic post-visit trigger: personalized SMS/email with customer\'s first name. Preliminary satisfaction question: if positive → redirect to Google/TripAdvisor; if negative → internal form with manager alert.' },
        { step: 'Negative review management', detail: 'Immediate Slack alert to the restaurant manager. AI-generated response template adapted to context. Resolution tracking in HubSpot with customer follow-up after correction.' },
        { step: 'Dashboard and reporting', detail: 'Per-restaurant dashboard: average rating, trends, response rate, recurring topics. Automatic weekly report sent to the network director.' },
      ],
      timeline: '2 weeks setup, first visible results from month 1',
    },
  ],
};

export default function TechStack({ lang }: { lang: Lang }) {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [openCase, setOpenCase] = useState<number | null>(null);

  const filteredProjects = selectedCategory === 'all'
    ? projects[lang]
    : projects[lang].filter(p => p.category === selectedCategory);

  const content = {
    title: {
      FR: 'Un problème à automatiser ?',
      EN: 'A problem to automate?'
    },
    subtitle: {
      FR: 'Chez Sparkflow, nous auditons vos processus et réalisons des automatisations sur mesure à la demande. Découvrez comment nous aidons chaque département à gagner du temps et à éliminer les tâches répétitives.',
      EN: 'At Sparkflow, we audit your processes and create custom automations on demand. Discover how we help every department save time and eliminate repetitive tasks.'
    },
    caseStudiesLabel: { FR: 'ÉTUDES DE CAS', EN: 'CASE STUDIES' },
    filterLabel: { FR: 'Filtrer par catégorie', EN: 'Filter by category' },
    readMore: { FR: 'Voir l\'étude de cas', EN: 'View case study' },
    close: { FR: 'Fermer', EN: 'Close' },
    challengeLabel: { FR: 'Le défi', EN: 'The challenge' },
    roadmapLabel: { FR: 'ROADMAP DE MISE EN ŒUVRE', EN: 'IMPLEMENTATION ROADMAP' },
    resultsLabel: { FR: 'RÉSULTATS OBTENUS', EN: 'RESULTS ACHIEVED' },
    timelineLabel: { FR: 'Délai', EN: 'Timeline' },
    toolsLabel: { FR: 'Outils utilisés', EN: 'Tools used' },
    ctaCase: { FR: 'Discuter d\'un projet similaire', EN: 'Discuss a similar project' },
    countLabel: { FR: 'cas', EN: 'cases' },
  };

  return (
    <section id="portfolio" className="py-24 lg:py-32 px-6 bg-surface">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-14"
        >
          <span className="inline-block text-spark text-xs font-semibold tracking-[0.15em] uppercase mb-4 px-3 py-1 rounded bg-spark-light border border-spark/15">
            {lang === 'FR' ? 'AUTOMATISATIONS' : 'AUTOMATIONS'}
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            {content.title[lang]}
          </h2>
          <p className="text-text-muted text-lg leading-relaxed">{content.subtitle[lang]}</p>
        </motion.div>

        {/* Tool logos */}
        <div className="flex flex-wrap gap-4 mb-12">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white border border-border hover:border-spark/20 transition-colors"
            >
              <img src={tool.logo} alt={tool.name} className="w-7 h-7 object-contain" loading="lazy" width={28} height={28} />
              <div>
                <span className="font-semibold text-sm text-text">{tool.name}</span>
                <span className="text-text-muted text-xs ml-2">{tool.desc[lang]}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Category filters */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-4 h-4 text-text-muted" />
            <span className="text-sm font-medium text-text-muted uppercase tracking-wider">
              {content.filterLabel[lang]}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories[lang].map((cat) => {
              const count = cat.id === 'all' ? projects[lang].length : projects[lang].filter(p => p.category === cat.id).length;
              const isSelected = selectedCategory === cat.id;
              const color = categoryColors[cat.id];
              const emoji = categoryEmojis[cat.id];

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                    isSelected
                      ? 'text-white shadow-lg'
                      : 'bg-white text-text-muted border border-border hover:shadow-md'
                  }`}
                  style={isSelected ? { backgroundColor: color } : {}}
                >
                  <span className="mr-1.5">{emoji}</span>
                  {cat.label}
                  <span className={`ml-1.5 text-xs ${isSelected ? 'opacity-90' : 'opacity-75'}`}>({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Case studies label */}
        <p className="text-text-muted text-xs uppercase tracking-[0.15em] font-semibold mb-6">
          {content.caseStudiesLabel[lang]} • {filteredProjects.length} {content.countLabel[lang]}
        </p>

        {/* Case study cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filteredProjects.map((project, idx) => (
              <motion.button
                key={`${project.title}-${idx}`}
                onClick={() => setOpenCase(idx)}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-2xl border border-border overflow-hidden hover:border-spark/25 hover:shadow-lg transition-all group flex flex-col text-left w-full"
              >
                <div className="p-6 flex-grow flex flex-col">
                  {/* Tool logos */}
                  <div className="flex items-center gap-2 mb-4">
                    {project.tools.map((toolName) => (
                      <img
                        key={toolName}
                        src={toolLogos[toolName]}
                        alt={toolName}
                        className="w-6 h-6 object-contain"
                        title={toolName}
                        loading="lazy"
                        width={24}
                        height={24}
                      />
                    ))}
                  </div>

                  <h3 className="text-base font-bold mb-2 group-hover:text-spark transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed mb-5 flex-grow">
                    {project.tagline}
                  </p>

                  {/* Result preview */}
                  <div
                    className="rounded-lg p-3.5 border mb-4"
                    style={{
                      backgroundColor: `${categoryColors[project.category]}10`,
                      borderColor: `${categoryColors[project.category]}30`
                    }}
                  >
                    <div className="font-bold text-sm" style={{ color: categoryColors[project.category] }}>
                      {project.result}
                    </div>
                    <div className="text-text-muted text-xs mt-0.5">{project.resultSub}</div>
                  </div>

                  <div className="flex items-center gap-1.5 text-text font-semibold text-sm group-hover:gap-2.5 transition-all">
                    {content.readMore[lang]}
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Case study detail modal */}
      <AnimatePresence>
        {openCase !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center p-4 pt-20 overflow-y-auto"
            onClick={() => setOpenCase(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-2xl max-w-3xl w-full p-8 md:p-10 relative my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={() => setOpenCase(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface hover:bg-border flex items-center justify-center transition-all hover:scale-110 group z-10"
                aria-label={content.close[lang]}
              >
                <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              </button>

              {(() => {
                const project = filteredProjects[openCase];
                if (!project) return null;

                return (
                  <>
                    {/* Tool logos */}
                    <div className="flex items-center gap-2 mb-4">
                      {project.tools.map((toolName) => (
                        <div key={toolName} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface border border-border">
                          <img src={toolLogos[toolName]} alt={toolName} className="w-5 h-5 object-contain" loading="lazy" width={20} height={20} />
                          <span className="text-xs font-medium text-text-muted">{toolName}</span>
                        </div>
                      ))}
                    </div>

                    <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-2 pr-8">{project.title}</h2>
                    <p className="text-text-muted text-base mb-6">{project.tagline}</p>

                    {/* Challenge */}
                    <div className="bg-surface rounded-xl p-5 mb-6 border border-border">
                      <h3 className="font-bold text-sm uppercase tracking-wider text-text-muted mb-2">
                        {content.challengeLabel[lang]}
                      </h3>
                      <p className="text-text text-sm leading-relaxed">{project.challenge}</p>
                    </div>

                    {/* Roadmap */}
                    <h3 className="font-bold text-xs uppercase tracking-[0.15em] text-text-muted mb-5">
                      {content.roadmapLabel[lang]}
                    </h3>
                    <div className="space-y-4 mb-8">
                      {project.roadmap.map((item, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="flex flex-col items-center">
                            <div className="w-8 h-8 rounded-full bg-spark text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {i + 1}
                            </div>
                            {i < project.roadmap.length - 1 && (
                              <div className="w-px flex-grow bg-border mt-2" />
                            )}
                          </div>
                          <div className="pb-4">
                            <h4 className="font-bold text-sm mb-1">{item.step}</h4>
                            <p className="text-text-muted text-sm leading-relaxed">{item.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Results */}
                    <div className="bg-spark-light rounded-xl p-5 border border-spark/15 mb-6">
                      <h3 className="font-bold text-xs uppercase tracking-[0.15em] text-spark mb-3">
                        {content.resultsLabel[lang]}
                      </h3>
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle2 className="w-5 h-5 text-spark flex-shrink-0" />
                        <span className="font-bold text-lg text-text">{project.result}</span>
                      </div>
                      <p className="text-text-muted text-sm ml-7">{project.resultSub}</p>
                      <div className="mt-3 ml-7 text-text-muted text-sm">
                        <span className="font-semibold">{content.timelineLabel[lang]} :</span> {project.timeline}
                      </div>
                    </div>

                    {/* CTA */}
                    <a
                      href="#booking"
                      onClick={() => setOpenCase(null)}
                      className="inline-flex items-center gap-2 bg-spark hover:bg-spark-hover text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors group"
                    >
                      {content.ctaCase[lang]}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
