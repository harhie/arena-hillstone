/* GreenLight Bilingual (KO / EN) Controller */
(() => {
  const EN_DETAILS = {
    "why": {
      kicker: "WHY GREENLIGHT",
      title: "Facing these tough business decisions?",
      summary: "Structure your most critical pre-launch decisions with proven diagnostic algorithms and global strategy consulting frameworks — not guesswork.",
      whyCards: [
        {
          title: "\"I see market potential, but I don't know where to start.\"",
          desc: "Without a systematic way to validate execution feasibility, even promising ideas end up relying on intuition."
        },
        {
          title: "\"Top-tier consulting costs tens of thousands of dollars, while generic advice is too shallow.\"",
          desc: "You need rigorous strategic depth, but traditional consulting firm fees are out of reach for early decisions."
        },
        {
          title: "\"Asking general AI only returns surface-level search summaries and the same generic answers.\"",
          desc: "You need an outcome driven by verified diagnostic algorithms, not simple web summaries."
        }
      ],
      source: "Source: GreenLight Official Service Overview · greenlight.hillstone.cc"
    },
    "mbb": {
      kicker: "GLOBAL CONSULTING FRAMEWORK",
      title: "Proven methodologies from the world's top 3 consulting firms",
      summary: "We implemented the core methodologies of the global top 3 strategy firms — refined over 50+ years of executive decision-making — into AI for every business validation.",
      mbbCards: [
        {
          logo: "images/keynote/wall-mckinsey.svg",
          logoAlt: "McKinsey & Company",
          logoHeight: 24,
          subtitle: "Hypothesis-Driven Problem Solving",
          dotColor: "#e11d48",
          items: [
            { name: "MECE Analysis", desc: "Decomposes problems exhaustively with mutually exclusive, collectively exhaustive categories." },
            { name: "Hypothesis-Driven Approach", desc: "Establishes core hypotheses upfront and systematically tests them against data and evidence." },
            { name: "Pyramid Principle", desc: "Structured executive communication that leads with the conclusion backed by clear logic." },
            { name: "Issue Tree", desc: "Breaks complex business questions down into testable, structured sub-questions." }
          ]
        },
        {
          logo: "images/keynote/wall-bcg.svg",
          logoAlt: "BCG",
          logoHeight: 24,
          subtitle: "Strategic Framework Design",
          dotColor: "#e2e8f0",
          items: [
            { name: "Tailored Framework Selection", desc: "Combines the optimal analytical frameworks for each business model and decision context." },
            { name: "Competitive Positioning", desc: "Systematically evaluates market competition, moats, and differentiation opportunities." },
            { name: "Growth Strategy Design", desc: "Cross-analyzes market attractiveness and internal capabilities to map growth paths." },
            { name: "Scenario Planning", desc: "Compares multiple assumption scenarios to identify the most resilient strategy." }
          ]
        },
        {
          logo: "images/keynote/wall-bain.svg",
          logoAlt: "BAIN & COMPANY",
          logoHeight: 20,
          subtitle: "Execution-Focused Recommendations",
          dotColor: "#f59e0b",
          items: [
            { name: "Results-Oriented Advice", desc: "Goes beyond analysis to deliver concrete, immediately executable action plans." },
            { name: "Unit Economics Analysis", desc: "Dissects revenue, cost, and margin per unit to reveal true profitability dynamics." },
            { name: "Customer-Centric Strategy", desc: "Builds strategy around real customer behavior and actual purchasing decision flows." },
            { name: "KPIs & Kill Criteria", desc: "Defines measurable success metrics alongside explicit stop/pivot thresholds." }
          ]
        }
      ]
    },
    "2": {
      kicker: "02 · LOCALIZED DATA",
      title: "Localized Optimization by Market & Industry",
      summary: "Even the same strategic framework must be applied differently depending on local regulation, market structure, and industry dynamics. Built on Hillstone Partners' 10+ years of consulting data across 1,000+ Korean companies, GreenLight delivers customized analysis tailored to local laws, regulations, and market realities.",
      bullets: [
        "Developed the Standard University Investment Evaluation Model for KISED (Korea Institute of Startup & Entrepreneurship Development)",
        "Startup evaluation & judging for Gyeonggi Business & Science Accelerator, Daejeon Business Agency, KAIA, Daegu CCEI, Sogang Univ., Dongguk Univ., Daegu C-LAB, and Venture Startup Casting Fair",
        "Judging for ITS2019 & ITS2020 SME Tech Innovation Expo, Asia Economy TV Block Battle, Huobi-WaykiChain Hackathon, and Soongsil Univ. Innovation Day Blockchain Competition",
        "Entrepreneurship & investment lectures for KISED, Ministry of Science and ICT, Seoul National Univ. (Digital Economy & DAO), SADI Startup Program, and Fudan University International Conference (Shanghai)"
      ],
      source: "Source: Hillstone Partners Track Record in Consulting, Evaluation & Education"
    },
    "3": {
      kicker: "HOW IT WORKS",
      title: "From Conversation to Strategy Report",
      summary: "Complex business analysis is structured into 6 systematic steps. Verified facts and evidence gathered at each stage sharpen the accuracy of the next.",
      steps: [
        {
          num: "01",
          badge: "Approx. 10 min",
          title: "Tell us about your business",
          desc: "Through 4 core questions, we capture the full picture of your business — what problem you solve, who your customers are, and the environment you operate in.",
          chips: [
            "Purpose & Problem",
            "Core Product / Service",
            "Target Customers",
            "Market & Geography",
            "Current Stage",
            "Revenue Model",
            "Resources & Constraints",
            "Success Criteria & Risks"
          ]
        },
        {
          num: "02",
          badge: "Automated",
          title: "Design a tailored analytical structure",
          desc: "Based on your answers, GreenLight identifies your business type and critical issues to select the optimal analytical framework — adapting focus across market entry, new services, margin improvement, or regulated industries.",
          dots: [
            "Market, Customer & Competition",
            "Revenue, Cost & Unit Economics",
            "Regulation, Legal & Operational Control",
            "Technology, Resources & Execution"
          ]
        },
        {
          num: "03",
          badge: "Automated",
          title: "Formulate testable core hypotheses",
          desc: "We derive the key hypotheses that most impact business success. Each hypothesis explicitly defines <strong>\"what evidence would disprove this hypothesis\"</strong> to eliminate confirmation bias.",
          quote: {
            label: "Example Core Hypothesis",
            text: "\"An information-only model without direct fund custody is better suited for initial launch.\"",
            tags: [
              { text: "Under Test", accent: false },
              { text: "Falsification Criteria Included", accent: true }
            ]
          }
        },
        {
          num: "04",
          badge: "Automated",
          title: "Research market, regulation & competitors",
          desc: "GreenLight directly researches external data required to test each hypothesis — prioritizing <strong>authoritative sources</strong> such as statutes, regulatory filings, and official statistics, with citations and dates recorded.",
          stepBars: [
            { label: "Laws, Regulators & Gov. Data", rank: "Highest", pct: 100 },
            { label: "Corporate Filings & Official Stats", rank: "High", pct: 85 },
            { label: "Academic Papers & Trade Assoc.", rank: "Medium", pct: 70 },
            { label: "Reputable Research & Press", rank: "Ref.", pct: 55 }
          ]
        },
        {
          num: "05",
          badge: "Approx. 5–10 min",
          title: "Confirm only what matters most",
          desc: "Incorporating research findings, we ask follow-up questions strictly on unresolved key issues. Anything verifiable externally is researched for you — we only ask <strong>information only the founder knows</strong>, along with why it matters.",
          checks: [
            "Specific questions, one at a time",
            "\"Unknown\" or \"No data\" options supported",
            "Clear context on why each question is asked",
            "Edit any previous answer at any time"
          ]
        },
        {
          num: "06",
          badge: "Final Output",
          title: "Your strategy consulting report is complete",
          desc: "Once sufficient evidence is gathered, we verify report readiness and generate your final consulting report. Any remaining unverified items are transparently flagged so you know exactly what is confirmed fact versus assumption."
        }
      ]
    },
    "axes": {
      kicker: "ANALYSIS CAPABILITIES",
      title: "Every dimension of your business, covered",
      summary: "Regardless of which strategic framework is applied, GreenLight systematically checks these 10 core axes to ensure zero blind spots.",
      axesCards: [
        {
          icon: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
          title: "Customer Demand",
          desc: "Do target customers truly need this service, and are they willing to pay?"
        },
        {
          icon: '<svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
          title: "Value Proposition",
          desc: "What differentiated value does it offer over existing alternatives?"
        },
        {
          icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
          title: "Market & Competition",
          desc: "What are the market structure, competitive intensity, and entry barriers?"
        },
        {
          icon: '<svg viewBox="0 0 24 24"><line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
          title: "Unit Economics",
          desc: "Is the revenue model sustainable, and do the unit economics work?"
        },
        {
          icon: '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
          title: "Operations",
          desc: "Are the operational systems and processes ready to deliver reliably?"
        },
        {
          icon: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
          title: "Tech & Data",
          desc: "Can the required technology capabilities and data infrastructure be secured?"
        },
        {
          icon: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
          title: "Legal & Regulation",
          desc: "Can the business meet all applicable laws, licenses, and regulatory rules?"
        },
        {
          icon: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
          title: "Execution Resources",
          desc: "Are talent, budget, and partnerships sufficient for execution?"
        },
        {
          icon: '<svg viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
          title: "Risks & Dependencies",
          desc: "What core failure risks and external dependencies threaten the business?"
        },
        {
          icon: '<svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
          title: "Success Metrics",
          desc: "Are there clear KPIs and measurement criteria to judge success or failure?"
        }
      ]
    },
    "4": {
      kicker: "CONSULTING REPORT · 10 CHAPTERS",
      title: "10-Chapter Executive Report Structure",
      summary: "From the governing verdict to market, unit economics, risk validation, a 30·60·90-day roadmap, open gaps, and full citations — structured across 10 chapters.",
      chapters: [
        { num: "01", title: "Executive Verdict", desc: "The single most important decision to make right now" },
        { num: "02", title: "SCQA Framing", desc: "Situation, Complication, Key Question, and Answer" },
        { num: "03", title: "Core Recommendations", desc: "Concrete, actionable strategic prescriptions aligned with the verdict" },
        { num: "04", title: "Market, Customer & Competition", desc: "Evidence-based analysis of market dynamics and positioning" },
        { num: "05", title: "Unit Economics & Feasibility", desc: "Sustainability of the revenue model and cash-flow validation" },
        { num: "06", title: "Risk Analysis", desc: "Legal, regulatory, operational, and technical risk factors" },
        { num: "07", title: "Verified vs. Refuted Hypotheses", desc: "Which assumptions held up and which were disproven" },
        { num: "08", title: "30·60·90-Day Action Plan", desc: "Phased execution roadmap with explicit stop/pivot criteria" },
        { num: "09", title: "Unverified Items & Limitations", desc: "Transparent disclosure of remaining data gaps" },
        { num: "10", title: "Sources & Evidence Appendix", desc: "Complete list of references and data citations used" }
      ]
    },
    "usecases": {
      kicker: "USE CASES · 6 SCENARIOS",
      title: "Tailored Validation Scenarios by Stage",
      summary: "Six representative business scenarios showing the primary issues and analytical lenses GreenLight prioritizes for each decision type.",
      useCases: [
        {
          badge: "Market Entry",
          title: "Expanding into a new country or market",
          desc: "Systematically analyzes market structure, regulatory barriers, competition, and local customer demand before entry.",
          chips: ["Market & Competition", "Licensing & Regs", "Localization"]
        },
        {
          badge: "New Venture",
          title: "Preparing a new product or service launch",
          desc: "Validates real customer pain, market sizing, differentiation against substitutes, and revenue sustainability from idea to launch.",
          chips: ["Problem Validation", "Market Sizing", "Revenue Model"]
        },
        {
          badge: "Profitability",
          title: "Generating revenue with weak margins",
          desc: "Decomposes revenue and cost structure to pinpoint key levers — pricing, fixed/variable costs, and turnover.",
          chips: ["Cost Structure", "Unit Economics", "Pricing Strategy"]
        },
        {
          badge: "High-Regulation",
          title: "Finance, digital assets, healthcare & regulated fields",
          desc: "Prioritizes applicable statutes, regulator requirements, licensing paths, and prohibited practices to design a compliant operating model.",
          chips: ["Regulatory Review", "Licensing", "Compliance Control"]
        },
        {
          badge: "Investment & M&A",
          title: "Preparing for fundraising or acquisitions",
          desc: "Evaluates valuation risks, financial and non-financial diligence angles, growth drivers, and structural vulnerabilities.",
          chips: ["Valuation Check", "Due Diligence", "M&A Synergy"]
        },
        {
          badge: "Business Pivot",
          title: "Restructuring or pivoting an existing model",
          desc: "Identifies new growth engines from existing capabilities and designs a phased transition plan that minimizes execution risk.",
          chips: ["Capability Shift", "New Growth Engine", "Risk Minimization"]
        }
      ]
    },
    "5": {
      kicker: "TRANSPARENT PRICING",
      title: "All Plans (1 Consulting = 20P)",
      summary: "Pay only for what you need — no monthly subscriptions or auto-renewals.",
      pricingPlans: [
        {
          badge: "1-Time Welcome",
          name: "First Diagnosis Welcome",
          points: "20P · 1 Consulting",
          origPrice: "KRW 59,000",
          price: "KRW 19,900",
          off: "66% OFF",
          meta: "KRW 19,900 / case · 1 per account",
          desc: "One-time introductory offer for first-time founders and early-stage builders.",
          ctaText: "Get Started",
          best: false
        },
        {
          badge: "Standard Single",
          name: "Standard 1-Pack",
          points: "20P · 1 Consulting",
          origPrice: "KRW 59,000",
          price: "KRW 39,000",
          off: "34% OFF",
          meta: "KRW 39,000 / case · Launch discount",
          desc: "Ideal for validating a single business idea and receiving a full executive report.",
          ctaText: "Get Started",
          best: false
        },
        {
          badge: "BEST · Most Popular",
          name: "Pivot & Compare 3-Pack",
          points: "60P · 3 Consultings",
          origPrice: "KRW 177,000",
          price: "KRW 89,000",
          off: "50% OFF",
          meta: "Approx. KRW 29,660 / case · 90 days",
          desc: "Recommended for comparing 3 candidate ideas or iterating on pricing and pivot scenarios.",
          ctaText: "Start with 3-Pack",
          best: true
        },
        {
          badge: "Pro & Enterprise",
          name: "Pro · Team 10-Pack",
          points: "200P · 10 Consultings",
          origPrice: "KRW 590,000",
          price: "KRW 249,000",
          off: "58% OFF",
          meta: "KRW 24,900 / case · 180 days",
          desc: "Built for consultants, accelerators, and corporate strategy teams running multiple evaluations.",
          ctaText: "Get Started",
          best: false
        }
      ],
      pricingNotes: {
        includedTitle: "Included in Every Consulting (20P)",
        included: [
          "16-industry tailored diagnostic interview & issue-tree design",
          "Real-time public market, competitor & regulatory research with citations",
          "Cash & operating break-even (BEP), peak capacity, and 12-month cash flow",
          "Executive verdict (Go / Pivot / Hold) & full PDF strategy report"
        ],
        policyTitle: "Transparent Policy & Institutional Vouchers",
        policy: [
          "No recurring subscriptions — charge points and use only when needed",
          "100% automatic point refund if a system error prevents report generation",
          "Custom bulk vouchers (50+ cases) available for universities, incubators & enterprises."
        ],
        voucherLabel: "Inquire about Institutional Vouchers →",
        voucherHref: "contact.html"
      }
    },
    "6": {
      kicker: "SECURITY & CONFIDENTIALITY",
      title: "4 Security Principles Protecting Your Ideas",
      summary: "From zero-training isolation to end-to-end encryption, strict access control, and permanent deletion, we safeguard your undisclosed business data.",
      securityCards: [
        {
          kicker: "01 · ZERO TRAINING",
          title: "Never Used for AI Model Training",
          desc: "Your business ideas, cost structures, and strategic inputs are never used to train external public AI models — eliminating any risk of leaking your concept into another user's results."
        },
        {
          kicker: "02 · ENCRYPTION & ANONYMIZED SEARCH",
          title: "Encrypted Transit & Anonymized Research",
          desc: "All data is protected in transit (SSL/TLS) and at rest. When running live market and competitor research, queries strip out your brand name and sensitive figures, using only generic industry keywords."
        },
        {
          kicker: "03 · STRICT ISOLATION & IP RIGHTS",
          title: "Strict Access Control & 100% IP Ownership",
          desc: "Row-level security (RLS) blocks arbitrary access by other users or staff; support review occurs only upon your explicit request. 100% of intellectual property rights to your inputs and reports belong to you."
        },
        {
          kicker: "04 · DATA SOVEREIGNTY & PURGE",
          title: "On-Demand Permanent Deletion",
          desc: "If you prefer not to keep records on our servers after downloading your PDF report, you may delete or request permanent erasure at any time — irreversibly removing your session and analysis data."
        }
      ],
      securityFaqs: [
        {
          q: "Q. My startup idea is confidential. Could my inputs train AI models and leak to others?",
          a: "Never. GreenLight (operated by Hillstone Partners) exclusively uses enterprise Zero-Training APIs that never use customer inputs for model training, with strict tenant isolation so your ideas never surface in anyone else's outputs."
        },
        {
          q: "Q. Can Hillstone staff or operators view my business plan without permission?",
          a: "Row-level security (RLS) and least-privilege controls strictly prevent arbitrary viewing by other users or staff. Limited inspection occurs only when you explicitly request and consent to technical support."
        },
        {
          q: "Q. Can I completely erase my business data from the servers after receiving my report?",
          a: "Yes. After saving your final PDF report, you can delete your session or request permanent erasure to irreversibly remove your answers and analysis data without delay."
        },
        {
          q: "Q. Who owns the intellectual property of my inputs and the generated strategy report?",
          a: "100% belongs to you. Hillstone claims zero ownership over your business inputs or final reports, and never sells or shares your data with third parties."
        }
      ]
    }
  };

  window.GREENLIGHT_EN_DETAILS = EN_DETAILS;

  // 셀렉터별 영문 텍스트 매핑
  const EN_UI = [
    { sel: '.nav-links a[href="#method"]', text: 'Methodology' },
    { sel: '.nav-links a[href="#process"]', text: 'How It Works' },
    { sel: '.nav-links a[href="#report"]', text: 'Analysis & Report' },
    { sel: '.nav-links a[href="#pricing"]', text: 'Pricing' },
    { sel: '.nav-links a[href="#security"]', text: 'Security' },
    { sel: '.nav-cta', text: 'Start Consulting' },

    { sel: '#mobileDrawer a[href="#method"]', text: 'Methodology (12 Frameworks · 1,000+ Data)' },
    { sel: '#mobileDrawer a[href="#process"]', text: 'How It Works (6-Step Process)' },
    { sel: '#mobileDrawer a[href="#report"]', text: 'Analysis & Report (10 Axes · 10 Chapters)' },
    { sel: '#mobileDrawer a[href="#pricing"]', text: 'Pricing (From KRW 19,900 · 20P)' },
    { sel: '#mobileDrawer a[href="#security"]', text: 'Security & Confidentiality' },
    { sel: '#mobileDrawer a[href="faq.html"]', text: 'FAQ' },
    { sel: '#mobileDrawer a[href="contact.html"]', text: 'Contact Us' },

    // Hero
    { sel: '#hero .cover-subtitle', text: 'AI Strategy Consulting for Business Validation' },
    { sel: '#hero .cover-desc', text: 'Combining core frameworks from the global Top 3 consulting firms (McKinsey · BCG · Bain) with 1,000+ verified enterprise cases to deliver objective diagnostics and an actionable roadmap.' },
    { sel: '#hero .btn-pill-primary', text: 'Start Consulting →' },
    { sel: '#hero .detail-trigger', text: 'Why GreenLight? +' },
    { sel: '#hero .cover-meta span:nth-child(2)', text: '16-Industry Tailored Validation' },
    { sel: '#hero .cover-meta span:nth-child(3)', text: 'Zero-Training · End-to-End Encryption' },
    { sel: '#hero .scroll-cue', text: 'Scroll down to explore ↓' },

    // 01 Method
    { sel: '#method .hero-metric', text: '12' },
    { sel: '#method .slide-h2', text: 'McKinsey · BCG · Bain Frameworks' },
    { sel: '#method .slide-sub', text: 'From MECE, hypothesis-driven testing, and issue trees to unit economics and scenario planning — 12 core methodologies from the top 3 global strategy firms, powered by AI.' },
    { sel: '#method .detail-trigger', text: 'Explore Methodologies +' },

    // 02 Localized Data
    { sel: '#method-data .hero-metric', text: '1,000+' },
    { sel: '#method-data .slide-h2', text: 'Grounded in Verified Enterprise Data' },
    { sel: '#method-data .slide-sub', text: 'Built on 10+ years of consulting data across 1,000+ companies, customized to reflect real local laws, regulations, and market structures.' },
    { sel: '#method-data .detail-trigger', text: 'View Track Record +' },

    // 03 How It Works
    { sel: '#process .hero-metric', text: '6 Steps' },
    { sel: '#process .slide-h2', text: 'From Conversation to Strategy Report' },
    { sel: '#process .slide-sub', text: 'Start with 4 core questions (approx. 10 min), followed by tailored framework design, falsifiable hypotheses, live source research, targeted follow-ups, and your final report.' },
    { sel: '#process .detail-trigger', text: 'View 6-Step Process +' },

    // 04 10 Core Axes
    { sel: '#report .hero-metric', text: '10 Axes' },
    { sel: '#report .slide-h2', text: 'Every Angle of Your Business, Covered' },
    { sel: '#report .slide-sub', text: 'Systematic diagnostics across 10 core axes — customer demand, value proposition, competition, unit economics, operations, regulation, and key risks.' },
    { sel: '#report .detail-trigger', text: 'View All 10 Axes +' },

    // 05 Pyramid Report
    { sel: '#report-pyramid .hero-metric', text: '10 Chapters' },
    { sel: '#report-pyramid .slide-h2', text: 'Conclusion-First Pyramid Report' },
    { sel: '#report-pyramid .slide-sub', text: 'Structured with the McKinsey Pyramid Principle: leading with the core verdict while clearly separating cited facts from strategic inference.' },
    { sel: '#report-pyramid .detail-trigger', text: 'View 10 Chapters +' },

    // 06 Use Cases
    { sel: '#use-cases .hero-metric', text: '6 Scenarios' },
    { sel: '#use-cases .slide-h2', text: 'Tailored Analysis for Diverse Ventures' },
    { sel: '#use-cases .slide-sub', text: 'Adapts analytical depth and focus across market entry, new launches, margin improvement, regulated sectors, investment/M&A, and business pivots.' },
    { sel: '#use-cases .detail-trigger', text: 'Explore 6 Use Cases +' },

    // 07 Welcome Offer
    { sel: '#pricing .hero-metric', text: '₩19,900' },
    { sel: '#pricing .slide-h2', text: 'No Subscription · 66% Off First Diagnosis' },
    { sel: '#pricing .slide-sub', text: 'Transparent point-based pricing (20P per consulting). Start your first executive strategy validation at KRW 19,900 (regularly KRW 59,000).' },
    { sel: '#pricing .btn-pill-primary', text: 'Start with Welcome Offer →' },
    { sel: '#pricing .detail-trigger', text: 'View Full Pricing +' },

    // 08 Security
    { sel: '#security .hero-metric', text: '100%' },
    { sel: '#security .slide-h2', html: 'Your Undisclosed Business Idea,<br />Strictly Confidential to You' },
    { sel: '#security .slide-sub', text: 'Cautious about sharing your startup concept and unit economics? GreenLight protects your confidentiality and exclusive IP rights through zero-training isolation and end-to-end encryption.' },
    { sel: '#security .btn-pill-primary', text: 'Start Consulting →' },
    { sel: '#security .detail-trigger', text: '4 Security Principles & FAQ +' },

    // Footer
    { sel: '.footer-brand-col p', text: 'GreenLight AI Consulting is an analytical decision-support tool. It does not replace definitive professional advice in legal, medical, or investment domains; please consult licensed specialists for critical decisions.' },
    { sel: '.footer-cols .footer-col:nth-child(1) h4', text: 'Service' },
    { sel: '.footer-cols .footer-col:nth-child(1) a[href="#method"]', text: 'Methodology' },
    { sel: '.footer-cols .footer-col:nth-child(1) a[href="#process"]', text: 'How It Works' },
    { sel: '.footer-cols .footer-col:nth-child(1) a[href="#report"]', text: 'Analysis & Report' },
    { sel: '.footer-cols .footer-col:nth-child(1) a[href="#pricing"]', text: 'Pricing' },
    { sel: '.footer-cols .footer-col:nth-child(1) a[href="#security"]', text: 'Security & Confidentiality' },
    { sel: '.footer-cols .footer-col:nth-child(2) h4', text: 'Support' },
    { sel: '.footer-cols .footer-col:nth-child(2) a[href="faq.html"]', text: 'FAQ' },
    { sel: '.footer-cols .footer-col:nth-child(2) a[href="terms.html"]', text: 'Terms of Service' },
    { sel: '.footer-cols .footer-col:nth-child(2) a[href="privacy.html"]', text: 'Privacy Policy' },
    { sel: '.footer-cols .footer-col:nth-child(2) a[href="contact.html"]', text: 'Contact (contact@hillstone.cc)' }
  ];

  const EN_SECTION_NAMES = {
    'hero': 'Home',
    'method': 'MBB Frameworks',
    'method-data': 'Verified Data',
    'process': '6-Step Process',
    'report': '10 Core Axes',
    'report-pyramid': 'Pyramid Report',
    'use-cases': 'Use Cases',
    'pricing': 'Pricing',
    'security': 'Security & Start'
  };

  const KO_META = {
    title: document.title,
    desc: document.querySelector('meta[name="description"]')?.getAttribute('content') || ''
  };
  const EN_META = {
    title: 'GreenLight — AI Business Validation & Strategy Consulting',
    desc: 'Combining McKinsey, BCG, and Bain strategic frameworks with 1,000+ verified enterprise cases for rigorous AI business validation.'
  };

  // 한국어 원본 스냅샷 저장
  const koSnapshots = EN_UI.map((item) => {
    const el = document.querySelector(item.sel);
    return {
      el,
      item,
      koText: el ? el.textContent : '',
      koHtml: el ? el.innerHTML : ''
    };
  });

  const koSectionNames = {};
  document.querySelectorAll('.story-section').forEach((sec) => {
    koSectionNames[sec.id] = sec.dataset.sectionName || '';
  });

  function applyLang(lang, updateUrl) {
    const isEn = lang === 'en';
    window.GREENLIGHT_LANG = isEn ? 'en' : 'ko';
    document.documentElement.lang = isEn ? 'en' : 'ko';
    document.title = isEn ? EN_META.title : KO_META.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', isEn ? EN_META.desc : KO_META.desc);

    koSnapshots.forEach(({ el, item, koText, koHtml }) => {
      if (!el) return;
      if (isEn) {
        if (item.html !== undefined) el.innerHTML = item.html;
        else el.textContent = item.text;
      } else {
        if (item.html !== undefined) el.innerHTML = koHtml;
        else el.textContent = koText;
      }
    });

    // 우측 도트 라벨 동기화
    const sections = Array.from(document.querySelectorAll('.story-section'));
    const dots = Array.from(document.querySelectorAll('#section-dots .dot-btn'));
    sections.forEach((sec, idx) => {
      const label = isEn ? (EN_SECTION_NAMES[sec.id] || koSectionNames[sec.id]) : koSectionNames[sec.id];
      sec.dataset.sectionName = label;
      if (dots[idx]) {
        dots[idx].title = label;
        dots[idx].setAttribute('aria-label', label);
      }
    });

    // 토글 버튼 상태 업데이트
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === window.GREENLIGHT_LANG;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    try {
      localStorage.setItem('launchbox_lang', window.GREENLIGHT_LANG);
    } catch (_) {}

    if (updateUrl && window.history?.replaceState) {
      const url = new URL(window.location.href);
      if (isEn) url.searchParams.set('lang', 'en');
      else url.searchParams.delete('lang');
      window.history.replaceState({}, '', url.toString());
    }

    // 열려 있는 사이드바가 있으면 즉시 새 언어로 재렌더링
    if (typeof window.__launchboxReopenSidebar === 'function') {
      window.__launchboxReopenSidebar();
    }
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLang(btn.dataset.lang, true);
    });
  });

  // 초기 언어 결정: URL ?lang=en > localStorage > ko
  const params = new URLSearchParams(window.location.search);
  let initialLang = params.get('lang');
  if (initialLang !== 'en' && initialLang !== 'ko') {
    try {
      initialLang = localStorage.getItem('launchbox_lang') || 'ko';
    } catch (_) {
      initialLang = 'ko';
    }
  }
  if (initialLang === 'en') {
    applyLang('en', false);
  }
})();
