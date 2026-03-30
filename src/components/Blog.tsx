import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, ArrowRight, Tag, Search } from 'lucide-react';
import type { Lang } from '../App';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  content: string[];
}

const categories = {
  FR: ['Tous', 'Cold Email', 'LinkedIn', 'Automatisation', 'Stratégie', 'Délivrabilité', 'IA'],
  EN: ['All', 'Cold Email', 'LinkedIn', 'Automation', 'Strategy', 'Deliverability', 'AI'],
};

const articles: Record<string, Article[]> = {
  FR: [
    {
      id: 'cold-email-2025',
      title: 'Cold Email en 2025 : les 7 règles d\'or pour éviter le spam',
      excerpt: 'La délivrabilité est devenue le nerf de la guerre en prospection email. Découvrez les fondamentaux techniques et rédactionnels pour que vos emails arrivent en boîte principale.',
      category: 'Cold Email',
      readTime: '8 min',
      date: '28 Fév 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'La prospection par email reste le canal le plus rentable en B2B, mais les règles du jeu ont radicalement changé. En 2025, Google et Microsoft appliquent des filtres anti-spam de plus en plus stricts. Voici les 7 règles d\'or qui font la différence entre un email lu et un email en spam.',
        '1. Infrastructure avant tout. Avant d\'envoyer un seul email, votre infrastructure technique doit être irréprochable. SPF, DKIM et DMARC ne sont plus optionnels : ils sont obligatoires. Chez Sparkflow, nous configurons des domaines dédiés avec warm-up progressif sur 14 jours minimum. Un domaine "froid" envoyant 500 emails dès le premier jour sera immédiatement blacklisté.',
        '2. La rotation de domaines. Utiliser un seul domaine d\'envoi est risqué. Nous recommandons 3 à 5 domaines en rotation pour répartir le volume et protéger votre domaine principal. Si un domaine est compromis, les autres prennent le relais sans interruption de campagne.',
        '3. Le volume progressif. Commencez par 20-30 emails/jour par boîte et augmentez de 10-15% par semaine. La montée en charge doit être naturelle aux yeux des filtres. Un pic soudain de volume est le signal d\'alerte n°1 pour les algorithmes anti-spam.',
        '4. La personnalisation au-delà du prénom."{Prénom}, j\'ai vu que..." ne suffit plus. Les meilleurs taux de réponse (8-12%) viennent de la personnalisation contextuelle : actualité de l\'entreprise, recrutement en cours, levée de fonds récente. L\'IA permet aujourd\'hui d\'automatiser cette recherche à grande échelle.',
        '5. Le copywriting conversationnel. Oubliez les emails de 300 mots avec des CTA agressifs. Les emails qui performent en 2025 sont courts (60-80 mots), conversationnels et posent une question ouverte. Le but n\'est pas de vendre, mais d\'obtenir une réponse.',
        '6. Le suivi intelligent.80% des réponses arrivent entre le 3ème et le 5ème point de contact. Mais attention : chaque relance doit apporter une nouvelle valeur (étude de cas, insight marché, donnée pertinente). Relancer avec "Avez-vous vu mon précédent email ?" est contre-productif.',
        '7. L\'analyse continue. Chaque campagne est une source de données. Taux d\'ouverture, taux de réponse, taux de bounce. chaque métrique raconte une histoire. L\'A/B testing systématique sur les objets, les accroches et les CTA permet d\'améliorer les performances de 20-40% en 8 semaines.',
      ],
    },
    {
      id: 'linkedin-outreach',
      title: 'LinkedIn + Email : la combinaison gagnante pour le B2B',
      excerpt: 'Pourquoi le multicanal est devenu incontournable et comment orchestrer LinkedIn et email pour multiplier par 3 votre taux de réponse.',
      category: 'LinkedIn',
      readTime: '6 min',
      date: '15 Fév 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'Les acheteurs B2B sont sollicités sur tous les canaux. Un email seul a un taux de réponse moyen de 3-5%. Combinez-le avec LinkedIn et ce taux grimpe à 12-18%. Voici comment orchestrer cette stratégie multicanale.',
        'Le séquençage optimal. Jour 1 : visite du profil LinkedIn + demande de connexion personnalisée. Jour 3 : premier email à froid avec référence à LinkedIn. Jour 5 : message LinkedIn si connexion acceptée. Jour 8 : relance email avec valeur ajoutée. Ce séquençage crée un effet de "présence" naturel sans être intrusif.',
        'La personnalisation LinkedIn. Votre profil LinkedIn est votre landing page. Avant toute campagne d\'outreach, optimisez votre profil : photo professionnelle, titre orienté valeur client (pas votre poste), résumé centré sur les problèmes que vous résolvez. Un prospect qui reçoit votre email vérifiera votre LinkedIn dans 70% des cas.',
        'Les limites à respecter. LinkedIn limite les actions quotidiennes : 80-100 visites de profils, 20-25 demandes de connexion, 50-70 messages. Dépasser ces seuils risque la restriction de compte. L\'automatisation intelligente respecte ces limites tout en maximisant le volume utile.',
        'Le contenu comme levier. Publier régulièrement sur LinkedIn (2-3 posts/semaine) renforce votre crédibilité. Quand un prospect reçoit votre email et visite votre profil, il doit voir un historique de publications pertinentes. Cela transforme un inconnu en expert de confiance.',
        'Mesurer l\'impact. Trackez les métriques par canal ET en cross-canal. Un prospect peut ouvrir votre email, visiter votre LinkedIn, puis répondre à un deuxième email. L\'attribution au dernier clic est trompeuse. Notre dashboard Sparkflow mesure l\'impact combiné pour une vision réaliste du ROI.',
      ],
    },
    {
      id: 'automatisation-prospection',
      title: 'Automatisation de la prospection : par où commencer ?',
      excerpt: 'De l\'envoi manuel à la machine de prospection automatisée : le guide étape par étape pour les PME qui veulent scaler leur acquisition B2B.',
      category: 'Automatisation',
      readTime: '10 min',
      date: '5 Fév 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'Vous envoyez encore vos emails de prospection un par un depuis Gmail ? Vous notez vos leads sur un fichier Excel ? Il est temps de passer à la vitesse supérieure. L\'automatisation n\'est plus réservée aux grandes entreprises. voici comment les PME peuvent en bénéficier.',
        'Étape 1 : Le CRM. Tout commence par un CRM adapté. HubSpot (gratuit), Pipedrive ou Folk pour les petites équipes. L\'objectif : centraliser chaque interaction avec chaque prospect. Sans CRM, vous perdez des opportunités et répétez vos efforts.',
        'Étape 2 : L\'enrichissement de données. Des outils comme Apollo, Lusha ou Dropcontact permettent de passer d\'une liste de noms d\'entreprises à une base de données complète avec emails vérifiés, téléphones et informations clés. Le taux de bounce acceptable est inférieur à 3%.',
        'Étape 3 : Les séquences automatisées. Des plateformes comme Lemlist, Instantly ou La Growth Machine permettent de créer des séquences multicanales automatisées. Programmez vos emails, relances et actions LinkedIn une fois, et le système travaille pour vous 24/7.',
        'Étape 4 : Les workflows n8n. Pour les entreprises qui veulent aller plus loin, n8n permet de connecter tous vos outils. Nouveau lead sur votre site ? Il est automatiquement ajouté au CRM, enrichi, et intégré dans une séquence de nurturing. Zéro intervention manuelle.',
        'Étape 5 : L\'IA pour la personnalisation. L\'IA générative permet de créer des emails personnalisés à grande échelle. Analyse du site web du prospect, de ses publications LinkedIn, de ses actualités. chaque email est unique tout en étant envoyé automatiquement.',
        'Le piège à éviter. L\'automatisation sans stratégie est du spam automatisé. La technologie est un amplificateur : si votre message est mauvais, l\'automatisation ne fera qu\'amplifier un mauvais signal. Commencez toujours par valider votre message manuellement avant d\'automatiser.',
      ],
    },
    {
      id: 'icp-ciblage',
      title: 'Comment définir votre ICP et cibler les bons prospects',
      excerpt: 'Le ciblage est la base de toute stratégie d\'outbound réussie. Apprenez à construire votre Ideal Customer Profile pour ne prospecter que les entreprises à fort potentiel.',
      category: 'Stratégie',
      readTime: '7 min',
      date: '20 Jan 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'En prospection B2B, la qualité du ciblage détermine 80% du résultat. Envoyer le meilleur email au mauvais prospect est une perte de temps. L\'ICP (Ideal Customer Profile) est le fondement de toute stratégie d\'outbound performante.',
        'Qu\'est-ce qu\'un ICP ?. L\'ICP n\'est pas un persona marketing. C\'est le profil d\'entreprise qui tire le maximum de valeur de votre solution ET qui a la capacité d\'acheter. Il se définit selon des critères firmographiques (taille, secteur, CA), technographiques (outils utilisés) et comportementaux (signaux d\'achat).',
        'Analyser vos meilleurs clients. Vos 10 meilleurs clients actuels contiennent toutes les réponses. Quelle est leur taille moyenne ? Leur secteur ? Quel problème les a poussés à acheter ? En combien de temps ont-ils signé ? Ces patterns forment la base de votre ICP.',
        'Les signaux d\'achat. Un ICP performant intègre des signaux dynamiques : recrutement en cours (le prospect grandit), levée de fonds récente (il a du budget), changement de direction (nouveau décisionnaire ouvert au changement). Ces signaux peuvent être trackés automatiquement avec des outils comme Pharow ou Sales Navigator.',
        'Segmenter pour mieux cibler. Ne créez pas un seul ICP mais 2-3 segments avec des messages adaptés. Un CTO de startup tech et un directeur commercial de PME industrielle n\'ont pas les mêmes douleurs, même s\'ils peuvent tous deux bénéficier de votre solution.',
        'Valider et itérer. Votre ICP n\'est jamais figé. Après chaque campagne, analysez quels segments ont le meilleur taux de réponse et de conversion. Affinez continuellement votre ciblage. Les meilleures équipes outbound revoient leur ICP tous les trimestres.',
      ],
    },
    {
      id: 'delivrabilite-guide',
      title: 'Le guide complet de la délivrabilité email en B2B',
      excerpt: 'SPF, DKIM, DMARC, warm-up, réputation d\'expéditeur : tout ce que vous devez maîtriser pour que vos emails arrivent en boîte de réception et pas en spam.',
      category: 'Délivrabilité',
      readTime: '12 min',
      date: '10 Mars 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'En prospection B2B, envoyer un email ne suffit pas. encore faut-il qu\'il arrive. La délivrabilité est le facteur invisible qui sépare les campagnes qui génèrent des rendez-vous de celles qui finissent dans le néant numérique. Ce guide couvre tout ce que vous devez savoir pour construire une infrastructure email irréprochable.',
        'Comprendre la délivrabilité. La délivrabilité n\'est pas binaire. Ce n\'est pas "livré" ou "pas livré". Il existe un spectre : boîte de réception principale, onglet Promotions, onglet Social, dossier spam, ou blocage total. Votre objectif est la boîte principale. En 2025, les fournisseurs email utilisent des centaines de signaux pour décider où placer chaque email.',
        'SPF (Sender Policy Framework). Le SPF est un enregistrement DNS qui indique quels serveurs sont autorisés à envoyer des emails pour votre domaine. Sans SPF, n\'importe qui peut usurper votre adresse. Configuration : ajoutez un enregistrement TXT dans votre DNS avec les IP de vos serveurs d\'envoi. Erreur courante : dépasser la limite de 10 lookups DNS, ce qui invalide silencieusement votre SPF.',
        'DKIM (DomainKeys Identified Mail). DKIM ajoute une signature cryptographique à chaque email, prouvant qu\'il n\'a pas été altéré en transit. Le serveur destinataire vérifie cette signature contre votre clé publique (publiée en DNS). Sans DKIM, vos emails sont considérés comme potentiellement falsifiés. La plupart des outils d\'envoi (Lemlist, Instantly) génèrent automatiquement vos clés DKIM.',
        'DMARC (Domain-based Message Authentication). DMARC est la couche qui lie SPF et DKIM ensemble. Il dit au serveur destinataire : "Si un email prétend venir de mon domaine mais échoue SPF ET DKIM, voici ce que vous devez faire." Les politiques vont de "none" (observer) à "quarantine" (spam) puis "reject" (bloquer). Commencez par "none" pour analyser, puis passez à "quarantine" après 2-4 semaines de monitoring.',
        'Le warm-up : la patience qui paie. Un domaine neuf envoyant 200 emails le premier jour sera immédiatement flaggé. Le warm-up est un processus graduel de 2 à 4 semaines. Semaine 1 : 10-20 emails/jour. Semaine 2 : 30-50. Semaine 3 : 80-120. Semaine 4 : volume cible. Utilisez des outils comme Warmbox ou les fonctions intégrées de Lemlist/Instantly pour automatiser ce processus avec de vrais échanges (envoi + réponse).',
        'La rotation de domaines et boîtes mail. Ne mettez jamais tous vos œufs dans le même panier. Si votre domaine unique est blacklisté, vous perdez tout. Stratégie recommandée : 3-5 domaines dédiés à la prospection (jamais votre domaine principal), 3-5 boîtes mail par domaine, rotation automatique entre les boîtes. Coût : environ 5-10€/mois par domaine, un investissement dérisoire comparé au risque.',
        'La réputation d\'expéditeur. Google et Microsoft attribuent un "score de réputation" à chaque domaine et IP. Ce score est influencé par : le taux de bounce (gardez-le sous 3%), le taux de plainte spam (sous 0.1%), le taux d\'engagement (ouvertures, clics, réponses), la cohérence du volume d\'envoi. Un score dégradé prend des semaines à restaurer. Mieux vaut prévenir que guérir.',
        'Les pièges cachés. Attention aux "spam traps" : des adresses email créées par les FAI spécifiquement pour détecter les spammeurs. Elles se trouvent dans les bases de données achetées ou scrapées sans vérification. Solution : vérifiez systématiquement chaque email avec un outil de vérification (ZeroBounce, NeverBounce) avant envoi. Un seul spam trap peut ruiner la réputation de tout votre domaine.',
        'Les métriques à surveiller. Taux de bounce : < 3% (hard bounce = adresses invalides). Taux de plainte spam : < 0.1%. Taux d\'ouverture : indicateur de pertinence du sujet + bonne délivrabilité. Taux de désinscription : normal jusqu\'à 0.5%, alarmant au-delà. Score Sender : utilisez Google Postmaster Tools et Microsoft SNDS pour monitorer votre réputation en temps réel.',
        'Checklist avant chaque campagne. 1) Vérifier que SPF, DKIM et DMARC sont correctement configurés. 2) S\'assurer que le warm-up est terminé (minimum 14 jours). 3) Vérifier chaque email de la liste (bounce rate prédictif < 3%). 4) Tester l\'email avec Mail-Tester. com (score minimum 8/10). 5) Configurer la rotation de boîtes mail. 6) Programmer un volume progressif pour la première semaine. Chez Sparkflow, cette checklist est notre standard avant chaque nouveau client.',
      ],
    },
    {
      id: 'ia-prospection-b2b',
      title: 'L\'IA dans la prospection B2B : au-delà du hype, les cas d\'usage concrets',
      excerpt: 'Comment les équipes commerciales les plus performantes utilisent réellement l\'intelligence artificielle pour prospecter plus efficacement, personnaliser à l\'échelle et closer plus de deals.',
      category: 'IA',
      readTime: '14 min',
      date: '1 Mars 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'L\'intelligence artificielle dans la vente B2B est passée du buzzword à l\'outil indispensable en moins de deux ans. Mais entre les promesses marketing et la réalité terrain, il y a un gouffre. Ce guide détaille les cas d\'usage concrets qui génèrent un vrai ROI pour les équipes commerciales, avec des exemples tirés de notre expérience chez Sparkflow.',
        'La recherche de prospects augmentée. Le cas d\'usage le plus immédiat de l\'IA est l\'enrichissement de données prospects. Avant l\'IA : un commercial passait 30 minutes par prospect pour comprendre son entreprise, son rôle, ses enjeux. Avec l\'IA : Claude ou ChatGPT analyse le site web, le profil LinkedIn, les publications récentes et les communiqués de presse en 30 secondes. Le commercial reçoit un brief structuré : secteur, taille, enjeux probables, signaux d\'achat, angle d\'approche recommandé.',
        'La personnalisation à l\'échelle. C\'est le game changer. L\'IA permet de créer des emails qui semblent écrits à la main pour chaque prospect, mais à un volume de centaines par jour. Le processus : 1) Scraper les informations clés du prospect (entreprise, poste, actualités). 2) Alimenter un prompt IA avec ces données + votre proposition de valeur. 3) L\'IA génère une accroche personnalisée unique. 4) Intégrer automatiquement dans votre séquence email. Résultat typique : passage de 3% à 8-12% de taux de réponse.',
        'Le scoring prédictif. L\'IA excelle dans l\'identification des prospects les plus susceptibles de convertir. En analysant vos données historiques (quels prospects sont devenus clients, pourquoi, en combien de temps), un modèle prédictif peut scorer chaque nouveau prospect. Chez Sparkflow, nous utilisons n8n pour orchestrer ce scoring : les données Apollo sont croisées avec les critères ICP, pondérées par les signaux d\'achat actifs, et chaque prospect reçoit un score de 0 à 100. Les commerciaux se concentrent sur les prospects scorés 70+.',
        'L\'analyse de réponses et le sentiment. Quand vous envoyez des centaines d\'emails, analyser chaque réponse manuellement est impossible. L\'IA peut classifier automatiquement les réponses : intéressé (booker un RDV), intéressé plus tard (nurturing), pas intéressé (retirer), hors cible (affiner l\'ICP), réponse automatique (ignorer). Cette classification permet de router instantanément chaque réponse vers le bon workflow : calendrier, séquence de nurturing, ou retrait de la liste.',
        'La rédaction de séquences complètes. Au-delà de la première accroche, l\'IA peut rédiger des séquences complètes de 4-5 emails avec une progression logique. Email 1 : accroche personnalisée + question ouverte. Email 2 : partage d\'un insight marché pertinent. Email 3 : étude de cas similaire au prospect. Email 4 : angle différent (vidéo personnalisée, événement). Email 5 : breakup email créant l\'urgence. Le prompt doit inclure votre ton de voix, votre proposition de valeur, et des exemples de messages qui ont fonctionné.',
        'L\'optimisation par A/B testing assisté. L\'IA accélère drastiquement les cycles d\'A/B testing. Au lieu de tester une variable à la fois pendant des semaines, l\'IA peut : générer 10 variantes d\'objets d\'email en 30 secondes, proposer des hypothèses basées sur les performances passées, identifier les patterns qui corrèlent avec les meilleurs taux de réponse. Après 2-3 cycles de test, vous avez identifié vos winning patterns 5x plus vite qu\'avec une approche manuelle.',
        'Les limites et les risques. L\'IA n\'est pas magique. Les principaux risques : le "AI slop", des messages qui sonnent génériques malgré la personnalisation. Solution : toujours relire et ajuster les outputs. La sur-automatisation : automatiser un mauvais message à grande échelle fait plus de dégâts que de bien. L\'hallucination : l\'IA peut inventer des faits sur un prospect. Toujours vérifier les données critiques. La dépendance : si votre équipe ne comprend pas les fondamentaux de la prospection, l\'IA ne compensera pas.',
        'Le stack IA recommandé pour la prospection. Voici le stack que nous utilisons chez Sparkflow : Claude (Anthropic) pour la rédaction et l\'analyse de données complexes. Apollo.io pour l\'enrichissement de données prospects. n8n pour orchestrer les workflows (scraping → enrichissement → scoring → personnalisation → envoi). Lemlist pour l\'envoi multicanal avec variables dynamiques. Ce stack coûte environ 200-400€/mois et remplace facilement 2-3 heures de travail manuel quotidien par commercial.',
        'Commencer petit, itérer vite. Ne tentez pas d\'automatiser toute votre prospection avec l\'IA d\'un coup. Commencez par un cas d\'usage : la personnalisation des accroches. Mesurez l\'impact pendant 2 semaines. Si le taux de réponse augmente, ajoutez le scoring. Puis l\'analyse de réponses. Chaque couche doit prouver sa valeur avant d\'ajouter la suivante. C\'est exactement l\'approche que nous appliquons avec chaque client Sparkflow.',
      ],
    },
    {
      id: 'erreurs-outbound',
      title: 'Les 10 erreurs fatales en outbound B2B (et comment les éviter)',
      excerpt: 'Après avoir audité des dizaines de campagnes outbound, voici les erreurs les plus fréquentes qui sabotent les résultats, et les solutions concrètes pour chacune.',
      category: 'Stratégie',
      readTime: '11 min',
      date: '5 Jan 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'L\'outbound B2B est un canal puissant, mais exigeant. Une seule erreur peut transformer une campagne prometteuse en fiasco complet. Après avoir audité et optimisé des dizaines de campagnes chez Sparkflow, nous avons identifié les 10 erreurs les plus destructrices, et leurs solutions.',
        'Erreur 1 : cibler trop large. Le réflexe naturel est de vouloir toucher un maximum de personnes. "Plus de volume = plus de résultats." Faux. Un message générique envoyé à 10 000 prospects performera toujours moins bien qu\'un message ultra-ciblé envoyé à 500. Solution : définissez 2-3 ICP précis avec des critères mesurables (taille, secteur, techno utilisée, signaux d\'achat). Testez chaque segment séparément. Le segment qui répond le mieux mérite tout votre volume.',
        'Erreur 2 : négliger l\'infrastructure technique. Beaucoup d\'équipes commencent à envoyer depuis leur domaine principal sans warm-up. Résultat : 60-80% des emails en spam dès la première semaine, et un domaine principal potentiellement blacklisté pour des mois. Solution : domaines dédiés, warm-up de 14-21 jours, rotation de boîtes mail, monitoring quotidien de la délivrabilité.',
        'Erreur 3 : le copywriting égocentrique. "Nous sommes leaders dans...", "Notre solution innovante...", "Depuis 15 ans nous...". personne ne lit ça. Le prospect ne se soucie pas de vous, il se soucie de ses problèmes. Solution : chaque email doit commencer par le prospect, pas par vous. Parlez de ses enjeux, ses douleurs, son contexte. Votre solution n\'arrive qu\'en second plan, comme la réponse naturelle à son problème.',
        'Erreur 4 : des emails trop longs. Un email de prospection n\'est pas une brochure. Au-delà de 100 mots, le taux de réponse chute drastiquement. En 2025, les décideurs scannent leurs emails en 3-5 secondes. Solution : 60-80 mots maximum. Une seule idée par email. Un seul CTA (question ouverte, jamais "Êtes-vous disponible mardi à 14h ?"). Testez : si vous ne pouvez pas lire votre email à voix haute en 20 secondes, il est trop long.',
        'Erreur 5 : abandonner trop tôt. 44% des commerciaux abandonnent après un seul email sans réponse. Or, 80% des ventes nécessitent au minimum 5 points de contact. Solution : construisez des séquences de 5-7 touchpoints sur 3-4 semaines. Chaque relance apporte une nouvelle valeur : étude de cas, donnée marché, témoignage client, invitation événement. Ne relancez JAMAIS avec "Avez-vous vu mon précédent email ?".',
        'Erreur 6 : ignorer le multicanal. Envoyer uniquement des emails, c\'est se priver de 60% d\'impact potentiel. LinkedIn, le téléphone et même la vidéo personnalisée sont des multiplicateurs de réponse. Solution : intégrez au minimum LinkedIn à vos séquences email. Visite de profil J+1, demande de connexion J+3, message InMail J+7. Les prospects contactés sur 2+ canaux ont un taux de conversion 3x supérieur.',
        'Erreur 7 : pas d\'A/B testing. Envoyer la même séquence pendant des mois sans tester de variantes est un gaspillage de données. Chaque campagne est une opportunité d\'apprentissage. Solution : testez systématiquement un élément par campagne. Semaine 1-2 : testez 2 objets d\'email. Semaine 3-4 : testez 2 accroches avec l\'objet gagnant. Semaine 5-6 : testez 2 CTA. En 6 semaines, vous avez une séquence optimisée qui performe 30-50% mieux que l\'originale.',
        'Erreur 8 : des listes de prospects non vérifiées. Envoyer à des emails invalides génère des bounces, qui dégradent votre réputation d\'expéditeur. Au-delà de 5% de bounce rate, votre domaine est en danger. Solution : vérifiez CHAQUE email avant envoi avec un outil de vérification (ZeroBounce, NeverBounce, MillionVerifier). Coût : 0.003-0.01€ par vérification. ROI : infini comparé au coût de reconstruction d\'une réputation de domaine.',
        'Erreur 9 : ne pas mesurer les bonnes métriques. Le taux d\'ouverture seul ne veut rien dire (il peut être artificiellement gonflé par les pixels de tracking ou les bots de sécurité). Les métriques qui comptent vraiment : taux de réponse positif (objectif : 5-15%), taux de RDV bookés, taux de conversion RDV → client, CAC (coût d\'acquisition client) par canal. Solution : construisez un dashboard qui suit le funnel complet, de l\'envoi au closing.',
        'Erreur 10 : traiter l\'outbound comme un one-shot. L\'outbound n\'est pas une campagne ponctuelle, c\'est un système continu. Les meilleures équipes outbound traitent leurs campagnes comme un produit : itérations constantes, tests hebdomadaires, analyse mensuelle approfondie, révision trimestrielle de l\'ICP. Solution : engagez-vous sur un minimum de 3 mois. Le premier mois est de l\'apprentissage, le deuxième de l\'optimisation, le troisième du scaling. C\'est exactement pourquoi notre programme Sparkflow est structuré sur 9+ semaines.',
      ],
    },
  ],
  EN: [
    {
      id: 'cold-email-2025',
      title: 'Cold Email in 2025: The 7 Golden Rules to Avoid Spam',
      excerpt: 'Deliverability has become the key to successful email prospecting. Discover the technical and copywriting fundamentals to land in the primary inbox.',
      category: 'Cold Email',
      readTime: '8 min',
      date: 'Feb 28, 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'Email prospecting remains the most cost-effective B2B channel, but the rules have changed dramatically. In 2025, Google and Microsoft apply increasingly strict anti-spam filters. Here are the 7 golden rules that make the difference between an email that gets read and one that lands in spam.',
        '1. Infrastructure first. Before sending a single email, your technical infrastructure must be flawless. SPF, DKIM and DMARC are no longer optional: they are mandatory. At Sparkflow, we set up dedicated domains with progressive warm-up over a minimum of 14 days. A "cold" domain sending 500 emails on day one will be immediately blacklisted.',
        '2. Domain rotation. Using a single sending domain is risky. We recommend 3 to 5 domains in rotation to spread volume and protect your main domain. If one domain is compromised, the others take over without campaign interruption.',
        '3. Progressive volume. Start with 20-30 emails/day per inbox and increase by 10-15% per week. The ramp-up must look natural to filters. A sudden spike in volume is the #1 alert signal for anti-spam algorithms.',
        '4. Personalization beyond the first name."{First name}, I saw that..." is no longer enough. The best response rates (8-12%) come from contextual personalization: company news, current hiring, recent funding round. AI now makes it possible to automate this research at scale.',
        '5. Conversational copywriting. Forget 300-word emails with aggressive CTAs. Emails that perform in 2025 are short (60-80 words), conversational and ask an open question. The goal is not to sell, but to get a reply.',
        '6. Smart follow-up.80% of replies come between the 3rd and 5th touchpoint. But each follow-up must bring new value (case study, market insight, relevant data). Following up with "Did you see my previous email?" is counterproductive.',
        '7. Continuous analysis. Every campaign is a data source. Open rate, reply rate, bounce rate. each metric tells a story. Systematic A/B testing on subject lines, hooks and CTAs improves performance by 20-40% in 8 weeks.',
      ],
    },
    {
      id: 'linkedin-outreach',
      title: 'LinkedIn + Email: The Winning B2B Combination',
      excerpt: 'Why multichannel is now essential and how to orchestrate LinkedIn and email to triple your response rate.',
      category: 'LinkedIn',
      readTime: '6 min',
      date: 'Feb 15, 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'B2B buyers are solicited across every channel. A standalone email has an average response rate of 3-5%. Combine it with LinkedIn and that rate jumps to 12-18%. Here is how to orchestrate this multichannel strategy.',
        'Optimal sequencing. Day 1: LinkedIn profile visit + personalized connection request. Day 3: first cold email referencing LinkedIn. Day 5: LinkedIn message if connection accepted. Day 8: follow-up email with added value. This sequencing creates a natural "presence" effect without being intrusive.',
        'LinkedIn personalization. Your LinkedIn profile is your landing page. Before any outreach campaign, optimize your profile: professional photo, value-oriented headline (not your job title), summary focused on problems you solve. A prospect who receives your email will check your LinkedIn 70% of the time.',
        'Limits to respect. LinkedIn limits daily actions: 80-100 profile visits, 20-25 connection requests, 50-70 messages. Exceeding these thresholds risks account restriction. Smart automation respects these limits while maximizing useful volume.',
        'Content as leverage. Posting regularly on LinkedIn (2-3 posts/week) reinforces your credibility. When a prospect receives your email and visits your profile, they should see a history of relevant posts. This transforms a stranger into a trusted expert.',
        'Measuring impact. Track metrics per channel AND cross-channel. A prospect may open your email, visit your LinkedIn, then reply to a second email. Last-click attribution is misleading. Our Sparkflow dashboard measures combined impact for a realistic view of ROI.',
      ],
    },
    {
      id: 'automatisation-prospection',
      title: 'Prospecting Automation: Where to Start?',
      excerpt: 'From manual sending to automated prospecting machine: the step-by-step guide for SMBs wanting to scale their B2B acquisition.',
      category: 'Automation',
      readTime: '10 min',
      date: 'Feb 5, 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'Still sending prospecting emails one by one from Gmail? Tracking leads in an Excel file? It is time to level up. Automation is no longer reserved for large enterprises. here is how SMBs can benefit.',
        'Step 1: The CRM. Everything starts with a suitable CRM. HubSpot (free), Pipedrive or Folk for small teams. The goal: centralize every interaction with every prospect. Without a CRM, you lose opportunities and duplicate efforts.',
        'Step 2: Data enrichment. Tools like Apollo, Lusha or Dropcontact let you go from a list of company names to a complete database with verified emails, phone numbers and key information. Acceptable bounce rate is below 3%.',
        'Step 3: Automated sequences. Platforms like Lemlist, Instantly or La Growth Machine let you create automated multichannel sequences. Program your emails, follow-ups and LinkedIn actions once, and the system works for you 24/7.',
        'Step 4: n8n workflows. For companies wanting to go further, n8n connects all your tools. New lead on your website? They are automatically added to your CRM, enriched, and integrated into a nurturing sequence. Zero manual intervention.',
        'Step 5: AI for personalization. Generative AI enables personalized emails at scale. Analysis of the prospect\'s website, LinkedIn posts, company news. each email is unique while being sent automatically.',
        'The trap to avoid. Automation without strategy is automated spam. Technology is an amplifier: if your message is bad, automation will only amplify a bad signal. Always validate your message manually before automating.',
      ],
    },
    {
      id: 'icp-ciblage',
      title: 'How to Define Your ICP and Target the Right Prospects',
      excerpt: 'Targeting is the foundation of every successful outbound strategy. Learn how to build your Ideal Customer Profile to prospect only high-potential companies.',
      category: 'Strategy',
      readTime: '7 min',
      date: 'Jan 20, 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'In B2B prospecting, targeting quality determines 80% of results. Sending the best email to the wrong prospect is a waste of time. The ICP (Ideal Customer Profile) is the foundation of every high-performing outbound strategy.',
        'What is an ICP?. The ICP is not a marketing persona. It is the company profile that gets maximum value from your solution AND has the ability to buy. It is defined by firmographic criteria (size, industry, revenue), technographic criteria (tools used) and behavioral criteria (buying signals).',
        'Analyze your best clients. Your 10 best current clients contain all the answers. What is their average size? Their industry? What problem drove them to buy? How long did it take them to sign? These patterns form the basis of your ICP.',
        'Buying signals. A high-performing ICP includes dynamic signals: active hiring (the prospect is growing), recent funding (they have budget), leadership change (new decision-maker open to change). These signals can be tracked automatically with tools like Pharow or Sales Navigator.',
        'Segment for better targeting. Don\'t create a single ICP but 2-3 segments with adapted messages. A startup CTO and an industrial SMB sales director don\'t have the same pain points, even if they can both benefit from your solution.',
        'Validate and iterate. Your ICP is never set in stone. After each campaign, analyze which segments have the best response and conversion rates. Continuously refine your targeting. The best outbound teams review their ICP every quarter.',
      ],
    },
    {
      id: 'delivrabilite-guide',
      title: 'The Complete Guide to B2B Email Deliverability',
      excerpt: 'SPF, DKIM, DMARC, warm-up, sender reputation: everything you need to master to land in the inbox, not spam.',
      category: 'Deliverability',
      readTime: '12 min',
      date: 'Mar 10, 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'In B2B prospecting, sending an email is not enough. it needs to arrive. Deliverability is the invisible factor that separates campaigns that generate meetings from those that disappear into digital oblivion. This guide covers everything you need to build a flawless email infrastructure.',
        'Understanding deliverability. Deliverability is not binary. It is not "delivered" or "not delivered." There is a spectrum: primary inbox, Promotions tab, Social tab, spam folder, or total block. Your goal is the primary inbox. In 2025, email providers use hundreds of signals to decide where to place each email.',
        'SPF (Sender Policy Framework). SPF is a DNS record that indicates which servers are authorized to send emails for your domain. Without SPF, anyone can spoof your address. Setup: add a TXT record in your DNS with the IPs of your sending servers. Common mistake: exceeding the 10 DNS lookup limit, which silently invalidates your SPF.',
        'DKIM (DomainKeys Identified Mail). DKIM adds a cryptographic signature to each email, proving it was not altered in transit. The receiving server verifies this signature against your public key (published in DNS). Without DKIM, your emails are considered potentially forged. Most sending tools (Lemlist, Instantly) automatically generate your DKIM keys.',
        'DMARC (Domain-based Message Authentication). DMARC is the layer that ties SPF and DKIM together. It tells the receiving server: "If an email claims to be from my domain but fails SPF AND DKIM, here is what you should do." Policies range from "none" (observe) to "quarantine" (spam) then "reject" (block). Start with "none" to analyze, then switch to "quarantine" after 2-4 weeks of monitoring.',
        'Warm-up: patience pays off. A new domain sending 200 emails on day one will be immediately flagged. Warm-up is a gradual process of 2 to 4 weeks. Week 1: 10-20 emails/day. Week 2: 30-50. Week 3: 80-120. Week 4: target volume. Use tools like Warmbox or built-in functions of Lemlist/Instantly to automate this process with real exchanges (send + reply).',
        'Domain and mailbox rotation. Never put all your eggs in one basket. If your single domain gets blacklisted, you lose everything. Recommended strategy: 3-5 domains dedicated to prospecting (never your main domain), 3-5 mailboxes per domain, automatic rotation between mailboxes. Cost: about $5-10/month per domain, a negligible investment compared to the risk.',
        'Sender reputation. Google and Microsoft assign a "reputation score" to each domain and IP. This score is influenced by: bounce rate (keep it under 3%), spam complaint rate (under 0.1%), engagement rate (opens, clicks, replies), sending volume consistency. A degraded score takes weeks to restore. Prevention is better than cure.',
        'Hidden traps. Watch out for "spam traps": email addresses created by ISPs specifically to detect spammers. They are found in purchased or unverified scraped databases. Solution: systematically verify each email with a verification tool (ZeroBounce, NeverBounce) before sending. A single spam trap can ruin the reputation of your entire domain.',
        'Pre-campaign checklist. 1) Verify SPF, DKIM and DMARC are correctly configured. 2) Ensure warm-up is complete (minimum 14 days). 3) Verify each email on the list (predicted bounce rate < 3%). 4) Test the email with Mail-Tester. com (minimum score 8/10). 5) Configure mailbox rotation. 6) Schedule progressive volume for the first week. At Sparkflow, this checklist is our standard before every new client.',
      ],
    },
    {
      id: 'ia-prospection-b2b',
      title: 'AI in B2B Prospecting: Beyond the Hype, Real Use Cases',
      excerpt: 'How top-performing sales teams actually use artificial intelligence to prospect more effectively, personalize at scale, and close more deals.',
      category: 'AI',
      readTime: '14 min',
      date: 'Mar 1, 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'Artificial intelligence in B2B sales has gone from buzzword to essential tool in less than two years. But between marketing promises and ground reality, there is a gap. This guide details the concrete use cases that generate real ROI for sales teams, with examples from our experience at Sparkflow.',
        'Augmented prospect research. The most immediate AI use case is prospect data enrichment. Before AI: a salesperson spent 30 minutes per prospect understanding their company, role, and challenges. With AI: Claude or ChatGPT analyzes the website, LinkedIn profile, recent publications and press releases in 30 seconds. The salesperson receives a structured brief: sector, size, likely challenges, buying signals, recommended approach angle.',
        'Personalization at scale. This is the game changer. AI enables creating emails that seem handwritten for each prospect, but at a volume of hundreds per day. The process: 1) Scrape key prospect information (company, position, news). 2) Feed an AI prompt with this data + your value proposition. 3) AI generates a unique personalized opening. 4) Automatically integrate into your email sequence. Typical result: going from 3% to 8-12% response rate.',
        'Predictive scoring. AI excels at identifying prospects most likely to convert. By analyzing your historical data (which prospects became clients, why, how long it took), a predictive model can score each new prospect. At Sparkflow, we use n8n to orchestrate this scoring: Apollo data is crossed with ICP criteria, weighted by active buying signals, and each prospect receives a score from 0 to 100. Salespeople focus on prospects scored 70+.',
        'Response analysis and sentiment. When you send hundreds of emails, manually analyzing each response is impossible. AI can automatically classify responses: interested (book a meeting), interested later (nurturing), not interested (remove), off-target (refine ICP), auto-reply (ignore). This classification enables instantly routing each response to the right workflow: calendar, nurturing sequence, or list removal.',
        'Complete sequence writing. Beyond the first hook, AI can write complete 4-5 email sequences with logical progression. Email 1: personalized opening + open question. Email 2: share a relevant market insight. Email 3: case study similar to the prospect. Email 4: different angle (personalized video, event). Email 5: breakup email creating urgency. The prompt must include your tone of voice, value proposition, and examples of messages that have worked.',
        'AI-assisted A/B testing optimization. AI drastically accelerates A/B testing cycles. Instead of testing one variable at a time for weeks, AI can: generate 10 email subject variations in 30 seconds, propose hypotheses based on past performance, identify patterns that correlate with the best response rates. After 2-3 test cycles, you have identified your winning patterns 5x faster than with a manual approach.',
        'Limitations and risks. AI is not magic. The main risks: "AI slop", messages that sound generic despite personalization. Solution: always review and adjust outputs. Over-automation: automating a bad message at scale does more damage than good. Hallucination: AI can invent facts about a prospect. Always verify critical data. Dependency: if your team does not understand prospecting fundamentals, AI will not compensate.',
        'Recommended AI stack for prospecting. Here is the stack we use at Sparkflow: Claude (Anthropic) for writing and complex data analysis. Apollo.io for prospect data enrichment. n8n to orchestrate workflows (scraping → enrichment → scoring → personalization → sending). Lemlist for multichannel sending with dynamic variables. This stack costs about $200-400/month and easily replaces 2-3 hours of daily manual work per salesperson.',
        'Start small, iterate fast. Do not try to automate all your prospecting with AI at once. Start with one use case: opening line personalization. Measure the impact for 2 weeks. If the response rate increases, add scoring. Then response analysis. Each layer must prove its value before adding the next. This is exactly the approach we apply with every Sparkflow client.',
      ],
    },
    {
      id: 'erreurs-outbound',
      title: 'The 10 Fatal Mistakes in B2B Outbound (and How to Avoid Them)',
      excerpt: 'After auditing dozens of outbound campaigns, here are the most common mistakes that sabotage results, and concrete solutions for each.',
      category: 'Strategy',
      readTime: '11 min',
      date: 'Jan 5, 2025',
      author: 'Guillaume Vaudescal',
      content: [
        'B2B outbound is a powerful but demanding channel. A single mistake can turn a promising campaign into a complete disaster. After auditing and optimizing dozens of campaigns at Sparkflow, we have identified the 10 most destructive mistakes, and their solutions.',
        'Mistake 1: targeting too broadly. The natural reflex is to want to reach as many people as possible. "More volume = more results." Wrong. A generic message sent to 10,000 prospects will always perform worse than an ultra-targeted message sent to 500. Solution: define 2-3 precise ICPs with measurable criteria (size, industry, technology used, buying signals). Test each segment separately. The segment that responds best deserves all your volume.',
        'Mistake 2: neglecting technical infrastructure. Many teams start sending from their main domain without warm-up. Result: 60-80% of emails in spam from the first week, and a main domain potentially blacklisted for months. Solution: dedicated domains, 14-21 day warm-up, mailbox rotation, daily deliverability monitoring.',
        'Mistake 3: ego-centric copywriting. "We are leaders in...", "Our innovative solution...", "For 15 years we...". nobody reads that. The prospect does not care about you, they care about their problems. Solution: every email should start with the prospect, not you. Talk about their challenges, pains, context. Your solution only comes second, as the natural answer to their problem.',
        'Mistake 4: emails that are too long. A prospecting email is not a brochure. Beyond 100 words, response rates drop dramatically. In 2025, decision-makers scan their emails in 3-5 seconds. Solution: 60-80 words maximum. One idea per email. One CTA (open question, never "Are you available Tuesday at 2pm?"). Test: if you cannot read your email aloud in 20 seconds, it is too long.',
        'Mistake 5: giving up too early. 44% of salespeople give up after a single unanswered email. Yet 80% of sales require at least 5 touchpoints. Solution: build sequences of 5-7 touchpoints over 3-4 weeks. Each follow-up brings new value: case study, market data, client testimonial, event invitation. NEVER follow up with "Did you see my previous email?".',
        'Mistake 6: ignoring multichannel. Sending only emails means missing 60% of potential impact. LinkedIn, phone and even personalized video are response multipliers. Solution: integrate at least LinkedIn into your email sequences. Profile visit D+1, connection request D+3, InMail message D+7. Prospects contacted on 2+ channels have a 3x higher conversion rate.',
        'Mistake 7: no A/B testing. Sending the same sequence for months without testing variants wastes data. Every campaign is a learning opportunity. Solution: systematically test one element per campaign. Weeks 1-2: test 2 email subjects. Weeks 3-4: test 2 openings with the winning subject. Weeks 5-6: test 2 CTAs. In 6 weeks, you have an optimized sequence performing 30-50% better than the original.',
        'Mistake 8: unverified prospect lists. Sending to invalid emails generates bounces, which degrade your sender reputation. Beyond 5% bounce rate, your domain is at risk. Solution: verify EVERY email before sending with a verification tool (ZeroBounce, NeverBounce, MillionVerifier). Cost: $0.003-0.01 per verification. ROI: infinite compared to the cost of rebuilding a domain reputation.',
        'Mistake 9: not measuring the right metrics. Open rate alone means nothing (it can be artificially inflated by tracking pixels or security bots). The metrics that truly matter: positive response rate (target: 5-15%), meetings booked rate, meeting → client conversion rate, CAC (customer acquisition cost) per channel. Solution: build a dashboard that tracks the complete funnel, from sending to closing.',
        'Mistake 10: treating outbound as a one-shot. Outbound is not a one-time campaign, it is a continuous system. The best outbound teams treat their campaigns like a product: constant iterations, weekly tests, monthly deep analysis, quarterly ICP review. Solution: commit to a minimum of 3 months. The first month is learning, the second is optimization, the third is scaling. This is exactly why our Sparkflow program is structured over 9+ weeks.',
      ],
    },
  ],
};

