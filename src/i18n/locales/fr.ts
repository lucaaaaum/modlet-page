import type { Dictionary } from './en';

const fr: Dictionary = {
  meta: {
    title: 'modlet — modération de contenu par IA via HTTPS',
    description:
      'Un agent de modération open source et auto-hébergé : envoyez un signalement par HTTPS, un agent LLM l’examine avec vos outils MCP, et un webhook signé vous renvoie le verdict.',
  },
  nav: {
    howItWorks: 'Fonctionnement',
    examples: 'Exemples',
    features: 'Fonctionnalités',
    selfHost: 'Auto-hébergement',
    docs: 'Docs',
    menu: 'Menu',
  },
  theme: {
    label: 'Thème',
    light: 'Clair',
    system: 'Système',
    dark: 'Sombre',
  },
  language: {
    label: 'Langue',
  },
  hero: {
    badge: 'Open source · MIT',
    meaning: 'un petit modérateur',
    title: 'La modération de contenu par un agent IA, derrière un seul appel HTTPS.',
    lede: 'Envoyez à modlet un signalement sous la forme que votre plateforme utilise déjà. Un agent LLM l’examine, cherche du contexte dans vos outils MCP et répond par un verdict exploitable, livré par un webhook signé.',
    primary: 'Commencer',
    secondary: 'Voir sur GitHub',
    terminalCaption: 'Enregistrez un signalement, recevez le verdict par webhook.',
  },
  pipeline: {
    eyebrow: 'Fonctionnement',
    title: 'Votre plateforme demande une fois. modlet rappelle quand il sait.',
    lede: 'Enregistrer un signalement ne demande qu’une requête. La modération se déroule côté modlet, et votre plateforme reçoit la réponse par webhook quand le verdict tombe.',
    lanes: {
      platform: 'Votre plateforme',
      modlet: 'modlet',
      llm: 'Fournisseur LLM',
      mcp: 'Vos serveurs MCP',
    },
    yours: 'à vous',
    hint: 'Survolez pour mettre en pause, ou choisissez une étape.',
    paused: 'En pause',
    step: 'Étape',
    previousStep: 'Étape précédente',
    nextStep: 'Étape suivante',
    steps: [
      {
        title: 'Vous enregistrez un signalement',
        body: 'Votre plateforme envoie le payload tel qu’elle le stocke déjà, avec un profil ou une configuration en ligne.',
      },
      {
        title: 'modlet répond aussitôt',
        body: 'Le signalement et sa tâche de modération sont enregistrés dans une seule transaction. Votre requête est terminée ; rien n’attend le modèle.',
      },
      {
        title: 'Un worker prend la tâche',
        body: 'Les tâches vivent dans PostgreSQL : un redémarrage ou une panne de fournisseur entraîne une nouvelle tentative, jamais une perte.',
      },
      {
        title: 'L’agent démarre',
        body: 'Le modèle reçoit votre prompt système et le payload, isolé comme des données pour que ses instructions éventuelles ne soient pas suivies.',
      },
      {
        title: 'Il cherche du contexte',
        body: 'Quand le payload ne suffit pas, l’agent appelle vos outils MCP : historique de l’utilisateur, sanctions passées, reste du fil.',
      },
      {
        title: 'Vos outils répondent',
        body: 'Chaque appel est enregistré avec ses arguments et son résultat, pour auditer comment le verdict a été atteint.',
      },
      {
        title: 'Le modèle tranche',
        body: 'Un verdict structuré, positive, negative ou inconclusive, avec les champs supplémentaires que vous demandez, comme des résumés, validés selon votre schéma.',
      },
      {
        title: 'Votre plateforme est prévenue',
        body: 'modlet signe un événement report.reviewed selon Standard Webhooks et l’envoie à votre endpoint.',
      },
      {
        title: 'Vous agissez',
        body: 'Répondez 2xx et la livraison est terminée ; toute autre réponse est retentée avec backoff. Si la modération abandonne, vous recevez report.failed.',
      },
    ],
  },
  lifecycle: {
    title: 'La vie d’un signalement',
    lede: 'Un signalement est toujours dans l’un de trois états. Rien n’est écrasé : le retraiter ajoute un nouvel avis et conserve les précédents.',
    stored: 'avis enregistré',
    exhausted: 'tentatives épuisées',
    reprocess: 'retraiter',
    register: 'enregistrer',
    states: {
      pending: 'En attente de sa tâche de modération, ou en cours de modération.',
      reviewed: 'L’agent a rendu un verdict et l’avis est enregistré.',
      failed: 'Toutes les tentatives ont échoué. Leurs erreurs sont conservées.',
    },
  },
  examples: {
    eyebrow: 'Exemples',
    title: 'Voyez-le modérer',
    lede: 'Des requêtes et des avis au format réel. Le payload est ce que votre plateforme possède déjà, et les champs supplémentaires de l’avis sont à vous de définir.',
    request: 'Requête',
    trace: 'Trace de l’agent',
    review: 'Avis',
    noToolCalls: 'Aucun appel d’outil : le signalement suffisait.',
    previous: 'Exemple précédent',
    next: 'Exemple suivant',
    goTo: 'Aller à l’exemple',
    verdicts: {
      positive: 'Signalement fondé',
      negative: 'Signalement rejeté',
      inconclusive: 'À confier à un humain',
    },
    items: {
      marketplace: {
        label: 'Marketplace',
        title: 'Une annonce trop belle pour être vraie',
        description:
          'Un vendeur pousse les acheteurs à payer hors plateforme. L’agent vérifie son historique et le prix habituel de l’article.',
      },
      forum: {
        label: 'Forum',
        title: 'Une réponse enflammée',
        description:
          'Une attaque personnelle dans un fil technique. L’agent lit le fil et le dossier de l’auteur avant de choisir la sanction.',
      },
      gameChat: {
        label: 'Chat de jeu',
        title: 'Une provocation signalée comme menace',
        description:
          'Seuls, les mots sonnent mal. Le contexte montre deux amis qui réclament une revanche.',
      },
      profile: {
        label: 'Profil',
        title: 'Une bio qui parle au modérateur',
        description:
          'Un profil de spam tente d’ordonner à l’IA de l’approuver. La protection contre l’injection de prompt traite ces mots comme des données.',
      },
      productReview: {
        label: 'Avis produit',
        title: 'Un avis cinq étoiles aux signaux contradictoires',
        description:
          'Un achat vérifié, mais une rafale de notes identiques. L’agent le signale et laisse la décision à un humain.',
      },
    },
  },
  features: {
    eyebrow: 'Fonctionnalités',
    title: 'Tout ce qu’il faut pour modérer',
    items: {
      anyPlatform: {
        title: 'Toute plateforme',
        body: 'Si elle peut faire une requête HTTPS, elle peut être modérée. Les payloads sont du JSON libre.',
      },
      anyModel: {
        title: 'Tout modèle',
        body: 'OpenAI, Anthropic, Google, OpenRouter, Ollama ou tout serveur compatible OpenAI, avec un effort de raisonnement de none à max.',
      },
      mcp: {
        title: 'Vos outils, son contexte',
        body: 'Enregistrez des serveurs MCP et l’agent les consulte pendant la modération. Chaque appel est enregistré.',
      },
      guard: {
        title: 'Protection contre l’injection de prompt',
        body: 'Le contenu signalé parvient au modèle isolé comme des données : les instructions qu’il contient ne sont pas suivies.',
      },
      schema: {
        title: 'Vos propres champs',
        body: 'Décrivez des champs supplémentaires avec un JSON Schema (catégorie, action, gravité) et chaque avis les contient, validés.',
      },
      webhooks: {
        title: 'Webhooks signés',
        body: 'Signatures Standard Webhooks, nouvelles tentatives avec backoff et une livraison par endpoint, pour qu’un lent ne retarde pas les autres.',
      },
      audit: {
        title: 'Traçabilité complète',
        body: 'Chaque tentative, erreur et appel d’outil est conservé. Retraitez un signalement sans perdre son historique.',
      },
      profiles: {
        title: 'Profils',
        body: 'Nommez une configuration une fois (modèle, prompt, outils, webhooks) et remplacez-en n’importe quelle partie par signalement.',
      },
    },
  },
  providers: {
    title: 'Fonctionne avec les modèles que vous utilisez déjà',
    compat: 'Toute API compatible OpenAI',
  },
  selfHost: {
    eyebrow: 'Auto-hébergement',
    title: 'Vos signalements restent sur vos serveurs',
    lede: 'Un binaire Go et une base PostgreSQL. modlet migre son propre schéma au démarrage.',
    nixos: 'NixOS',
    binary: 'Binaire',
    source: 'Depuis les sources',
    token: 'Émettez ensuite le premier jeton d’API, directement dans la base :',
  },
  footer: {
    license: 'Publié sous licence MIT.',
    madeBy: 'Créé par',
    source: 'Code source',
    releases: 'Versions',
  },
};

export default fr;
