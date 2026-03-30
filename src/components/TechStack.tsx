import { useState } from 'react';
import { X, ArrowRight, CheckCircle2, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Lang } from '../App';

const tools = [
  { name: 'n8n', logo: '/logo-n8n.png', desc: { FR: 'Automatisation de workflows', EN: 'Workflow automation' } },
  { name: 'Lemlist', logo: '/logo-lemlist.png', desc: { FR: 'Séquences multicanales', EN: 'Multichannel sequences' } },
  { name: 'Apollo.io', logo: '/logo-apollo.png', desc: { FR: 'Data & prospection', EN: 'Data & prospecting' } },
  { name: 'Claude AI', logo: '/logo-claude.webp', desc: { FR: 'IA & copywriting intelligent', EN: 'AI & smart copywriting' } },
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
  'Lemlist': '/logo-lemlist.png',
  'Apollo.io': '/logo-apollo.png',
  'Claude AI': '/logo-claude.webp',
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
    // MARKETING
    {
      category: 'marketing',
      title: 'Enrichissement & scoring automatisé pour SaaS B2B',
      tagline: 'Comment une startup SaaS a triplé sa qualification de leads en éliminant le travail manuel',
      challenge: 'Une startup SaaS B2B (15 personnes) perdait 20h/semaine à qualifier manuellement ses leads depuis un fichier Excel. L\'équipe commerciale passait plus de temps à chercher des données qu\'à vendre.',
      tools: ['Apollo.io', 'n8n'],
      result: '+180% de leads qualifiés',
      resultSub: 'Qualification en <2min (vs 15min avant)',
      roadmap: [
        { step: 'Audit de l\'existant', detail: 'Analyse du fichier Excel et identification des critères de qualification réels.' },
        { step: 'Connexion Apollo.io', detail: 'Configuration de l\'enrichissement automatique : taille, CA, technos, signaux d\'achat.' },
        { step: 'Workflow n8n de scoring', detail: 'Score composite 0-100 basé sur 12 critères pondérés avec routage automatique.' },
        { step: 'Tests & optimisation', detail: 'A/B test des critères pendant 2 semaines et ajustement selon taux de conversion.' },
      ],
      timeline: '3 semaines de setup, résultats dès semaine 4',
    },
    {
      category: 'marketing',
      title: 'Automatisation social media pour agence créative',
      tagline: 'Publication multi-plateforme automatisée qui a triplé la présence en ligne sans augmenter l\'équipe',
      challenge: 'Une agence créative (10 personnes) passait 15h/semaine à publier manuellement sur LinkedIn, Twitter et Instagram pour ses 8 clients. Pas de cohérence, publications oubliées, équipe épuisée.',
      tools: ['n8n', 'Claude AI'],
      result: '15h/semaine économisées',
      resultSub: 'Publication automatique sur 3 plateformes',
      roadmap: [
        { step: 'Audit du calendrier éditorial', detail: 'Analyse des contenus publiés, identification des patterns et formats récurrents.' },
        { step: 'Banque de contenus centralisée', detail: 'Création d\'une base Airtable avec tous les assets approuvés par client.' },
        { step: 'Pipeline Claude AI', detail: 'Génération automatique des variations de messages adaptées à chaque plateforme.' },
        { step: 'Distribution n8n', detail: 'Publication automatique selon le calendrier, avec preview pour validation 24h avant.' },
      ],
      timeline: '2 semaines de setup, opérationnel dès semaine 3',
    },
    {
      category: 'marketing',
      title: 'Dashboard analytics en temps réel pour CMO',
      tagline: 'Fini les rapports manuels : un CMO a réduit ses reportings de 8h à 5 minutes par semaine',
      challenge: 'Un CMO d\'une scale-up (50 personnes) passait 2h tous les lundis à compiler manuellement les KPIs depuis 7 outils différents pour créer un rapport PowerPoint pour le COMEX.',
      tools: ['n8n'],
      result: '8h/semaine économisées',
      resultSub: 'Dashboard live mis à jour toutes les heures',
      roadmap: [
        { step: 'Identification des KPIs critiques', detail: 'Workshop avec le CMO : sélection des 15 métriques vraiment suivies par le COMEX.' },
        { step: 'Connexions API', detail: 'Intégration de Google Analytics, LinkedIn Ads, HubSpot, Stripe, Intercom via n8n.' },
        { step: 'Data warehouse unifié', detail: 'Consolidation des données dans une base unique avec historique sur 24 mois.' },
        { step: 'Dashboard Looker Studio', detail: 'Création d\'un dashboard interactif avec drill-downs et exports automatiques.' },
      ],
      timeline: '10 jours de setup, dashboard live dès jour 11',
    },
    {
      category: 'marketing',
      title: 'Attribution multicanale pour e-commerce B2B',
      tagline: 'Comprendre enfin d\'où viennent vraiment les clients : attribution complète de €500K de CA',
      challenge: 'Un e-commerce B2B dépensait €15K/mois en ads sans savoir quel canal générait réellement les ventes. Le CEO ne savait pas où investir davantage.',
      tools: ['n8n', 'Apollo.io'],
      result: '+40% ROI marketing',
      resultSub: 'Attribution précise de 100% du pipeline',
      roadmap: [
        { step: 'Audit des points de contact', detail: 'Mapping de tous les touchpoints client : ads, email, LinkedIn, site web, démos.' },
        { step: 'Tracking unifié', detail: 'Mise en place d\'un système de tracking cross-device avec identifiants uniques.' },
        { step: 'Modèle d\'attribution', detail: 'Création d\'un modèle multi-touch basé sur la contribution réelle de chaque canal.' },
        { step: 'Reportings actionnables', detail: 'Dashboard montrant le ROI réel par canal avec recommandations d\'allocation budget.' },
      ],
      timeline: '3 semaines de setup, insights dès semaine 4',
    },

    // SALES
    {
      category: 'sales',
      title: 'Outbound B2B pour agence marketing',
      tagline: '32% de taux de réponse des Head of Marketing - campagne ciblée qui a généré 42 rendez-vous en 60 jours',
      challenge: 'Une agence de growth marketing cherchait à acquérir des clients mid-market (50-200 employés). Approche précédente par LinkedIn Ads : coût d\'acquisition de €8K par client, non scalable.',
      tools: ['Lemlist', 'Apollo.io', 'n8n'],
      result: '42 RDV en 60 jours',
      resultSub: '32% taux de réponse (vs 3-5% moyenne)',
      roadmap: [
        { step: 'Ciblage ultra-précis', detail: 'Head of Marketing dans scale-ups tech, levées récentes de fonds, équipe <15 personnes marketing.' },
        { step: 'Recherche & personnalisation', detail: 'Analyse de chaque entreprise : stack tech actuel, campagnes récentes, pain points identifiés.' },
        { step: 'Séquence multi-touch', detail: 'Email 1: Insight personnalisé sur leur stack, Email 2-3: Cas clients similaires, Email 4: Offre limitée.' },
        { step: 'Suivi LinkedIn synchronisé', detail: 'Visite de profil J+1, connexion J+3, message InMail J+7 si pas de réponse email.' },
      ],
      timeline: '10 jours de setup, premiers RDV semaine 2',
    },
    {
      category: 'sales',
      title: 'Génération de leads SaaS B2B',
      tagline: '€240K de pipeline généré en 90 jours pour un SaaS en phase de scaling',
      challenge: 'Un SaaS de gestion de projet (ARR €500K) cherchait à scaler au-delà du product-led growth. Taux de conversion freemium→payant stagnait à 2%. Besoin urgent de sales-led motion.',
      tools: ['Lemlist', 'n8n', 'Apollo.io', 'Claude AI'],
      result: '€240K pipeline en 90 jours',
      resultSub: '18 deals signés (€13.3K ACV moyen)',
      roadmap: [
        { step: 'Segmentation ICP', detail: '3 segments identifiés: Agences digitales, Startups tech, Consultants. Messages différenciés par segment.' },
        { step: 'Infrastructure multi-domaines', detail: '6 domaines, 18 boîtes mail, warm-up sur 3 semaines pour volume élevé.' },
        { step: 'Séquences intelligentes', detail: 'Claude AI génère des opening lines personnalisées basées sur le site web et LinkedIn de chaque prospect.' },
        { step: 'A/B testing continu', detail: 'Test hebdomadaire de nouveaux hooks, CTA, longueurs d\'email. Winning variants déployées progressivement.' },
      ],
      timeline: '3 semaines de setup, scale progressif sur 90 jours',
    },
    {
      category: 'sales',
      title: 'Campagne multicanale pour cabinet de conseil',
      tagline: 'De 0 à 28 rendez-vous qualifiés en 30 jours pour un cabinet qui n\'avait jamais fait d\'outbound',
      challenge: 'Un cabinet de conseil en stratégie (8 consultants) vivait uniquement du bouche-à-oreille. La croissance stagnait depuis 18 mois. Aucune infrastructure d\'outbound, aucun process de prospection.',
      tools: ['Lemlist', 'n8n', 'Apollo.io'],
      result: '28 RDV qualifiés en 30 jours',
      resultSub: 'Taux de réponse de 9.4% (moyenne : 3-5%)',
      roadmap: [
        { step: 'Définition de l\'ICP', detail: 'Interviews des 3 meilleurs clients actuels pour identifier les patterns communs.' },
        { step: 'Infrastructure d\'envoi', detail: '4 domaines secondaires, 12 boîtes mail, warm-up progressif sur 14 jours.' },
        { step: 'Séquences copywritées', detail: '3 séquences de 4 emails chacune, personnalisées par segment avec hooks ciblés.' },
        { step: 'Outreach LinkedIn synchronisé', detail: 'Visite de profil + connexion ciblée via n8n, synchronisée avec les séquences email.' },
      ],
      timeline: '2 semaines de setup, premiers RDV dès semaine 3',
    },
    {
      category: 'sales',
      title: 'Prospection pour cabinet de recrutement tech',
      tagline: '85% taux d\'ouverture et 52% de réponses - recrutement de 23 profils tech en 45 jours',
      challenge: 'Un cabinet de recrutement tech peinait à sourcer des développeurs seniors et CTO. Approche LinkedIn classique saturée, peu de réponses, profils peu qualifiés.',
      tools: ['Lemlist', 'Apollo.io', 'Claude AI'],
      result: '23 profils recrutés en 45 jours',
      resultSub: '85% ouverture, 52% réponse',
      roadmap: [
        { step: 'Ciblage ingénieurs seniors', detail: 'Profils GitHub actifs, contributions open-source, techs spécifiques (React, Node, Python).' },
        { step: 'Approche personnalisée', detail: 'Claude AI analyse le profil GitHub et génère un message mentionnant des repos ou contributions spécifiques.' },
        { step: 'Séquence courte et directe', detail: '2 emails max : Email 1 avec compliment technique authentique + opportunité, Email 2 rappel si intéressé.' },
        { step: 'Référencement mutuel', detail: 'Demande systématique de recommandations de pairs en fin de process (effet réseau).' },
      ],
      timeline: '1 semaine de setup, sourcing continu sur 45 jours',
    },
    {
      category: 'sales',
      title: 'Pipeline CRM intégral pour agence digitale',
      tagline: 'D\'un Excel chaotique à un pipeline structuré générant €25K/mois de nouvelles opportunités',
      challenge: 'Une agence de marketing digital (12 personnes) gérait ses prospects dans un tableur partagé. Leads oubliés, relances manquées. Le fondateur estimait perdre 30-40% de ses opportunités.',
      tools: ['Apollo.io', 'n8n', 'Lemlist'],
      result: '€25K/mois de nouveau pipeline',
      resultSub: 'Taux de relance passé de 20% à 95%',
      roadmap: [
        { step: 'Audit du pipeline existant', detail: 'Analyse du tableur : 340 contacts, seulement 45 relancés.' },
        { step: 'Structuration du funnel', detail: '5 étapes claires avec critères objectifs de passage d\'une étape à l\'autre.' },
        { step: 'Automatisation du nurturing', detail: 'Séquences Lemlist déclenchées automatiquement selon l\'étape du funnel.' },
        { step: 'Scoring & alertes temps réel', detail: 'n8n surveille l\'engagement et notifie le commercial au bon moment.' },
      ],
      timeline: '4 semaines de setup, pipeline visible dès semaine 3',
    },
    {
      category: 'sales',
      title: 'Planification de rendez-vous automatisée',
      tagline: 'Un VP Sales a éliminé 12h/semaine de ping-pong email pour la prise de RDV',
      challenge: 'Un VP Sales d\'une entreprise SaaS passait 12h/semaine à coordonner les agendas pour planifier des démos. En moyenne 8 emails par RDV. Process épuisant et non scalable.',
      tools: ['n8n', 'Lemlist'],
      result: '12h/semaine économisées',
      resultSub: '95% des RDV bookés en <2 clics',
      roadmap: [
        { step: 'Audit du processus actuel', detail: 'Analyse de 50 threads email pour identifier les points de friction.' },
        { step: 'Configuration Calendly avancée', detail: 'Setup avec questions de qualification, routing par produit, buffers automatiques.' },
        { step: 'Intégration email automatique', detail: 'Liens Calendly insérés automatiquement dans les séquences Lemlist selon l\'étape.' },
        { step: 'Confirmations & rappels', detail: 'SMS et emails automatiques 24h et 1h avant, avec réduction no-show de 60%.' },
      ],
      timeline: '1 semaine de setup, immédiatement opérationnel',
    },
    {
      category: 'sales',
      title: 'Intelligence commerciale en temps réel',
      tagline: 'Une équipe de 8 commerciaux a augmenté ses ventes de 35% grâce aux signaux d\'achat automatisés',
      challenge: 'Une équipe commerciale (8 personnes) prospectait à l\'aveugle sans savoir quelles entreprises étaient en phase d\'achat active. Beaucoup d\'efforts gaspillés sur des prospects froids.',
      tools: ['Apollo.io', 'Claude AI', 'n8n'],
      result: '+35% de ventes',
      resultSub: 'Signaux d\'achat en temps réel pour 1000+ comptes',
      roadmap: [
        { step: 'Définition des signaux', detail: 'Identification des 10 signaux indiquant une intention d\'achat élevée.' },
        { step: 'Monitoring automatisé', detail: 'n8n surveille en continu : offres d\'emploi, levées de fonds, changements d\'exec, presse.' },
        { step: 'Scoring & priorisation', detail: 'Claude AI analyse et score chaque signal, crée une fiche de contexte par compte.' },
        { step: 'Alertes commerciales', detail: 'Notification Slack instantanée avec contexte et message d\'approche suggéré.' },
      ],
      timeline: '2 semaines de setup, alertes dès jour 15',
    },

    // HR
    {
      category: 'hr',
      title: 'Screening de candidats IA pour cabinet de recrutement',
      tagline: 'Comment l\'IA a réduit de 75% le temps de tri de CV tout en améliorant la qualité des shortlists',
      challenge: 'Un cabinet de recrutement IT passait 3 jours par semaine à trier manuellement 200+ CV par poste. Processus lent, subjectif, et sources de frustration pour les recruteurs et les candidats.',
      tools: ['Claude AI', 'n8n'],
      result: '75% de temps économisé',
      resultSub: 'Shortlists générées en <1h (vs 3 jours)',
      roadmap: [
        { step: 'Audit des critères de sélection', detail: 'Interviews des meilleurs recruteurs pour identifier les vrais critères de qualification.' },
        { step: 'Prompt engineering', detail: 'Création de prompts Claude calibrés par type de poste avec grille d\'évaluation objective.' },
        { step: 'Pipeline de traitement', detail: 'n8n récupère les CV, Claude analyse chacun et génère un score + justification.' },
        { step: 'Validation humaine', detail: 'Le recruteur valide uniquement les top 20% recommandés par l\'IA en 30 minutes.' },
      ],
      timeline: '1 semaine de setup, opérationnel immédiatement',
    },
    {
      category: 'hr',
      title: 'Onboarding automatisé pour scale-up',
      tagline: 'Une scale-up a réduit son temps d\'onboarding de 5 jours à 2 heures par nouvelle recrue',
      challenge: 'Une scale-up tech en hypercroissance (8 embauches/mois) passait 5 jours par recrue sur des tâches administratives : création de comptes, envoi de matériel, formation aux outils. Process chaotique et non documenté.',
      tools: ['n8n'],
      result: '5 jours → 2 heures par recrue',
      resultSub: '100% des tâches admin automatisées',
      roadmap: [
        { step: 'Mapping du parcours onboarding', detail: 'Documentation complète des 47 étapes actuelles du jour -7 au jour 30.' },
        { step: 'Automatisation des comptes', detail: 'Création automatique des comptes Google, Slack, GitHub, etc. via APIs.' },
        { step: 'Séquences de formation', detail: 'Emails et messages Slack programmés avec contenus de formation par rôle.' },
        { step: 'Suivi & feedback', detail: 'Check-ins automatiques J7, J14, J30 avec collecte de feedback et alertes RH.' },
      ],
      timeline: '3 semaines de setup, actif pour la prochaine recrue',
    },
    {
      category: 'hr',
      title: 'Synchronisation RH multi-outils',
      tagline: 'Fini les doubles saisies : synchronisation automatique de 500+ employés sur 5 plateformes',
      challenge: 'Une entreprise de 500 personnes gérait les données employés dans 5 outils différents (Payroll, SIRH, Slack, Google, badge). Chaque changement nécessitait 5 saisies manuelles. Erreurs fréquentes, données désynchronisées.',
      tools: ['n8n'],
      result: '100% de synchronisation',
      resultSub: 'Zéro double saisie manuelle',
      roadmap: [
        { step: 'Audit des systèmes', detail: 'Mapping des 5 systèmes RH avec identification des champs communs et uniques.' },
        { step: 'Définition de la source de vérité', detail: 'Le SIRH devient la source unique, les autres systèmes sont mis à jour depuis celui-ci.' },
        { step: 'Workflows de synchronisation', detail: 'n8n détecte les changements dans le SIRH et propage aux 4 autres systèmes en <5 min.' },
        { step: 'Monitoring & alertes', detail: 'Dashboard de santé de la sync avec alertes en cas d\'échec ou de désynchronisation.' },
      ],
      timeline: '2 semaines de setup, sync active dès jour 15',
    },

    // FINANCE
    {
      category: 'finance',
      title: 'Traitement automatisé des factures fournisseurs',
      tagline: 'Une équipe finance a éliminé 20h/semaine de saisie manuelle de factures',
      challenge: 'Une entreprise recevait 200 factures/mois par email et papier. L\'équipe comptable (3 personnes) passait 20h/semaine à saisir manuellement chaque facture dans l\'ERP. Erreurs fréquentes, retards de paiement, fournisseurs mécontents.',
      tools: ['n8n', 'Claude AI'],
      result: '20h/semaine économisées',
      resultSub: '95% des factures traitées sans intervention',
      roadmap: [
        { step: 'Setup de la réception', detail: 'Création d\'une adresse email dédiée et numérisation automatique du courrier papier.' },
        { step: 'Extraction des données', detail: 'Claude AI extrait automatiquement : fournisseur, montant, date, n° de facture, TVA.' },
        { step: 'Validation & rapprochement', detail: 'Matching automatique avec bons de commande et alertes pour anomalies (montant différent).' },
        { step: 'Intégration ERP', detail: 'Injection automatique dans l\'ERP avec workflow d\'approbation selon seuils définis.' },
      ],
      timeline: '2 semaines de setup, traitement automatique dès semaine 3',
    },
    {
      category: 'finance',
      title: 'Notes de frais intelligentes',
      tagline: 'Fini les Excel : validation automatique de 100% des notes de frais en <48h',
      challenge: 'Une entreprise de 80 personnes gérait les notes de frais dans Excel. Process manuel de 2 semaines entre soumission et remboursement. Employés frustrés, erreurs de calcul fréquentes, non-conformité aux règles.',
      tools: ['n8n', 'Claude AI'],
      result: '2 semaines → 48h',
      resultSub: '100% de conformité aux règles',
      roadmap: [
        { step: 'Digitalisation de la soumission', detail: 'Application mobile pour photo des reçus avec extraction automatique des données.' },
        { step: 'Validation intelligente', detail: 'Claude vérifie la conformité : montants plafonds, catégories autorisées, justificatifs.' },
        { step: 'Workflow d\'approbation', detail: 'Routage automatique au bon manager selon montant et département avec rappels.' },
        { step: 'Intégration comptable', detail: 'Export automatique vers le système de paie pour remboursement sous 48h.' },
      ],
      timeline: '3 semaines de setup, actif dès mois suivant',
    },

    // LEGAL
    {
      category: 'legal',
      title: 'Revue automatisée de contrats',
      tagline: 'Un cabinet juridique a réduit de 60% le temps de revue des contrats standards',
      challenge: 'Un cabinet juridique passait 3-4h par contrat à relire manuellement des contrats commerciaux standards pour identifier les clauses à risque. Process répétitif et coûteux pour le client.',
      tools: ['Claude AI', 'n8n'],
      result: '60% de temps économisé',
      resultSub: 'Premier scan en <5 minutes',
      roadmap: [
        { step: 'Définition des risques', detail: 'Workshops avec 3 avocats senior pour lister les 50 clauses à risque par type de contrat.' },
        { step: 'Prompt engineering juridique', detail: 'Création de prompts Claude spécialisés avec contexte légal et jurisprudence pertinente.' },
        { step: 'Pipeline de revue', detail: 'Claude analyse le contrat, identifie les clauses à risque, suggère des modifications.' },
        { step: 'Rapport structuré', detail: 'Génération d\'un rapport avec niveau de risque, clauses problématiques, recommandations.' },
      ],
      timeline: '2 semaines de setup, revues dès semaine 3',
    },

    // OPERATIONS
    {
      category: 'operations',
      title: 'Synchronisation multi-outils pour agence',
      tagline: 'Une agence a éliminé 10h/semaine de saisies redondantes entre 6 outils',
      challenge: 'Une agence digitale utilisait 6 outils (CRM, project management, facturation, time tracking, support, compta). Chaque nouveau projet nécessitait 30 minutes de saisies répétées dans chaque outil.',
      tools: ['n8n'],
      result: '10h/semaine économisées',
      resultSub: 'Synchronisation en temps réel',
      roadmap: [
        { step: 'Audit des outils', detail: 'Mapping des 6 outils avec identification des données communes et workflows actuels.' },
        { step: 'Définition des triggers', detail: 'Identification des événements déclencheurs : nouveau client, nouveau projet, facturation, etc.' },
        { step: 'Workflows de propagation', detail: 'Création de 15 workflows n8n pour propager automatiquement les données entre outils.' },
        { step: 'Monitoring & santé', detail: 'Dashboard de monitoring avec alertes en cas d\'échec de synchronisation.' },
      ],
      timeline: '3 semaines de setup, sync active immédiatement',
    },
    {
      category: 'operations',
      title: 'Reporting automatisé multi-départements',
      tagline: 'Un COO a transformé 2 jours de reporting manuel en 5 minutes de génération automatique',
      challenge: 'Un COO passait 2 jours par mois à compiler manuellement les rapports de 5 départements depuis 12 outils différents. Process fastidieux, erreurs fréquentes, rapports déjà obsolètes à leur publication.',
      tools: ['n8n', 'Claude AI'],
      result: '2 jours → 5 minutes',
      resultSub: 'Rapports live mis à jour en temps réel',
      roadmap: [
        { step: 'Définition des KPIs', detail: 'Workshop avec chaque département pour identifier les 30 métriques vraiment importantes.' },
        { step: 'Collecte automatisée', detail: 'n8n récupère les données depuis les 12 outils via APIs toutes les heures.' },
        { step: 'Analyse & insights', detail: 'Claude AI génère automatiquement des insights et identifie les anomalies ou tendances.' },
        { step: 'Distribution automatique', detail: 'Rapport PDF généré et envoyé automatiquement chaque lundi matin à 8h.' },
      ],
      timeline: '2 semaines de setup, rapports dès lundi suivant',
    },
  ],

  EN: [
    // MARKETING
    {
      category: 'marketing',
      title: 'Automated enrichment & scoring for B2B SaaS',
      tagline: 'How a SaaS startup tripled lead qualification by eliminating manual work',
      challenge: 'A B2B SaaS startup (15 people) spent 20h/week manually qualifying leads from an Excel spreadsheet. The sales team spent more time searching for data than selling.',
      tools: ['Apollo.io', 'n8n'],
      result: '+180% qualified leads',
      resultSub: 'Qualification in <2min (vs 15min before)',
      roadmap: [
        { step: 'Current state audit', detail: 'Excel file analysis and identification of real qualification criteria.' },
        { step: 'Apollo.io connection', detail: 'Automatic enrichment setup: size, revenue, tech stack, buying signals.' },
        { step: 'n8n scoring workflow', detail: 'Composite 0-100 score based on 12 weighted criteria with automatic routing.' },
        { step: 'Testing & optimization', detail: 'A/B test criteria for 2 weeks and adjust based on conversion rate.' },
      ],
      timeline: '3 weeks setup, results from week 4',
    },
    {
      category: 'marketing',
      title: 'Social media automation for creative agency',
      tagline: 'Multi-platform automated publishing that tripled online presence without growing the team',
      challenge: 'A creative agency (10 people) spent 15h/week manually posting on LinkedIn, Twitter, and Instagram for 8 clients. No consistency, missed posts, exhausted team.',
      tools: ['n8n', 'Claude AI'],
      result: '15h/week saved',
      resultSub: 'Automatic publishing on 3 platforms',
      roadmap: [
        { step: 'Editorial calendar audit', detail: 'Analysis of published content, identification of patterns and recurring formats.' },
        { step: 'Centralized content bank', detail: 'Creation of Airtable database with all client-approved assets.' },
        { step: 'Claude AI pipeline', detail: 'Automatic generation of message variations adapted to each platform.' },
        { step: 'n8n distribution', detail: 'Automatic publishing per schedule, with preview for 24h validation.' },
      ],
      timeline: '2 weeks setup, operational from week 3',
    },
    {
      category: 'marketing',
      title: 'Real-time analytics dashboard for CMO',
      tagline: 'No more manual reports: a CMO reduced reporting from 8h to 5 minutes per week',
      challenge: 'A scale-up CMO (50 people) spent 2h every Monday manually compiling KPIs from 7 different tools to create a PowerPoint report for the executive committee.',
      tools: ['n8n'],
      result: '8h/week saved',
      resultSub: 'Live dashboard updated hourly',
      roadmap: [
        { step: 'Critical KPI identification', detail: 'Workshop with CMO: selection of 15 metrics actually tracked by executives.' },
        { step: 'API connections', detail: 'Integration of Google Analytics, LinkedIn Ads, HubSpot, Stripe, Intercom via n8n.' },
        { step: 'Unified data warehouse', detail: 'Data consolidation into single database with 24-month history.' },
        { step: 'Looker Studio dashboard', detail: 'Interactive dashboard creation with drill-downs and automatic exports.' },
      ],
      timeline: '10 days setup, live dashboard from day 11',
    },
    {
      category: 'marketing',
      title: 'Multi-channel attribution for B2B e-commerce',
      tagline: 'Finally understand where customers really come from: full attribution of €500K revenue',
      challenge: 'A B2B e-commerce spent €15K/month on ads without knowing which channel actually generated sales. The CEO didn\'t know where to invest more.',
      tools: ['n8n', 'Apollo.io'],
      result: '+40% marketing ROI',
      resultSub: 'Precise attribution of 100% pipeline',
      roadmap: [
        { step: 'Touchpoint audit', detail: 'Mapping of all customer touchpoints: ads, email, LinkedIn, website, demos.' },
        { step: 'Unified tracking', detail: 'Cross-device tracking system setup with unique identifiers.' },
        { step: 'Attribution model', detail: 'Multi-touch model creation based on real contribution of each channel.' },
        { step: 'Actionable reports', detail: 'Dashboard showing real ROI per channel with budget allocation recommendations.' },
      ],
      timeline: '3 weeks setup, insights from week 4',
    },

    // SALES
    {
      category: 'sales',
      title: 'B2B outbound for marketing agency',
      tagline: '32% reply rate from Head of Marketing - targeted campaign that generated 42 meetings in 60 days',
      challenge: 'A growth marketing agency sought to acquire mid-market clients (50-200 employees). Previous LinkedIn Ads approach: €8K CAC per client, not scalable.',
      tools: ['Lemlist', 'Apollo.io', 'n8n'],
      result: '42 meetings in 60 days',
      resultSub: '32% reply rate (vs 3-5% average)',
      roadmap: [
        { step: 'Ultra-precise targeting', detail: 'Head of Marketing in tech scale-ups, recent funding rounds, <15 marketing team size.' },
        { step: 'Research & personalization', detail: 'Analysis of each company: current tech stack, recent campaigns, identified pain points.' },
        { step: 'Multi-touch sequence', detail: 'Email 1: Personalized insight on their stack, Email 2-3: Similar client cases, Email 4: Limited offer.' },
        { step: 'Synchronized LinkedIn follow-up', detail: 'Profile visit D+1, connection D+3, InMail message D+7 if no email response.' },
      ],
      timeline: '10 days setup, first meetings week 2',
    },
    {
      category: 'sales',
      title: 'B2B SaaS lead generation',
      tagline: '€240K pipeline generated in 90 days for a scaling SaaS',
      challenge: 'A project management SaaS (€500K ARR) sought to scale beyond product-led growth. Freemium→paid conversion stagnated at 2%. Urgent need for sales-led motion.',
      tools: ['Lemlist', 'n8n', 'Apollo.io', 'Claude AI'],
      result: '€240K pipeline in 90 days',
      resultSub: '18 deals signed (€13.3K average ACV)',
      roadmap: [
        { step: 'ICP segmentation', detail: '3 identified segments: Digital agencies, Tech startups, Consultants. Differentiated messages per segment.' },
        { step: 'Multi-domain infrastructure', detail: '6 domains, 18 mailboxes, 3-week warm-up for high volume.' },
        { step: 'Smart sequences', detail: 'Claude AI generates personalized opening lines based on each prospect\'s website and LinkedIn.' },
        { step: 'Continuous A/B testing', detail: 'Weekly testing of new hooks, CTAs, email lengths. Winning variants progressively deployed.' },
      ],
      timeline: '3 weeks setup, progressive scale over 90 days',
    },
    {
      category: 'sales',
      title: 'Multichannel campaign for consulting firm',
      tagline: 'From 0 to 28 qualified meetings in 30 days for a firm that never did outbound',
      challenge: 'A strategy consulting firm (8 consultants) relied entirely on word-of-mouth. Growth stagnated for 18 months. No outbound infrastructure, no prospecting process.',
      tools: ['Lemlist', 'n8n', 'Apollo.io'],
      result: '28 qualified meetings in 30 days',
      resultSub: '9.4% reply rate (average: 3-5%)',
      roadmap: [
        { step: 'ICP definition', detail: 'Interviews with top 3 current clients to identify common patterns.' },
        { step: 'Sending infrastructure', detail: '4 secondary domains, 12 mailboxes, 14-day progressive warm-up.' },
        { step: 'Copywritten sequences', detail: '3 sequences of 4 emails each, personalized by segment with targeted hooks.' },
        { step: 'Synchronized LinkedIn outreach', detail: 'Profile visits + targeted connections via n8n, synchronized with email sequences.' },
      ],
      timeline: '2 weeks setup, first meetings from week 3',
    },
    {
      category: 'sales',
      title: 'Prospecting for tech recruitment firm',
      tagline: '85% open rate and 52% replies - recruited 23 tech profiles in 45 days',
      challenge: 'A tech recruitment firm struggled to source senior developers and CTOs. Classic LinkedIn approach saturated, few responses, poorly qualified profiles.',
      tools: ['Lemlist', 'Apollo.io', 'Claude AI'],
      result: '23 profiles recruited in 45 days',
      resultSub: '85% open, 52% reply',
      roadmap: [
        { step: 'Senior engineer targeting', detail: 'Active GitHub profiles, open-source contributions, specific techs (React, Node, Python).' },
        { step: 'Personalized approach', detail: 'Claude AI analyzes GitHub profile and generates message mentioning specific repos or contributions.' },
        { step: 'Short and direct sequence', detail: '2 emails max: Email 1 with authentic technical compliment + opportunity, Email 2 reminder if interested.' },
        { step: 'Mutual referrals', detail: 'Systematic request for peer recommendations at end of process (network effect).' },
      ],
      timeline: '1 week setup, continuous sourcing over 45 days',
    },
    {
      category: 'sales',
      title: 'Full CRM pipeline for digital agency',
      tagline: 'From chaotic Excel to structured pipeline generating €25K/mo in new opportunities',
      challenge: 'A digital marketing agency (12 people) managed prospects in a shared spreadsheet. Forgotten leads, missed follow-ups. The founder estimated losing 30-40% of opportunities.',
      tools: ['Apollo.io', 'n8n', 'Lemlist'],
      result: '€25K/mo new pipeline',
      resultSub: 'Follow-up rate from 20% to 95%',
      roadmap: [
        { step: 'Existing pipeline audit', detail: 'Spreadsheet analysis: 340 contacts, only 45 followed up.' },
        { step: 'Funnel structuring', detail: '5 clear stages with objective criteria for stage progression.' },
        { step: 'Nurturing automation', detail: 'Lemlist sequences automatically triggered based on funnel stage.' },
        { step: 'Real-time scoring & alerts', detail: 'n8n monitors engagement and notifies sales rep at right time.' },
      ],
      timeline: '4 weeks setup, pipeline visible from week 3',
    },
    {
      category: 'sales',
      title: 'Automated meeting scheduling',
      tagline: 'A VP Sales eliminated 12h/week of email ping-pong for meeting scheduling',
      challenge: 'A SaaS company VP Sales spent 12h/week coordinating calendars to schedule demos. Average 8 emails per meeting. Exhausting and non-scalable process.',
      tools: ['n8n', 'Lemlist'],
      result: '12h/week saved',
      resultSub: '95% of meetings booked in <2 clicks',
      roadmap: [
        { step: 'Current process audit', detail: 'Analysis of 50 email threads to identify friction points.' },
        { step: 'Advanced Calendly setup', detail: 'Setup with qualification questions, product routing, automatic buffers.' },
        { step: 'Automatic email integration', detail: 'Calendly links automatically inserted in Lemlist sequences based on stage.' },
        { step: 'Confirmations & reminders', detail: 'Automatic SMS and emails 24h and 1h before, with 60% no-show reduction.' },
      ],
      timeline: '1 week setup, immediately operational',
    },
    {
      category: 'sales',
      title: 'Real-time sales intelligence',
      tagline: 'A team of 8 sales reps increased sales by 35% with automated buying signals',
      challenge: 'A sales team (8 people) prospected blindly without knowing which companies were in active buying phase. Lots of effort wasted on cold prospects.',
      tools: ['Apollo.io', 'Claude AI', 'n8n'],
      result: '+35% sales',
      resultSub: 'Real-time buying signals for 1000+ accounts',
      roadmap: [
        { step: 'Signal definition', detail: 'Identification of 10 signals indicating high buying intent.' },
        { step: 'Automated monitoring', detail: 'n8n continuously monitors: job postings, funding, exec changes, press.' },
        { step: 'Scoring & prioritization', detail: 'Claude AI analyzes and scores each signal, creates context sheet per account.' },
        { step: 'Sales alerts', detail: 'Instant Slack notification with context and suggested approach message.' },
      ],
      timeline: '2 weeks setup, alerts from day 15',
    },

    // HR
    {
      category: 'hr',
      title: 'AI candidate screening for recruitment firm',
      tagline: 'How AI reduced CV screening time by 75% while improving shortlist quality',
      challenge: 'An IT recruitment firm spent 3 days per week manually screening 200+ CVs per position. Slow, subjective process, source of frustration for recruiters and candidates.',
      tools: ['Claude AI', 'n8n'],
      result: '75% time saved',
      resultSub: 'Shortlists generated in <1h (vs 3 days)',
      roadmap: [
        { step: 'Selection criteria audit', detail: 'Interviews with top recruiters to identify real qualification criteria.' },
        { step: 'Prompt engineering', detail: 'Calibrated Claude prompts per position type with objective evaluation grid.' },
        { step: 'Processing pipeline', detail: 'n8n fetches CVs, Claude analyzes each and generates score + justification.' },
        { step: 'Human validation', detail: 'Recruiter validates only top 20% recommended by AI in 30 minutes.' },
      ],
      timeline: '1 week setup, immediately operational',
    },
    {
      category: 'hr',
      title: 'Automated onboarding for scale-up',
      tagline: 'A scale-up reduced onboarding time from 5 days to 2 hours per new hire',
      challenge: 'A hypergrowth tech scale-up (8 hires/month) spent 5 days per hire on admin tasks: account creation, equipment, tool training. Chaotic and undocumented process.',
      tools: ['n8n'],
      result: '5 days → 2 hours per hire',
      resultSub: '100% admin tasks automated',
      roadmap: [
        { step: 'Onboarding journey mapping', detail: 'Complete documentation of 47 current steps from day -7 to day 30.' },
        { step: 'Account automation', detail: 'Automatic creation of Google, Slack, GitHub accounts etc. via APIs.' },
        { step: 'Training sequences', detail: 'Programmed emails and Slack messages with training content per role.' },
        { step: 'Tracking & feedback', detail: 'Automatic check-ins D7, D14, D30 with feedback collection and HR alerts.' },
      ],
      timeline: '3 weeks setup, active for next hire',
    },
    {
      category: 'hr',
      title: 'Multi-tool HR synchronization',
      tagline: 'No more double entries: automatic synchronization of 500+ employees across 5 platforms',
      challenge: 'A 500-person company managed employee data in 5 different tools (Payroll, HRIS, Slack, Google, badge). Each change required 5 manual entries. Frequent errors, desynchronized data.',
      tools: ['n8n'],
      result: '100% synchronization',
      resultSub: 'Zero manual double entry',
      roadmap: [
        { step: 'System audit', detail: 'Mapping of 5 HR systems with identification of common and unique fields.' },
        { step: 'Source of truth definition', detail: 'HRIS becomes single source, other systems updated from it.' },
        { step: 'Sync workflows', detail: 'n8n detects HRIS changes and propagates to 4 other systems in <5 min.' },
        { step: 'Monitoring & alerts', detail: 'Sync health dashboard with alerts on failure or desynchronization.' },
      ],
      timeline: '2 weeks setup, active sync from day 15',
    },

    // FINANCE
    {
      category: 'finance',
      title: 'Automated supplier invoice processing',
      tagline: 'A finance team eliminated 20h/week of manual invoice entry',
      challenge: 'A company received 200 invoices/month by email and paper. The accounting team (3 people) spent 20h/week manually entering each invoice into the ERP. Frequent errors, payment delays, unhappy suppliers.',
      tools: ['n8n', 'Claude AI'],
      result: '20h/week saved',
      resultSub: '95% invoices processed without intervention',
      roadmap: [
        { step: 'Reception setup', detail: 'Dedicated email address creation and automatic paper mail digitization.' },
        { step: 'Data extraction', detail: 'Claude AI automatically extracts: supplier, amount, date, invoice #, VAT.' },
        { step: 'Validation & matching', detail: 'Automatic matching with purchase orders and alerts for anomalies (different amount).' },
        { step: 'ERP integration', detail: 'Automatic injection into ERP with approval workflow per defined thresholds.' },
      ],
      timeline: '2 weeks setup, automatic processing from week 3',
    },
    {
      category: 'finance',
      title: 'Smart expense reports',
      tagline: 'No more Excel: automatic validation of 100% expense reports in <48h',
      challenge: 'An 80-person company managed expense reports in Excel. Manual 2-week process between submission and reimbursement. Frustrated employees, frequent calculation errors, non-compliance.',
      tools: ['n8n', 'Claude AI'],
      result: '2 weeks → 48h',
      resultSub: '100% rule compliance',
      roadmap: [
        { step: 'Submission digitization', detail: 'Mobile app for receipt photos with automatic data extraction.' },
        { step: 'Smart validation', detail: 'Claude checks compliance: amount caps, authorized categories, receipts.' },
        { step: 'Approval workflow', detail: 'Automatic routing to right manager based on amount and department with reminders.' },
        { step: 'Accounting integration', detail: 'Automatic export to payroll system for 48h reimbursement.' },
      ],
      timeline: '3 weeks setup, active from next month',
    },

    // LEGAL
    {
      category: 'legal',
      title: 'Automated contract review',
      tagline: 'A law firm reduced standard contract review time by 60%',
      challenge: 'A law firm spent 3-4h per contract manually reviewing standard commercial contracts to identify risky clauses. Repetitive and expensive process for clients.',
      tools: ['Claude AI', 'n8n'],
      result: '60% time saved',
      resultSub: 'First scan in <5 minutes',
      roadmap: [
        { step: 'Risk definition', detail: 'Workshops with 3 senior lawyers to list 50 risky clauses per contract type.' },
        { step: 'Legal prompt engineering', detail: 'Specialized Claude prompts creation with legal context and relevant case law.' },
        { step: 'Review pipeline', detail: 'Claude analyzes contract, identifies risky clauses, suggests modifications.' },
        { step: 'Structured report', detail: 'Report generation with risk level, problematic clauses, recommendations.' },
      ],
      timeline: '2 weeks setup, reviews from week 3',
    },

    // OPERATIONS
    {
      category: 'operations',
      title: 'Multi-tool synchronization for agency',
      tagline: 'An agency eliminated 10h/week of redundant entries across 6 tools',
      challenge: 'A digital agency used 6 tools (CRM, project management, invoicing, time tracking, support, accounting). Each new project required 30 minutes of repeated entries in each tool.',
      tools: ['n8n'],
      result: '10h/week saved',
      resultSub: 'Real-time synchronization',
      roadmap: [
        { step: 'Tool audit', detail: 'Mapping of 6 tools with identification of common data and current workflows.' },
        { step: 'Trigger definition', detail: 'Identification of triggering events: new client, new project, invoicing, etc.' },
        { step: 'Propagation workflows', detail: 'Creation of 15 n8n workflows to automatically propagate data between tools.' },
        { step: 'Monitoring & health', detail: 'Monitoring dashboard with alerts on synchronization failure.' },
      ],
      timeline: '3 weeks setup, active sync immediately',
    },
    {
      category: 'operations',
      title: 'Automated multi-department reporting',
      tagline: 'A COO transformed 2 days of manual reporting into 5 minutes of automatic generation',
      challenge: 'A COO spent 2 days per month manually compiling reports from 5 departments across 12 different tools. Tedious process, frequent errors, reports already obsolete at publication.',
      tools: ['n8n', 'Claude AI'],
      result: '2 days → 5 minutes',
      resultSub: 'Live reports updated in real-time',
      roadmap: [
        { step: 'KPI definition', detail: 'Workshop with each department to identify 30 truly important metrics.' },
        { step: 'Automated collection', detail: 'n8n fetches data from 12 tools via APIs every hour.' },
        { step: 'Analysis & insights', detail: 'Claude AI automatically generates insights and identifies anomalies or trends.' },
        { step: 'Automatic distribution', detail: 'PDF report generated and automatically sent every Monday morning at 8am.' },
      ],
      timeline: '2 weeks setup, reports from next Monday',
    },
  ],
};

export default function TechStack({ lang }: { lang: Lang }) {
  const [selectedCategory, setSelectedCategory] = useState<Category>('sales');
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