const ui = {
  FR: {
    pageTitle: 'Blog',
    pageSubtitle: 'Insights et guides pratiques pour maîtriser la prospection B2B',
    searchPlaceholder: 'Rechercher un article...',
    readMore: 'Lire l\'article',
    backToList: 'Retour au blog',
    readTime: 'de lecture',
  },
  EN: {
    pageTitle: 'Blog',
    pageSubtitle: 'Insights and practical guides to master B2B prospecting',
    searchPlaceholder: 'Search articles...',
    readMore: 'Read article',
    backToList: 'Back to blog',
    readTime: 'read',
  },
};

export default function Blog({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const allArticles = articles[lang];
  const cats = categories[lang];

  const [activeCategory, setActiveCategory] = useState(cats[0]);
  const [search, setSearch] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const filtered = allArticles. filter((a) => {
    const matchCat = activeCategory === cats[0] || a. category === activeCategory;
    const matchSearch = a. title. toLowerCase().includes(search. toLowerCase()) || a. excerpt. toLowerCase().includes(search. toLowerCase());
    return matchCat && matchSearch;
  });

  if (selectedArticle) {
    return (
      <section className="py-24 lg:py-32 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={() => setSelectedArticle(null)}
            className="flex items-center gap-2 text-spark hover:text-spark-hover font-medium text-sm mb-8 transition-colors"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            {t. backToList}
          </button>

          <motion. article
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-semibold text-spark bg-spark-light px-2.5 py-1 rounded">
                {selectedArticle. category}
              </span>
              <span className="text-xs text-text-muted flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {selectedArticle. readTime} {t. readTime}
              </span>
              <span className="text-xs text-text-muted">{selectedArticle. date}</span>
              <span className="text-xs text-text-muted">· {selectedArticle. author}</span>
            </div>

            <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-tight mb-8">
              {selectedArticle. title}
            </h1>

            <div className="prose prose-lg max-w-none">
              {selectedArticle.content.map((paragraph, i) => (
                <p key={i} className="text-text-muted leading-relaxed mb-6 text-base">
                  {i > 0 && /^(\d+\.|Étape \d|Step \d|Erreur \d|Mistake \d|[A-ZÀ-Ü][a-zà-ü]+ [a-zà-ü]+ [a-zà-ü]+)\. /.test(paragraph) ? (
                    <>
                      <strong className="text-text">{paragraph.slice(0, paragraph.indexOf('. ') + 1)}</strong>{' '}
                      {paragraph.slice(paragraph.indexOf('. ') + 2)}
                    </>
                  ) : (
                    paragraph
                  )}
                </p>
              ))}
            </div>

            <div className="mt-12 p-8 bg-spark-light rounded-2xl border border-spark/15 text-center">
              <h3 className="text-xl font-bold mb-2">
                {lang === 'FR' ? 'Besoin d\'aide pour votre prospection ?' : 'Need help with your prospecting?'}
              </h3>
              <p className="text-text-muted text-sm mb-4">
                {lang === 'FR'
                  ? 'Réservez un appel gratuit de 30 minutes pour discuter de votre stratégie.'
                  : 'Book a free 30-minute call to discuss your strategy.'}
              </p>
              <a
                href="https://cal. com/sparkflow/decouverte"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-spark hover:bg-spark-hover text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors"
              >
                {lang === 'FR' ? 'Prendre rendez-vous' : 'Book a meeting'}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion. article>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 lg:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion. div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-spark-light border border-spark/20 mb-6">
            <BookOpen className="w-4 h-4 text-spark" />
            <span className="text-sm font-medium text-spark">{t. pageTitle}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            {t. pageTitle}
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">{t. pageSubtitle}</p>
        </motion. div>

        {/* Search + Categories */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {cats. map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-spark text-white'
                    : 'bg-surface text-text-muted hover:text-text border border-border'
                }`}
              >
                <Tag className="w-3 h-3 inline mr-1.5" />
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e. target. value)}
              placeholder={t. searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-spark"
            />
          </div>
        </div>

        {/* Article grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered. map((article, idx) => (
            <motion. article
              key={article. id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-white rounded-2xl border border-border p-7 hover:border-spark/30 hover:shadow-md transition-all group cursor-pointer"
              onClick={() => { setSelectedArticle(article); window. scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-semibold text-spark bg-spark-light px-2.5 py-1 rounded">
                  {article. category}
                </span>
                <span className="text-xs text-text-muted flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {article. readTime}
                </span>
                <span className="text-xs text-text-muted">{article. date}</span>
                <span className="text-xs text-text-muted">· {article. author}</span>
              </div>
              <h3 className="text-lg font-bold text-text mb-3 group-hover:text-spark transition-colors leading-snug">
                {article. title}
              </h3>
              <p className="text-text-muted text-sm leading-relaxed mb-4">
                {article. excerpt}
              </p>
              <span className="text-spark text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                {t. readMore}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </motion. article>
          ))}
        </div>
      </div>
    </section>
  );
}
