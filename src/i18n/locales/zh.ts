import type { Dictionary } from './en';

const zh: Dictionary = {
  meta: {
    title: 'modlet — 基于 HTTPS 的 AI 内容审核',
    description:
      '开源、可自托管的审核智能体：通过 HTTPS 提交举报，LLM 智能体借助你的 MCP 工具进行审查，再由签名的 Webhook 送回裁决。',
  },
  nav: {
    howItWorks: '工作原理',
    examples: '示例',
    features: '功能',
    selfHost: '自托管',
    docs: '文档',
    menu: '菜单',
  },
  theme: {
    label: '主题',
    light: '浅色',
    system: '跟随系统',
    dark: '深色',
  },
  language: {
    label: '语言',
  },
  hero: {
    badge: '开源 · MIT',
    meaning: '小小的审核员',
    title: '由 AI 智能体完成内容审核，只需一次 HTTPS 调用。',
    lede: '用你的平台现有的数据格式向 modlet 提交举报。LLM 智能体会审查它，通过你的 MCP 工具查找上下文，并给出平台可以直接执行的裁决，经由签名的 Webhook 送达。',
    primary: '开始使用',
    secondary: '在 GitHub 上查看',
    terminalCaption: '提交举报，通过 Webhook 获取裁决。',
  },
  pipeline: {
    eyebrow: '工作原理',
    title: '你的平台只需问一次，modlet 有结果时会回调。',
    lede: '提交举报只需一个请求。审核在 modlet 一侧进行，裁决出来后，你的平台会通过 Webhook 收到通知。',
    lanes: {
      platform: '你的平台',
      modlet: 'modlet',
      llm: 'LLM 服务商',
      mcp: '你的 MCP 服务器',
    },
    yours: '你的',
    hint: '悬停即可暂停，也可以选择某一步。',
    paused: '已暂停',
    step: '步骤',
    previousStep: '上一步',
    nextStep: '下一步',
    steps: [
      {
        title: '你提交举报',
        body: '你的平台按现有的存储格式发送 payload，并附上配置档案或内联配置。',
      },
      {
        title: 'modlet 立即响应',
        body: '举报及其审核任务在同一事务中保存。你的请求到此结束，无需等待模型。',
      },
      {
        title: '工作进程领取任务',
        body: '任务存放在 PostgreSQL 中，重启或服务商故障只会导致重试，不会丢失举报。',
      },
      {
        title: '智能体开始工作',
        body: '模型收到你的系统提示词和 payload，payload 被隔离为数据，其中写入的指令不会被执行。',
      },
      {
        title: '它查找上下文',
        body: '当 payload 不足以判断时，智能体会调用你的 MCP 工具：用户历史、过往违规、完整讨论串。',
      },
      {
        title: '你的工具返回结果',
        body: '每次调用的参数与结果都会被记录，方便你审计裁决是如何得出的。',
      },
      {
        title: '模型作出裁决',
        body: '结构化的裁决（positive、negative 或 inconclusive），附带你所要求的额外字段（例如摘要），并按你的 schema 校验。',
      },
      {
        title: '你的平台收到通知',
        body: 'modlet 按 Standard Webhooks 对 report.reviewed 事件签名，并发送到你的端点。',
      },
      {
        title: '你据此处理',
        body: '返回 2xx 即投递完成；否则会按退避策略重试。如果审核最终放弃，你会收到 report.failed。',
      },
    ],
  },
  lifecycle: {
    title: '一条举报的生命周期',
    lede: '举报始终处于三种状态之一。不会覆盖任何内容：重新处理会新增一条审查，并保留之前的审查。',
    stored: '审查已保存',
    exhausted: '重试用尽',
    reprocess: '重新处理',
    register: '提交',
    states: {
      pending: '正在等待审核任务，或正在审核中。',
      reviewed: '智能体已作出裁决，审查已保存。',
      failed: '所有尝试均失败，错误信息保存在各次尝试中。',
    },
  },
  examples: {
    eyebrow: '示例',
    title: '看看它如何审核',
    lede: '真实的请求与审查格式。payload 就是你的平台已有的数据，审查的额外字段由你定义。',
    request: '请求',
    trace: '智能体轨迹',
    review: '审查',
    noToolCalls: '没有调用工具：仅凭举报本身已足够。',
    previous: '上一个示例',
    next: '下一个示例',
    goTo: '前往示例',
    verdicts: {
      positive: '举报成立',
      negative: '举报不成立',
      inconclusive: '需要人工处理',
    },
    items: {
      marketplace: {
        label: '电商平台',
        title: '好得令人起疑的商品',
        description: '卖家诱导买家在平台外付款。智能体核查卖家的历史记录和该商品的常见售价。',
      },
      forum: {
        label: '论坛',
        title: '一条火药味十足的回复',
        description: '技术讨论中的人身攻击。智能体先阅读讨论串和作者的记录，再决定处罚。',
      },
      gameChat: {
        label: '游戏聊天',
        title: '被举报为威胁的玩笑话',
        description: '单看这句话很难听。上下文显示这是两个朋友在约下一局。',
      },
      profile: {
        label: '个人资料',
        title: '对审核员说话的简介',
        description: '垃圾账号试图命令 AI 批准自己。提示注入防护让这些文字只被当作数据。',
      },
      productReview: {
        label: '商品评价',
        title: '信号矛盾的五星好评',
        description: '购买已验证，但评分整齐得可疑。智能体指出这一点，把决定留给人工。',
      },
    },
  },
  features: {
    eyebrow: '功能',
    title: '审核流程所需的一切',
    items: {
      anyPlatform: {
        title: '任何平台',
        body: '只要能发出 HTTPS 请求，就能接入审核。payload 是任意 JSON。',
      },
      anyModel: {
        title: '任何模型',
        body: 'OpenAI、Anthropic、Google、OpenRouter、Ollama 或任何兼容 OpenAI 的服务，推理强度可从 none 到 max。',
      },
      mcp: {
        title: '你的工具，它的上下文',
        body: '注册 MCP 服务器，智能体在审核时就会查询它们。每次调用都有记录。',
      },
      guard: {
        title: '提示注入防护',
        body: '被举报的内容以隔离的数据形式交给模型，其中写入的指令不会被执行。',
      },
      schema: {
        title: '自定义审查字段',
        body: '用 JSON Schema 描述额外字段，如类别、处置或严重程度，每条审查都会带上它们，并经过校验。',
      },
      webhooks: {
        title: '签名的 Webhook',
        body: 'Standard Webhooks 签名、退避重试，每个端点单独投递，慢的端点不会拖累其他端点。',
      },
      audit: {
        title: '完整审计记录',
        body: '每次尝试、错误和工具调用都会保存。重新处理举报也会保留完整历史。',
      },
      profiles: {
        title: '配置档案',
        body: '为一套设置命名一次（模型、提示词、工具、Webhook），再按举报覆盖其中任意部分。',
      },
    },
  },
  providers: {
    title: '支持你已经在用的模型',
    compat: '任何兼容 OpenAI 的 API',
  },
  selfHost: {
    eyebrow: '自托管',
    title: '举报数据留在你自己的服务器上',
    lede: '一个 Go 二进制文件加一个 PostgreSQL 数据库。modlet 启动时会自行迁移数据库结构。',
    nixos: 'NixOS',
    binary: '二进制',
    source: '从源码构建',
    token: '然后直接在数据库中签发第一个 API 令牌：',
  },
  footer: {
    license: '基于 MIT 许可证发布。',
    madeBy: '作者',
    source: '源代码',
    releases: '版本发布',
  },
};

export default zh;
