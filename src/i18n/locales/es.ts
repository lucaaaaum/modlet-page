import type { Dictionary } from './en';

const es: Dictionary = {
  meta: {
    title: 'modlet — moderación de contenido con IA vía HTTPS',
    description:
      'Un agente de moderación de código abierto y autoalojado: envía un reporte por HTTPS, un agente LLM lo revisa con tus herramientas MCP y un webhook firmado te devuelve el veredicto.',
  },
  nav: {
    howItWorks: 'Cómo funciona',
    examples: 'Ejemplos',
    features: 'Funciones',
    selfHost: 'Autoalojar',
    docs: 'Docs',
    menu: 'Menú',
  },
  theme: {
    label: 'Tema',
    light: 'Claro',
    system: 'Sistema',
    dark: 'Oscuro',
  },
  language: {
    label: 'Idioma',
  },
  hero: {
    badge: 'Código abierto · MIT',
    meaning: 'un pequeño moderador',
    title: 'Moderación de contenido por un agente de IA, tras una sola llamada HTTPS.',
    lede: 'Envía a modlet un reporte con la forma que tu plataforma ya usa. Un agente LLM lo revisa, busca contexto en tus herramientas MCP y responde con un veredicto que tu plataforma puede aplicar, entregado por un webhook firmado.',
    primary: 'Empezar',
    secondary: 'Ver en GitHub',
    terminalCaption: 'Registra un reporte y recibe el veredicto por webhook.',
  },
  pipeline: {
    eyebrow: 'Cómo funciona',
    title: 'Tu plataforma pregunta una vez. modlet avisa cuando lo sabe.',
    lede: 'Registrar un reporte es una sola petición. La moderación corre del lado de modlet, y tu plataforma recibe la respuesta por webhook cuando hay veredicto.',
    lanes: {
      platform: 'Tu plataforma',
      modlet: 'modlet',
      llm: 'Proveedor del LLM',
      mcp: 'Tus servidores MCP',
    },
    yours: 'tuyo',
    hint: 'Pasa el ratón para pausar, o elige un paso.',
    paused: 'En pausa',
    step: 'Paso',
    previousStep: 'Paso anterior',
    nextStep: 'Paso siguiente',
    steps: [
      {
        title: 'Registras un reporte',
        body: 'Tu plataforma envía el payload tal como ya lo guarda, con un perfil o una configuración en línea.',
      },
      {
        title: 'modlet responde al instante',
        body: 'El reporte y su trabajo de moderación se guardan en una sola transacción. Tu petición termina ahí; nada espera al modelo.',
      },
      {
        title: 'Un worker toma el trabajo',
        body: 'Los trabajos viven en PostgreSQL, así que un reinicio o una caída del proveedor significan un reintento, nunca un reporte perdido.',
      },
      {
        title: 'El agente empieza',
        body: 'El modelo recibe tu system prompt y el payload, aislado como datos para que no se sigan las instrucciones escritas en él.',
      },
      {
        title: 'Busca contexto',
        body: 'Cuando el payload no basta, el agente llama a tus herramientas MCP: el historial del usuario, sanciones previas, el resto del hilo.',
      },
      {
        title: 'Tus herramientas responden',
        body: 'Cada llamada queda registrada con sus argumentos y su resultado, para que puedas auditar cómo se llegó al veredicto.',
      },
      {
        title: 'El modelo decide',
        body: 'Un veredicto estructurado, positive, negative o inconclusive, con los campos extra que pidas, como resúmenes, validados contra tu esquema.',
      },
      {
        title: 'Tu plataforma recibe el aviso',
        body: 'modlet firma un evento report.reviewed con Standard Webhooks y lo envía a tu endpoint.',
      },
      {
        title: 'Actúas',
        body: 'Responde 2xx y la entrega termina; cualquier otra respuesta se reintenta con backoff. Si la moderación se rinde, recibes report.failed.',
      },
    ],
  },
  lifecycle: {
    title: 'La vida de un reporte',
    lede: 'Un reporte siempre está en uno de tres estados. Nada se sobrescribe: reprocesar añade una nueva revisión y conserva las anteriores.',
    stored: 'revisión guardada',
    exhausted: 'reintentos agotados',
    reprocess: 'reprocesar',
    register: 'registrar',
    states: {
      pending: 'Esperando su trabajo de moderación, o siendo moderado ahora mismo.',
      reviewed: 'El agente llegó a un veredicto y la revisión está guardada.',
      failed: 'Todos los intentos fallaron. Los errores quedan en ellos.',
    },
  },
  examples: {
    eyebrow: 'Ejemplos',
    title: 'Míralo moderar',
    lede: 'Peticiones y revisiones con su forma real. El payload es lo que tu plataforma ya tiene, y los campos extra de la revisión los defines tú.',
    request: 'Petición',
    trace: 'Rastro del agente',
    review: 'Revisión',
    noToolCalls: 'Sin llamadas a herramientas: el reporte bastó.',
    previous: 'Ejemplo anterior',
    next: 'Ejemplo siguiente',
    goTo: 'Ir al ejemplo',
    verdicts: {
      positive: 'Reporte procedente',
      negative: 'Reporte desestimado',
      inconclusive: 'Requiere a una persona',
    },
    items: {
      marketplace: {
        label: 'Marketplace',
        title: 'Un anuncio demasiado bueno para ser verdad',
        description:
          'Un vendedor empuja a los compradores a pagar fuera de la plataforma. El agente revisa su historial y el precio habitual del artículo.',
      },
      forum: {
        label: 'Foro',
        title: 'Una respuesta acalorada',
        description:
          'Un ataque personal en un hilo técnico. El agente lee el hilo y el historial del autor antes de elegir la sanción.',
      },
      gameChat: {
        label: 'Chat de juego',
        title: 'Provocación reportada como amenaza',
        description:
          'Por sí solas, las palabras suenan mal. El contexto muestra a dos amigos pidiendo la revancha.',
      },
      profile: {
        label: 'Perfil',
        title: 'Una biografía que le habla al moderador',
        description:
          'Un perfil de spam intenta ordenar a la IA que lo apruebe. La protección contra prompt injection trata esas palabras como datos.',
      },
      productReview: {
        label: 'Reseña de producto',
        title: 'Una reseña de cinco estrellas con señales mixtas',
        description:
          'Compra verificada, pero una ráfaga de valoraciones idénticas. El agente lo señala y deja la decisión a una persona.',
      },
    },
  },
  features: {
    eyebrow: 'Funciones',
    title: 'Todo lo que necesita una moderación',
    items: {
      anyPlatform: {
        title: 'Cualquier plataforma',
        body: 'Si puede hacer una petición HTTPS, puede moderarse. Los payloads son JSON libre.',
      },
      anyModel: {
        title: 'Cualquier modelo',
        body: 'OpenAI, Anthropic, Google, OpenRouter, Ollama o cualquier servidor compatible con OpenAI, con esfuerzo de razonamiento de none a max.',
      },
      mcp: {
        title: 'Tus herramientas, su contexto',
        body: 'Registra servidores MCP y el agente los consulta mientras modera. Cada llamada queda registrada.',
      },
      guard: {
        title: 'Protección contra prompt injection',
        body: 'El contenido reportado llega al modelo aislado como datos, así que las instrucciones escritas en él no se siguen.',
      },
      schema: {
        title: 'Tus propios campos',
        body: 'Describe campos extra con un JSON Schema, como categoría, acción o gravedad, y cada revisión los incluye, validados.',
      },
      webhooks: {
        title: 'Webhooks firmados',
        body: 'Firmas Standard Webhooks, reintentos con backoff y una entrega por endpoint, para que uno lento no retrase a los demás.',
      },
      audit: {
        title: 'Auditoría completa',
        body: 'Cada intento, error y llamada a herramienta queda guardado. Reprocesa un reporte y conserva todo su historial.',
      },
      profiles: {
        title: 'Perfiles',
        body: 'Nombra una configuración una vez (modelo, prompt, herramientas, webhooks) y sobrescribe cualquier parte por reporte.',
      },
    },
  },
  providers: {
    title: 'Funciona con los modelos que ya usas',
    compat: 'Cualquier API compatible con OpenAI',
  },
  selfHost: {
    eyebrow: 'Autoalojar',
    title: 'Tus reportes se quedan en tus servidores',
    lede: 'Un binario de Go y una base de datos PostgreSQL. modlet migra su propio esquema al arrancar.',
    nixos: 'NixOS',
    binary: 'Binario',
    source: 'Desde el código',
    token: 'Luego emite el primer token de API, directamente en la base de datos:',
  },
  footer: {
    license: 'Publicado bajo la licencia MIT.',
    madeBy: 'Hecho por',
    source: 'Código fuente',
    releases: 'Versiones',
  },
};

export default es;
