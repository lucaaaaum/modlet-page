// The documentation's groups and pages, in reading order. docs.config.mjs
// builds Starlight's sidebar from it, and src/pages/llms.txt.ts its index of
// the documentation. A new page in modlet needs an entry here.

/** @type {{ labels: Record<string, string>, pages: string[] }[]} */
export const sidebar = [
  {
    labels: { en: 'Start here', pt: 'Comece aqui', es: 'Empieza aquí', fr: 'Commencer', zh: '从这里开始', hi: 'यहाँ से शुरू करें', ar: 'ابدأ من هنا', bn: 'এখান থেকে শুরু', ru: 'С чего начать', ur: 'یہاں سے شروع کریں' },
    pages: ['index', 'getting-started', 'configuration', 'authentication'],
  },
  {
    labels: { en: 'Setup', pt: 'Preparação', es: 'Preparación', fr: 'Mise en place', zh: '设置', hi: 'सेटअप', ar: 'الإعداد', bn: 'সেটআপ', ru: 'Настройка', ur: 'سیٹ اپ' },
    pages: ['providers', 'profiles', 'mcp-servers'],
  },
  {
    labels: { en: 'Moderating', pt: 'Moderação', es: 'Moderación', fr: 'Modération', zh: '审核', hi: 'मॉडरेशन', ar: 'الإشراف', bn: 'মডারেশন', ru: 'Модерация', ur: 'ماڈریشن' },
    pages: ['reports', 'reviews', 'webhooks'],
  },
  {
    labels: { en: 'Help', pt: 'Ajuda', es: 'Ayuda', fr: 'Aide', zh: '帮助', hi: 'सहायता', ar: 'المساعدة', bn: 'সাহায্য', ru: 'Помощь', ur: 'مدد' },
    pages: ['support'],
  },
];
