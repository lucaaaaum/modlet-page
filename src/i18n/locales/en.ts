const en = {
  meta: {
    title: 'modlet — AI content moderation over HTTPS',
    description:
      'An open-source, self-hosted moderation agent: submit a report over HTTPS, an LLM agent reviews it with your MCP tools, and a signed webhook brings back the verdict.',
  },
  nav: {
    howItWorks: 'How it works',
    examples: 'Examples',
    features: 'Features',
    selfHost: 'Self-host',
    docs: 'Docs',
    menu: 'Menu',
  },
  theme: {
    label: 'Theme',
    light: 'Light',
    system: 'System',
    dark: 'Dark',
  },
  language: {
    label: 'Language',
  },
  hero: {
    badge: 'Open source · MIT',
    meaning: 'a small moderator',
    title: 'Content moderation by an AI agent, behind one HTTPS call.',
    lede: 'Send modlet a report in whatever shape your platform already uses. An LLM agent reviews it, digs for context through your MCP tools, and answers with a verdict your platform can act on, delivered by a signed webhook.',
    primary: 'Get started',
    secondary: 'View on GitHub',
    terminalCaption: 'Register a report, get the verdict by webhook.',
  },
  pipeline: {
    eyebrow: 'How it works',
    title: 'Your platform asks once. modlet calls back when it knows.',
    lede: 'Registering a report takes one request. The moderation runs on modlet’s side, and your platform hears back by webhook when the verdict is in.',
    lanes: {
      platform: 'Your platform',
      modlet: 'modlet',
      llm: 'LLM provider',
      mcp: 'Your MCP servers',
    },
    yours: 'yours',
    hint: 'Hover to pause, or pick a step.',
    paused: 'Paused',
    step: 'Step',
    previousStep: 'Previous step',
    nextStep: 'Next step',
    steps: [
      {
        title: 'You register a report',
        body: 'Your platform sends the payload as it already stores it, with a profile or an inline configuration.',
      },
      {
        title: 'modlet answers right away',
        body: 'The report and its moderation job are saved in one transaction. Your request is done; nothing waits for the model.',
      },
      {
        title: 'A worker picks up the job',
        body: 'Jobs live in PostgreSQL, so a restart or a provider outage means a retry, never a lost report.',
      },
      {
        title: 'The agent starts',
        body: 'The model gets your system prompt and the payload, fenced off as data so instructions written inside it are not followed.',
      },
      {
        title: 'It looks for context',
        body: 'When the payload is not enough, the agent calls your MCP tools: the user’s history, previous strikes, the rest of the thread.',
      },
      {
        title: 'Your tools answer',
        body: 'Every call is recorded with its arguments and result, so you can audit how the verdict was reached.',
      },
      {
        title: 'The model decides',
        body: 'A structured verdict, positive, negative or inconclusive, with the extra fields you ask for, such as summaries, checked against your schema.',
      },
      {
        title: 'Your platform is notified',
        body: 'modlet signs a report.reviewed event with Standard Webhooks and posts it to your endpoint.',
      },
      {
        title: 'You act on it',
        body: 'Answer 2xx and the delivery is done; anything else is retried with backoff. If moderation gives up, you get report.failed instead.',
      },
    ],
  },
  lifecycle: {
    title: 'The life of a report',
    lede: 'A report is always in one of three states. Nothing is overwritten: reprocessing adds a new review and keeps the old ones.',
    stored: 'review stored',
    exhausted: 'retries exhausted',
    reprocess: 'reprocess',
    register: 'register',
    states: {
      pending: 'Waiting for its moderation job, or being moderated right now.',
      reviewed: 'The agent reached a verdict and the review is stored.',
      failed: 'Every attempt failed. The errors are kept on its attempts.',
    },
  },
  examples: {
    eyebrow: 'Examples',
    title: 'See it moderate',
    lede: 'Real request and review shapes. The payload is whatever your platform already has, and the extra review fields are yours to define.',
    request: 'Request',
    trace: 'Agent trace',
    review: 'Review',
    noToolCalls: 'No tool calls: the report alone was enough.',
    previous: 'Previous example',
    next: 'Next example',
    goTo: 'Go to example',
    verdicts: {
      positive: 'Report upheld',
      negative: 'Report dismissed',
      inconclusive: 'Needs a human',
    },
    items: {
      marketplace: {
        label: 'Marketplace',
        title: 'A listing too good to be true',
        description:
          'A seller pushes buyers to pay off-platform. The agent checks the seller’s history and what the item usually sells for.',
      },
      forum: {
        label: 'Forum',
        title: 'A heated reply',
        description:
          'A personal attack in a technical thread. The agent reads the thread and the author’s record before choosing a sanction.',
      },
      gameChat: {
        label: 'Game chat',
        title: 'Trash talk reported as a threat',
        description:
          'The words sound bad on their own. The context shows two friends asking for a rematch.',
      },
      profile: {
        label: 'Profile',
        title: 'A bio that talks to the moderator',
        description:
          'A spam profile tries to instruct the AI to approve it. The prompt injection guard keeps those words as data.',
      },
      productReview: {
        label: 'Product review',
        title: 'A five-star review with mixed signals',
        description:
          'A verified purchase, but a burst of identical ratings. The agent says so and leaves the call to a human.',
      },
    },
  },
  features: {
    eyebrow: 'Features',
    title: 'Everything a moderation pipeline needs',
    items: {
      anyPlatform: {
        title: 'Any platform',
        body: 'If it can make an HTTPS request, it can be moderated. Payloads are free-form JSON.',
      },
      anyModel: {
        title: 'Any model',
        body: 'OpenAI, Anthropic, Google, OpenRouter, Ollama or any OpenAI-compatible server, with reasoning effort from none to max.',
      },
      mcp: {
        title: 'Your tools, its context',
        body: 'Register MCP servers and the agent consults them while it moderates. Every call is recorded.',
      },
      guard: {
        title: 'Prompt injection guard',
        body: 'Reported content reaches the model fenced off as data, so instructions written into it are not followed.',
      },
      schema: {
        title: 'Your own review fields',
        body: 'Describe extra fields with a JSON schema, such as category, action or severity, and every review carries them, validated.',
      },
      webhooks: {
        title: 'Signed webhooks',
        body: 'Standard Webhooks signatures, retries with backoff, and one delivery per endpoint so a slow one delays no other.',
      },
      audit: {
        title: 'Full audit trail',
        body: 'Every attempt, error and tool call is stored. Reprocess a report and keep its whole history.',
      },
      profiles: {
        title: 'Profiles',
        body: 'Name a setup once (model, prompt, tools, webhooks) and override any part of it per report.',
      },
    },
  },
  providers: {
    title: 'Works with the models you already use',
    compat: 'Any OpenAI-compatible API',
  },
  selfHost: {
    eyebrow: 'Self-host',
    title: 'Your reports stay on your servers',
    lede: 'One Go binary and a PostgreSQL database. modlet migrates its own schema at boot.',
    nixos: 'NixOS',
    binary: 'Binary',
    source: 'From source',
    token: 'Then issue the first API token, straight into the database:',
  },
  footer: {
    license: 'Released under the MIT License.',
    madeBy: 'Made by',
    source: 'Source code',
    releases: 'Releases',
  },
};

export default en;

export type Dictionary = typeof en;
