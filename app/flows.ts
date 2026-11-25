export type Resource = {
  label: string;
  url: string;
};

/** @deprecated use Resource */
export type Guide = Resource;

export type Flow = {
  title: string;
  description: string;
  /** Demo URL. Optional — video-only entries have no live demo. */
  url?: string;
  /** Short labels for the steps a multi-flow demo walks through. */
  steps?: string[];
  inDevelopment?: boolean;
  /** Static walkthrough with fictional data — no live gateway calls. */
  simulated?: boolean;
  /** Demo uses the TechGear storefront design (shown as a badge on the tile). */
  techgear?: boolean;
  /** Help/implementation guides (.docx) served from /public/guides. */
  guides?: Resource[];
  /** Integration video links (e.g. YouTube). */
  videos?: Resource[];
  /** Postman collection/environment downloads served from /public/postman. */
  postman?: Resource[];
};

export type FlowGroup = {
  category: string;
  blurb: string;
  /** Overrides the "N demos" count, e.g. when one demo contains several flows. */
  countLabel?: string;
  flows: Flow[];
};

export const flowGroups: FlowGroup[] = [
  {
    category: "Hosted Checkout",
    blurb: "Redirect Payment Page and merchant-embedded checkout flows.",
    flows: [
      {
        title: "Hosted Checkout — Configurable (Payment Page + Embedded)",
        description:
          "Both Payment Page and Embedded flows in one demo. Toggle integration mode and options live.",
        url: "https://hco-config-payment-page-front-end.vercel.app",
        guides: [
          { label: "Card Payment", url: "/guides/card-payment-hco.docx" },
          { label: "Google Pay", url: "/guides/google-pay-hco.docx" },
          { label: "PayPal", url: "/guides/paypal-hco.docx" },
          { label: "Click to Pay", url: "/guides/click-to-pay-hco.docx" },
        ],
        videos: [
          { label: "HCO for iOS", url: "https://youtu.be/kbTHMvj35Fk" },
        ],
      },
      {
        title: "Embedded Checkout — Configurable",
        description:
          "Merchant-embedded checkout form with configurable session and display options.",
        url: "https://hco-configurable-embedded.vercel.app",
        guides: [
          { label: "Guide", url: "/guides/embedded-checkout-configurable.docx" },
        ],
      },
      {
        title: "Payment Page",
        description: "Standard hosted Payment Page redirect flow — no configuration UI.",
        url: "https://hosted-checkout-indol.vercel.app",
        techgear: true,
        guides: [
          { label: "Guide", url: "/guides/payment-page.docx" },
        ],
        videos: [
          { label: "Video", url: "https://youtu.be/pmwqaiS2Fkg" },
        ],
      },
      {
        title: "Embedded Checkout",
        description: "Merchant-embedded checkout flow — fixed configuration.",
        url: "https://hosted-checkout-embedded-page.vercel.app",
        techgear: true,
        guides: [
          { label: "Guide", url: "/guides/embedded-page.docx" },
        ],
        videos: [
          { label: "Video", url: "https://youtu.be/Thj2DqOrLkg" },
        ],
      },
      {
        title: "Postman Collection",
        description:
          "Ready-to-run Postman examples of the Gateway API operations. Import the collection and the Gateway environment, add your own MTF credentials, and run the requests.",
        postman: [
          { label: "Collection", url: "/postman/gateway-api-operations.postman_collection.json" },
          { label: "Environment", url: "/postman/gateway-environment.postman_environment.json" },
        ],
      },
    ],
  },
  {
    category: "Hosted Session & 3DS",
    blurb: "Hosted Session integrations and end-to-end 3-D Secure authentication.",
    flows: [
      {
        title: "3DS End-to-End Flow",
        description:
          "Complete 3-D Secure authentication walkthrough with configurable settings.",
        url: "https://flow-3-ds.vercel.app/settings",
      },
      {
        title: "Hosted Session + 3DS — Configurable",
        description: "Hosted Session integration with 3DS, fully configurable for demos.",
        url: "https://hosted-session-configurable-fronten.vercel.app/config",
        guides: [
          { label: "Guide", url: "/guides/hosted-session-3ds-configurable.docx" },
        ],
        videos: [
          { label: "Video", url: "https://youtu.be/kXeDaTCN-LE" },
        ],
      },
      {
        title: "Hosted Session + 3DS",
        description: "Hosted Session 3DS flow with default configuration.",
        url: "https://frontend-jan25.vercel.app",
        techgear: true,
        guides: [
          { label: "Guide", url: "/guides/hosted-session-3ds.docx" },
        ],
        videos: [
          { label: "Video", url: "https://youtu.be/kXeDaTCN-LE" },
        ],
      },
      {
        title: "Click to Pay",
        description: "Click to Pay secure remote commerce checkout demo.",
        url: "https://click2pay-web.vercel.app",
        techgear: true,
        guides: [
          { label: "Guide", url: "/guides/click-to-pay-hosted-session.docx" },
        ],
        videos: [
          { label: "Video", url: "https://youtu.be/c1xk7B9d4i8" },
        ],
      },
      {
        title: "Postman Collection",
        description:
          "Ready-to-run Postman examples for the Hosted Session + 3DS flow (Create Session → Update → Initiate/Authenticate → Pay). Import the collection and the Gateway environment, add your own MTF credentials, and run the requests in order.",
        postman: [
          { label: "Collection", url: "/postman/hosted-session-3ds.postman_collection.json" },
          { label: "Environment", url: "/postman/gateway-environment.postman_environment.json" },
        ],
      },
    ],
  },
  {
    category: "CIT / MIT",
    blurb: "Tokenize a card, spend the token, bill it on a recurring agreement.",
    countLabel: "4 flows",
    flows: [
      {
        title: "CIT / MIT — Credential on File",
        description:
          "Four linked flows in one demo. The token from flow 1 carries through the rest.",
        url: "https://hco-flows.vercel.app",
        steps: [
          "Save a card, get a token",
          "Pay with the saved token",
          "Recurring agreement (CIT)",
          "Merchant-initiated charge (MIT)",
        ],
        guides: [
          { label: "Flow 1", url: "/guides/cit-mit-save-a-card.docx" },
          { label: "Flow 2", url: "/guides/cit-mit-pay-with-token.docx" },
          { label: "Flow 3", url: "/guides/cit-mit-recurring-agreement.docx" },
        ],
        videos: [
          { label: "Credential on File", url: "https://youtu.be/AvYagGbaI8c" },
          { label: "Pay with Tokens", url: "https://youtu.be/XCL_yW7N_9s" },
          { label: "Recurring CIT / MIT", url: "https://youtu.be/2hqDCz7nEGY" },
        ],
        postman: [
          { label: "Collection", url: "/postman/hosted-checkout-cit-mit.postman_collection.json" },
          { label: "Environment", url: "/postman/gateway-environment.postman_environment.json" },
        ],
      },
    ],
  },
  {
    category: "Network Tokens",
    blurb: "Provision scheme tokens and pay with them, request by request.",
    flows: [
      {
        title: "Network Tokenisation Testing Tool",
        description:
          "Enter your MTF merchant credentials and a test card, then run the network token flows one request at a time. You can edit each request before sending it.",
        url: "https://network-token-frontend.vercel.app/settings",
        inDevelopment: true,
      },
    ],
  },
  {
    category: "Fraud & Optimisation",
    blurb: "Score card-not-present payments before authorisation, and recover failed recurring charges.",
    flows: [
      {
        title: "Brighterion — CNP Fraud Decisioning",
        description:
          "Mock e-commerce checkout next to a live risk console. Pick a pre-populated shopper, pay, and watch the rules fire. Edit rules and thresholds on the fly.",
        url: "https://brighterion-demo.vercel.app",
        steps: [
          "Happy path: approve",
          "Step-up: 3DS challenge",
          "Negative path: decline",
          "Block-listed card",
        ],
        simulated: true,
      },
      {
        title: "POP — Payment Optimisation",
        description:
          "A recurring MIT declines. The merchant puts the cardholder on a POP watch list, gets a webhook when a retry is likely to approve, and recovers the payment with one click.",
        url: "https://pop-demo-delta.vercel.app",
        steps: [
          "Recurring charge declines",
          "Add to POP watch list",
          "Webhook: retry window open",
          "Try it now: MIT retry approved",
        ],
        simulated: true,
      },
    ],
  },
  {
    category: "Account Updater",
    blurb: "Keep stored cards current: find cards to check, request updates, apply the results.",
    flows: [
      {
        title: "Account Updater — Merchant & Partner",
        description:
          "Simulation-only walkthrough with fictional data. Pick a guided scenario or explore from the merchant or acquirer view.",
        url: "https://account-updater-demo.vercel.app",
        steps: [
          "Identify eligible stored cards",
          "Submit an individual or batch request",
          "See each card's outcome",
          "Review and apply updates, then report",
        ],
        simulated: true,
      },
    ],
  },
  {
    category: "Wallets — Direct Payment",
    blurb:
      "Google Pay, Apple Pay and PayPal taken on a merchant-hosted checkout through the Direct Payment API.",
    flows: [
      {
        title: "Google Pay — Direct Payment",
        description:
          "Google Pay button on the TechGear checkout; gateway decrypts the token and processes PAY.",
        url: "https://googlepay-direct.vercel.app",
        techgear: true,
        inDevelopment: true,
      },
      {
        title: "Apple Pay — Direct Payment",
        description:
          "Apple Pay on the web with merchant validation; gateway decrypts the token and processes PAY. Safari on Apple devices.",
        url: "https://applepay-direct.vercel.app",
        techgear: true,
        inDevelopment: true,
      },
      {
        title: "PayPal — Direct Payment",
        description:
          "PayPal Browser Payment: initiate, approve on PayPal, confirm on the merchant site.",
        url: "https://paypal-direct.vercel.app",
        techgear: true,
        inDevelopment: true,
      },
    ],
  },
  {
    category: "Payment Plans",
    blurb: "Installment and deferred payment plans through Direct Payment and Hosted Checkout.",
    flows: [
      {
        title: "Payment Plans — Direct Payment + Hosted Checkout",
        description:
          "Find qualifying plans with Payment Options Inquiry and pay with an offer ID, or let the payer pick a plan on the Payment Page.",
        url: "https://payment-plans-demo.vercel.app",
        techgear: true,
        inDevelopment: true,
      },
    ],
  },
  {
    category: "RuPay (India)",
    blurb: "RuPay payments with NPCI OTP authentication through Direct Payment and Hosted Checkout.",
    flows: [
      {
        title: "RuPay — Direct Payment + Hosted Checkout",
        description:
          "Authentication API with OTP on the merchant page or the bank page, then PAY; or the same payment on the Payment Page.",
        url: "https://rupay-demo.vercel.app",
        techgear: true,
        inDevelopment: true,
      },
    ],
  },
  {
    category: "Integration Videos",
    blurb: "Walkthrough videos for integrations without a live demo here.",
    flows: [
      {
        title: "Mobile SDK",
        description: "Mobile SDK integration walkthrough.",
        inDevelopment: true,
        videos: [
          { label: "Watch video", url: "https://youtu.be/z_E5GMLXu3k" },
        ],
      },
      {
        title: "Apple Pay — Hosted Session",
        description: "Apple Pay for Hosted Session integration walkthrough.",
        inDevelopment: true,
        videos: [
          { label: "Watch video", url: "https://youtu.be/xAFZuSDcmYU" },
        ],
      },
    ],
  },
];
