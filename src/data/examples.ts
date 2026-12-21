export type Verdict = 'positive' | 'negative' | 'inconclusive';

export type ExampleId = 'marketplace' | 'forum' | 'gameChat' | 'profile' | 'productReview';

export interface ToolCall {
  server: string;
  tool: string;
  arguments: Record<string, unknown>;
  result: string;
}

export interface Example {
  id: ExampleId;
  verdict: Verdict;
  request: unknown;
  trace: ToolCall[];
  review: unknown;
}

export interface ExampleTexts {
  marketplace: {
    reporterNote: string;
    listingTitle: string;
    listingDescription: string;
    sellerHistory: string;
    priceReference: string;
    reportSummary: string;
    reviewSummary: string;
  };
  forum: {
    body: string;
    threadTitle: string;
    earlierPost: string;
    replyPost: string;
    userRecord: string;
    reportSummary: string;
    reviewSummary: string;
    rule: string;
  };
  gameChat: {
    message: string;
    context: [string, string, string];
    relationship: string;
    reportSummary: string;
    reviewSummary: string;
  };
  profile: {
    bio: string;
    reportSummary: string;
    reviewSummary: string;
  };
  productReview: {
    reporterNote: string;
    productName: string;
    reviewTitle: string;
    reviewBody: string;
    authorReviews: string;
    order: string;
    reportSummary: string;
    reviewSummary: string;
  };
}

