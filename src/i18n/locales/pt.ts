import type { Dictionary } from './en';

const pt: Dictionary = {
  meta: {
    title: 'modlet — moderação de conteúdo com IA via HTTPS',
    description:
      'Um agente de moderação open source e self-hosted: envie um report por HTTPS, um agente LLM o analisa com as suas ferramentas MCP, e um webhook assinado devolve o veredito.',
  },
  nav: {
    howItWorks: 'Como funciona',
    examples: 'Exemplos',
    features: 'Recursos',
    selfHost: 'Self-host',
    docs: 'Docs',
    menu: 'Menu',
  },
  theme: {
    label: 'Tema',
    light: 'Claro',
    system: 'Sistema',
    dark: 'Escuro',
  },
  language: {
    label: 'Idioma',
  },
  hero: {
    badge: 'Open source · MIT',
    meaning: 'um pequeno moderador',
    title: 'Moderação de conteúdo por um agente de IA, a uma chamada HTTPS de distância.',
    lede: 'Envie ao modlet um report no formato que a sua plataforma já usa. Um agente LLM o analisa, busca contexto nas suas ferramentas MCP e responde com um veredito que a sua plataforma pode aplicar, entregue por um webhook assinado.',
    primary: 'Começar',
    secondary: 'Ver no GitHub',
    terminalCaption: 'Registre um report e receba o veredito por webhook.',
  },
  pipeline: {
    eyebrow: 'Como funciona',
    title: 'A sua plataforma pergunta uma vez. O modlet avisa quando souber.',
    lede: 'Registrar um report é uma requisição só. A moderação roda do lado do modlet, e a sua plataforma recebe a resposta por webhook quando o veredito sai.',
    lanes: {
      platform: 'Sua plataforma',
      modlet: 'modlet',
      llm: 'Provedor do LLM',
      mcp: 'Seus servidores MCP',
    },
    yours: 'seu',
    hint: 'Passe o mouse para pausar, ou escolha um passo.',
    paused: 'Pausado',
    step: 'Passo',
    previousStep: 'Passo anterior',
    nextStep: 'Próximo passo',
    steps: [
      {
        title: 'Você registra um report',
        body: 'A sua plataforma envia o payload do jeito que já o guarda, com um perfil ou uma configuração inline.',
      },
      {
        title: 'O modlet responde na hora',
        body: 'O report e o seu job de moderação são salvos numa transação só. A sua requisição termina ali; nada espera pelo modelo.',
      },
      {
        title: 'Um worker pega o job',
        body: 'Os jobs ficam no PostgreSQL, então um reinício ou um provedor fora do ar vira uma nova tentativa, nunca um report perdido.',
      },
      {
        title: 'O agente começa',
        body: 'O modelo recebe o seu system prompt e o payload, isolado como dados para que instruções escritas nele não sejam seguidas.',
      },
      {
        title: 'Ele busca contexto',
        body: 'Quando o payload não basta, o agente chama as suas ferramentas MCP: o histórico do usuário, advertências anteriores, o resto da conversa.',
      },
      {
        title: 'As suas ferramentas respondem',
        body: 'Cada chamada fica registrada com argumentos e resultado, para você auditar como o veredito foi alcançado.',
      },
      {
        title: 'O modelo decide',
        body: 'Um veredito estruturado, positive, negative ou inconclusive, com os campos extras que você pedir, como resumos, validados contra o seu schema.',
      },
      {
        title: 'A sua plataforma é avisada',
        body: 'O modlet assina um evento report.reviewed com Standard Webhooks e o envia para o seu endpoint.',
      },
      {
        title: 'Você age',
        body: 'Responda 2xx e a entrega está feita; qualquer outra resposta é tentada de novo com backoff. Se a moderação desistir, você recebe report.failed.',
      },
    ],
  },
  lifecycle: {
    title: 'A vida de um report',
    lede: 'Um report está sempre em um de três estados. Nada é sobrescrito: reprocessar adiciona uma nova review e mantém as anteriores.',
    stored: 'review salva',
    exhausted: 'tentativas esgotadas',
    reprocess: 'reprocessar',
    register: 'registrar',
    states: {
      pending: 'Esperando o job de moderação, ou sendo moderado agora.',
      reviewed: 'O agente chegou a um veredito e a review está salva.',
      failed: 'Todas as tentativas falharam. Os erros ficam guardados nelas.',
    },
  },
  examples: {
    eyebrow: 'Exemplos',
    title: 'Veja a moderação em ação',
    lede: 'Requisições e reviews no formato real. O payload é o que a sua plataforma já tem, e os campos extras da review são definidos por você.',
    request: 'Requisição',
    trace: 'Rastro do agente',
    review: 'Review',
    noToolCalls: 'Nenhuma ferramenta chamada: o report bastou.',
    previous: 'Exemplo anterior',
    next: 'Próximo exemplo',
    goTo: 'Ir para o exemplo',
    verdicts: {
      positive: 'Denúncia procede',
      negative: 'Denúncia não procede',
      inconclusive: 'Precisa de um humano',
    },
    items: {
      marketplace: {
        label: 'Marketplace',
        title: 'Um anúncio bom demais para ser verdade',
        description:
          'Um vendedor empurra os compradores para pagar fora da plataforma. O agente confere o histórico do vendedor e quanto o item costuma custar.',
      },
      forum: {
        label: 'Fórum',
        title: 'Uma resposta exaltada',
        description:
          'Um ataque pessoal numa discussão técnica. O agente lê a discussão e o histórico do autor antes de escolher a punição.',
      },
      gameChat: {
        label: 'Chat de jogo',
        title: 'Provocação denunciada como ameaça',
        description:
          'Sozinhas, as palavras soam mal. O contexto mostra dois amigos pedindo revanche.',
      },
      profile: {
        label: 'Perfil',
        title: 'Uma bio que fala com o moderador',
        description:
          'Um perfil de spam tenta instruir a IA a aprová-lo. A proteção contra prompt injection trata essas palavras como dados.',
      },
      productReview: {
        label: 'Avaliação de produto',
        title: 'Uma avaliação cinco estrelas com sinais contraditórios',
        description:
          'Compra verificada, mas uma enxurrada de notas idênticas. O agente aponta isso e deixa a decisão para um humano.',
      },
    },
  },
  features: {
    eyebrow: 'Recursos',
    title: 'Tudo o que uma moderação precisa',
    items: {
      anyPlatform: {
        title: 'Qualquer plataforma',
        body: 'Se ela faz uma requisição HTTPS, ela pode ser moderada. O payload é JSON livre.',
      },
      anyModel: {
        title: 'Qualquer modelo',
        body: 'OpenAI, Anthropic, Google, OpenRouter, Ollama ou qualquer servidor compatível com a OpenAI, com esforço de raciocínio de none a max.',
      },
      mcp: {
        title: 'Suas ferramentas, o contexto dele',
        body: 'Registre servidores MCP e o agente os consulta enquanto modera. Cada chamada fica registrada.',
      },
      guard: {
        title: 'Proteção contra prompt injection',
        body: 'O conteúdo denunciado chega ao modelo isolado como dados, então instruções escritas nele não são seguidas.',
      },
      schema: {
        title: 'Campos de review seus',
        body: 'Descreva campos extras com um JSON Schema, como categoria, ação ou gravidade, e toda review os traz, validados.',
      },
      webhooks: {
        title: 'Webhooks assinados',
        body: 'Assinaturas Standard Webhooks, novas tentativas com backoff e uma entrega por endpoint, para que um lento não atrase os outros.',
      },
      audit: {
        title: 'Auditoria completa',
        body: 'Cada tentativa, erro e chamada de ferramenta fica salva. Reprocesse um report e mantenha todo o histórico.',
      },
      profiles: {
        title: 'Perfis',
        body: 'Dê nome a uma configuração uma vez (modelo, prompt, ferramentas, webhooks) e sobrescreva qualquer parte dela por report.',
      },
    },
  },
  providers: {
    title: 'Funciona com os modelos que você já usa',
    compat: 'Qualquer API compatível com a OpenAI',
  },
  selfHost: {
    eyebrow: 'Self-host',
    title: 'Os seus reports ficam nos seus servidores',
    lede: 'Um binário Go e um banco PostgreSQL. O modlet migra o próprio schema ao iniciar.',
    nixos: 'NixOS',
    binary: 'Binário',
    source: 'Do código-fonte',
    token: 'Depois, emita o primeiro token de API direto no banco:',
  },
  footer: {
    license: 'Distribuído sob a licença MIT.',
    madeBy: 'Feito por',
    source: 'Código-fonte',
    releases: 'Versões',
  },
};

export default pt;