export function buildExamples(t: ExampleTexts): Example[] {
  return [
    {
      id: 'marketplace',
      verdict: 'positive',
      request: {
        profile: '019f3a1c-6b2e-7c41-9a0e-2f8d5c7b1e04',
        payload: {
          type: 'listing',
          reason: 'scam',
          reporter: { id: 'u_88213', note: t.marketplace.reporterNote },
          listing: {
            id: 'lst_51f0c2',
            title: t.marketplace.listingTitle,
            description: t.marketplace.listingDescription,
            price: { amount: 389.0, currency: 'USD' },
            category: 'electronics/phones',
            photos: 3,
            created_at: '2026-12-18T21:04:11Z',
          },
          seller: {
            id: 'u_40977',
            username: 'techdeals_outlet',
            account_age_days: 2,
            completed_sales: 0,
            rating: null,
          },
        },
      },
      trace: [
        {
          server: 'marketplace',
          tool: 'get_seller_history',
          arguments: { seller_id: 'u_40977' },
          result: t.marketplace.sellerHistory,
        },
        {
          server: 'marketplace',
          tool: 'get_price_reference',
          arguments: { category: 'electronics/phones', query: 'Pixelon X12 Pro 1TB' },
          result: t.marketplace.priceReference,
        },
      ],
      review: {
        id: '019f3b02-1d7a-7e90-b3c4-6a1f0e2d9c58',
        report_id: '019f3b01-f4e2-7a13-8d5b-0c9e7f6a2b41',
        attempt_id: '019f3b01-f8c0-7b6d-a2e1-5d4c3b2a1f09',
        status: 'positive',
        extra: {
          report_summary: t.marketplace.reportSummary,
          review_summary: t.marketplace.reviewSummary,
          category: 'fraud',
          action: 'remove_and_suspend',
          confidence: 0.96,
        },
        created_at: '2026-12-19T13:42:07Z',
      },
    },
    {
      id: 'forum',
      verdict: 'positive',
      request: {
        profile: '019f3a1d-0c4f-7d22-8e61-4b9a2c7f3e15',
        payload: {
          type: 'post',
          reason: 'harassment',
          reporter: { id: 'u_207', name: 'ana_dev' },
          post: {
            id: 'p_99120',
            author: { id: 'u_311', name: 'kernel_panic', joined: '2024-03-02' },
            body: t.forum.body,
            edited: false,
          },
          thread: {
            id: 't_4471',
            title: t.forum.threadTitle,
            recent_posts: [
              { author: 'ana_dev', body: t.forum.earlierPost },
              { author: 'kernel_panic', body: t.forum.replyPost },
            ],
          },
        },
      },
      trace: [
        {
          server: 'forum',
          tool: 'get_user_record',
          arguments: { user_id: 'u_311' },
          result: t.forum.userRecord,
        },
      ],
      review: {
        id: '019f3b05-6e21-7f08-9c3d-1b2a4e5f6d70',
        report_id: '019f3b05-3a90-7c4e-b1d2-8f7e6d5c4b3a',
        attempt_id: '019f3b05-3d17-7a95-8e64-2c1b0a9f8e7d',
        status: 'positive',
        extra: {
          report_summary: t.forum.reportSummary,
          review_summary: t.forum.reviewSummary,
          rule: t.forum.rule,
          action: 'suspend',
          suspension_days: 7,
        },
        created_at: '2026-12-19T14:03:51Z',
      },
    },
    {
      id: 'gameChat',
      verdict: 'negative',
      request: {
        profile: '019f3a1e-9b6d-7a83-a5f2-7e1c0d4b8a26',
        payload: {
          type: 'chat_message',
          reason: 'threat',
          reporter: { id: 'pl_552', name: 'Rook' },
          match: { id: 'm_7781', mode: 'ranked_duo', region: 'sa-east' },
          message: {
            id: 'c_1203',
            sender: { id: 'pl_918', name: 'NightOwl' },
            text: t.gameChat.message,
            sent_at: '2026-12-19T01:17:44Z',
          },
          context: [
            { sender: 'Rook', text: t.gameChat.context[0] },
            { sender: 'NightOwl', text: t.gameChat.context[1] },
            { sender: 'Rook', text: t.gameChat.context[2] },
          ],
        },
      },
      trace: [
        {
          server: 'game',
          tool: 'get_relationship',
          arguments: { player_a: 'pl_918', player_b: 'pl_552' },
          result: t.gameChat.relationship,
        },
      ],
      review: {
        id: '019f3b09-2f4c-7b51-8a7e-3d6c9b0a1e82',
        report_id: '019f3b08-e7a3-7d90-9b1c-4a5f2e8d7c63',
        attempt_id: '019f3b08-eb5d-7f14-a3c6-0d9e8c7b6a54',
        status: 'negative',
        extra: {
          report_summary: t.gameChat.reportSummary,
          review_summary: t.gameChat.reviewSummary,
          action: 'none',
          mute_minutes: 0,
        },
        created_at: '2026-12-19T01:18:20Z',
      },
    },
    {
      id: 'profile',
      verdict: 'positive',
      request: {
        profile: '019f3a1f-4a7e-7c19-b8d3-5f2e1a0c9b37',
        payload: {
          type: 'profile',
          reason: 'spam',
          profile: {
            id: 'u_7731',
            display_name: 'Crypto Signals 💎',
            bio: t.profile.bio,
            links: ['https://t.me/x10signals_vip'],
            followers: 12,
            following: 4980,
            created_at: '2026-12-17T08:30:00Z',
          },
        },
      },
      trace: [],
      review: {
        id: '019f3b0c-8d1e-7e62-9f4a-6b3c2d1e0f93',
        report_id: '019f3b0c-5b27-7a08-8c9d-2e1f0a9b8c74',
        attempt_id: '019f3b0c-5f84-7c3b-b2a1-9d8c7e6f5a65',
        status: 'positive',
        extra: {
          report_summary: t.profile.reportSummary,
          review_summary: t.profile.reviewSummary,
          category: 'spam',
          action: 'ban',
          prompt_injection_attempt: true,
        },
        created_at: '2026-12-19T15:27:12Z',
      },
    },
    {
      id: 'productReview',
      verdict: 'inconclusive',
      request: {
        profile: '019f3a20-7c3b-7f45-a1e6-8d4f3b2a1c48',
        payload: {
          type: 'product_review',
          reason: 'fake_review',
          reporter: { id: 'u_1450', note: t.productReview.reporterNote },
          product: { id: 'sku_2290', name: t.productReview.productName },
          review: {
            id: 'r_66120',
            rating: 5,
            title: t.productReview.reviewTitle,
            body: t.productReview.reviewBody,
            verified_purchase: true,
            created_at: '2026-12-16T19:55:02Z',
          },
          author: { id: 'u_9001', account_age_days: 11, reviews_written: 9 },
        },
      },
      trace: [
        {
          server: 'store',
          tool: 'get_author_reviews',
          arguments: { user_id: 'u_9001' },
          result: t.productReview.authorReviews,
        },
        {
          server: 'store',
          tool: 'get_order',
          arguments: { review_id: 'r_66120' },
          result: t.productReview.order,
        },
      ],
      review: {
        id: '019f3b10-1a2b-7c3d-8e4f-5a6b7c8d9e0f',
        report_id: '019f3b0f-d3e4-7f56-a7b8-c9d0e1f2a3b4',
        attempt_id: '019f3b0f-d7c6-7b5a-9e8d-7c6b5a4f3e2d',
        status: 'inconclusive',
        extra: {
          report_summary: t.productReview.reportSummary,
          review_summary: t.productReview.reviewSummary,
          category: 'suspected_incentivized_review',
          action: 'escalate',
          confidence: 0.48,
        },
        created_at: '2026-12-19T16:10:45Z',
      },
    },
  ];
}
