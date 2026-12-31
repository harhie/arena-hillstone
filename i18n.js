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
      "kicker": "03 · HOW IT WORKS",
      "title": "From an idea to measured results",
      "summary": "One free snapshot per new account. You approve the full diagnosis and each reassessment separately.",
      "steps": [
        {
          "num": "01",
          "badge": "STEP 1 · Free · 0P",
          "title": "See your market in about a minute",
          "desc": "Answer four questions about your industry, location, customers and offer. In about 15 seconds, see reference prices, key risks and 2–3 competitors with sources where available."
        },
        {
          "num": "02",
          "badge": "STEP 2–3 · 20P",
          "title": "Test your prices and costs",
          "desc": "Only approval unlocks the diagnosis for 20P. AI Smart Pre-fill suggests values for 22 core questions. The number varies by industry and your answers."
        },
        {
          "num": "03",
          "badge": "STEP 4 · 38–44 pages",
          "title": "Choose your first field test",
          "desc": "Download HTML or PDF for a three-color verdict, three scenarios, competitor complaints (VOC), an opening offer and responses to objections."
        },
        {
          "num": "04",
          "badge": "FOLLOW-UP · 5P",
          "title": "Compare actual results to the plan",
          "desc": "Submit measured outcomes to see if they warrant VERIFIED GREEN or which conditions still need work."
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
      "kicker": "05 · PYRAMID REPORT",
      "title": "7 parts + appendix · 38–44 pages",
      "summary": "Read the verdict and evidence first, then test the assumptions. Length and details vary by industry and available evidence.",
      "chapters": [
        {
          "num": "01",
          "title": "Executive verdict",
          "desc": "Three colors and three paths to better results"
        },
        {
          "num": "02",
          "title": "Current position",
          "desc": "Optimism warning and three stress scenarios"
        },
        {
          "num": "03",
          "title": "Strategy",
          "desc": "Opening offer, objection scripts and sourced competitor complaints (VOC)"
        },
        {
          "num": "04",
          "title": "Action plan",
          "desc": "A field test and metrics to measure"
        },
        {
          "num": "05",
          "title": "Closing assessment",
          "desc": "Economics and feasibility"
        },
        {
          "num": "06",
          "title": "Required checks",
          "desc": "Industry requirements and supporting evidence"
        },
        {
          "num": "07",
          "title": "Next steps",
          "desc": "Actions and criteria for reassessment"
        },
        {
          "num": "+",
          "title": "Appendix",
          "desc": "Citations and sources reviewed"
        }
      ]
    },
    "usecases": {
      "kicker": "06 · USE CASES",
      "title": "Three ways to assess viability",
      "summary": "The numbers that matter depend on how you operate and what you aim to achieve.",
      "useCases": [
        {
          "badge": "01 · Physical stores",
          "title": "Can you handle the rush?",
          "desc": "Check hourly capacity, waste and fixed costs to see how many sales you need to break even.",
          "chips": [
            "Peak orders",
            "Waste",
            "Rent"
          ]
        },
        {
          "badge": "02 · Web & SaaS",
          "title": "Does growth improve your margin?",
          "desc": "Compare churn and per-account API costs to see how quickly acquisition costs can be recovered.",
          "chips": [
            "Churn",
            "API costs",
            "Acquisition costs"
          ]
        },
        {
          "badge": "03 · Nonprofits & public organizations",
          "title": "Can the program continue?",
          "desc": "Track four outcomes instead of revenue: signed partnerships, funding including grants, recurring donors and beneficiary participation or completion.",
          "chips": [
            "Partnerships",
            "Grants & donors",
            "Participation"
          ]
        }
      ]
    },
    "5": {
      kicker: "TRANSPARENT PRICING",
      title: "Free snapshot · 20P diagnosis · 5P reassessment",
      summary: "Your first market snapshot is free. There is no subscription or automatic renewal.",
      pricingPlans: [
        {
          badge: "1-Time Welcome",
          name: "First Diagnosis Welcome",
          points: "20P · 1 Consulting",
          origPrice: "KRW 59,000",
          price: "KRW 19,900",
          off: "66% OFF",
          meta: "KRW 19,900 / case · 1 per account · 1 year",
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
          meta: "KRW 39,000 / case · Launch discount · 1 year",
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
          meta: "Approx. KRW 29,667 / case · Valid for 1 year",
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
          meta: "KRW 24,900 / case · Valid for 1 year",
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
          "RED / YELLOW / GREEN verdict, three turnaround options and an HTML/PDF report"
        ],
        policyTitle: "Follow-up & point policy",
        policy: [
          "Second assessment using measured results: 5P per reassessment of an existing report",
          "Packages are valid for one year from purchase. Unused purchases are fully refundable. Recovery from system errors is free.",
          "Once delivery starts or is complete, refunds may be restricted subject to notice, consent and applicable law. Statutory rights for undelivered or defective content remain."
        ],
        voucherLabel: "Refund & point policy →",
        voucherHref: "https://app.hillstone.cc/legal/refund"
      }
    },
    "6": {
      "kicker": "SECURITY & CONFIDENTIALITY",
      "title": "Four ways to protect your information",
      "summary": "Manage what you enter, who sees your report, how you share it and when to request deletion.",
      "securityCards": [
        {
          "kicker": "01 · INPUT",
          "title": "Enter only what is needed",
          "desc": "Use customer groups, volumes and prices instead of personal details. AI analysis and market research use information about your business and your answers."
        },
        {
          "kicker": "02 · ACCOUNT",
          "title": "Manage your account and files",
          "desc": "Sign in to resume saved answers in ongoing sessions. Sign out and check for downloaded files before leaving a shared computer."
        },
        {
          "kicker": "03 · CONTROL",
          "title": "Read-only access",
          "desc": "Send the PIN separately from the report link. Revoke the link once you finish sharing."
        },
        {
          "kicker": "04 · DATA",
          "title": "Deletion and retention",
          "desc": "Removing a session from the list does not permanently erase server records immediately. Use Contact for deletion requests."
        }
      ],
      "securityFaqs": [
        {
          "q": "Q. What information is used for analysis?",
          "a": "AI processes your business information, answers and public research. Avoid entering personal data or trade secrets. Check the privacy policy for details."
        },
        {
          "q": "Q. How can I leave feedback?",
          "a": "Rate the report with stars and optional tags. You do not need to submit your business idea again."
        },
        {
          "q": "Q. What happens when I revoke a link?",
          "a": "The report can no longer be opened with that link. Revocation does not remove copies that recipients have already saved separately."
        },
        {
          "q": "Q. Who owns my inputs and how may I use the output?",
          "a": "You retain rights to your input. See the terms for permitted uses in providing the service and restrictions such as resale of reports."
        }
      ]
    }
  };

  window.GREENLIGHT_EN_DETAILS = EN_DETAILS;

  // 셀렉터별 영문 텍스트 매핑
  const EN_UI = [
    { sel: '#mobileDrawer a[href="#report-pyramid"]', text: 'Preview a sample report' },
    { sel: '#mobileDrawer a[href="#use-cases"]', text: 'Industry examples' },
    { sel: '#hero .trial-hint', text: 'First snapshot free · 0P · 4 questions · 15-second scan' },
    { sel: '#hero .cover-meta span:first-child', text: '38–44 page strategy report' },
    { sel: '#process li:nth-child(1) strong', text: 'STEP 1 · 0P' },
    { sel: '#process li:nth-child(1) span', text: 'Answer four questions in about a minute. Review prices and 2–3 competitors in about 15 seconds where available.' },
    { sel: '#process li:nth-child(2) span', text: 'Review 22 core questions with AI suggestions. The number varies by industry and your answers.' },
    { sel: '#process li:nth-child(3) span', text: 'Get a three-color verdict, three scenarios, VOC and a playbook in 38–44 pages of HTML and PDF.' },
    { sel: '#process li:nth-child(4) span', text: 'Enter field results to see whether your business qualifies for VERIFIED GREEN.' },
    { sel: '#tab-02 span', text: 'Verdict' },
    { sel: '#panel-02 span:first-of-type', text: 'Monthly profit, break-even sales and payback period' },
    { sel: '#panel-02 .sample-open', text: 'Enlarge ↗' },
    { sel: '#tab-04 span', text: 'Stress test' },
    { sel: '#panel-04 span:first-of-type', text: 'Optimism check under three scenarios' },
    { sel: '#panel-04 .sample-open', text: 'Enlarge ↗' },
    { sel: '#tab-12 span', text: 'Playbook' },
    { sel: '#panel-12 span:first-of-type', text: 'First offer and responses to objections' },
    { sel: '#panel-12 .sample-open', text: 'Enlarge ↗' },
    { sel: '#tab-17 span', text: 'Competitor VOC' },
    { sel: '#panel-17 span:first-of-type', text: 'Competitor pricing and industry reviews' },
    { sel: '#panel-17 .sample-open', text: 'Enlarge ↗' },
    { sel: '.sample-note', text: 'Report based on research into the office district around Gangnam Station in Seoul. Sample pages are in Korean.' },
    { sel: '#pricing .trial-badge', text: 'Step 0: One free market snapshot per new account (₩0)' },
    { sel: '.site-footer a[href="https://app.hillstone.cc/legal/refund"]', text: 'Refund & point policy' },
    { sel: '.nav-links a[href="#method"]', text: 'Methodology' },
    { sel: '.nav-links a[href="#process"]', text: 'How It Works' },
    { sel: '.nav-links a[href="#report"]', text: 'Analysis & Report' },
    { sel: '.nav-links a[href="#pricing"]', text: 'Pricing' },
    { sel: '.nav-links a[href="#security"]', text: 'Security' },
    { sel: '[data-i18n="nav_free_trial"]', text: 'Free trial' },
    { sel: '[data-i18n="nav_login"]', text: 'Log in' },
    { sel: '[data-i18n="nav_logout"]', text: 'Log out' },
    { sel: '[data-i18n="nav_dashboard"]', text: 'Dashboard →' },

    { sel: '#mobileDrawer a[href="#method"]', text: 'Methodology (12 Frameworks · 1,000+ Data)' },
    { sel: '#mobileDrawer a[href="#process"]', text: 'How it works (4 steps · free first snapshot)' },
    { sel: '#mobileDrawer a[href="#report"]', text: 'Analysis & report (38–44 pages)' },
    { sel: '#mobileDrawer a[href="#pricing"]', text: 'Pricing (0P · 20P · 5P)' },
    { sel: '#mobileDrawer a[href="#security"]', text: 'Security & Confidentiality' },
    { sel: '#mobileDrawer a[href="faq.html"]', text: 'FAQ' },
    { sel: '#mobileDrawer a[href="contact.html"]', text: 'Contact Us' },

    // Hero
    { sel: '#hero .cover-subtitle', text: 'AI Strategy Consulting for Business Validation' },
    { sel: '#hero .cover-desc', text: 'Explore prices and competitors for free. A full diagnosis stress-tests optimistic assumptions and turns real competitor complaints (VOC) into a ready-to-use playbook.' },
    { sel: '#hero .btn-pill-primary', text: 'Get your first market snapshot free →' },
    { sel: '#hero .detail-trigger', text: 'Why GreenLight? +' },
    { sel: '#hero .cover-meta span:nth-child(2)', text: '16-Industry Tailored Validation' },
    { sel: '#hero .cover-meta span:nth-child(3)', text: 'Read-only sharing with PIN' },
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
    { sel: '#process .hero-metric', text: '4 steps' },
    { sel: '#process .slide-h2', text: 'From first question to reassessment' },
    { sel: '#process .detail-trigger', text: 'See all 4 steps +' },

    // 04 10 Core Axes
    { sel: '#report .hero-metric', text: '10 Axes' },
    { sel: '#report .slide-h2', text: 'Every Angle of Your Business, Covered' },
    { sel: '#report .slide-sub', text: 'Systematic diagnostics across 10 core axes — customer demand, value proposition, competition, unit economics, operations, regulation, and key risks.' },
    { sel: '#report .detail-trigger', text: 'View All 10 Axes +' },

    // 05 Pyramid Report
    { sel: '#report-pyramid .hero-metric', text: '38–44 pages' },
    { sel: '#report-pyramid .slide-h2', text: 'See what you get' },
    { sel: '#report-pyramid .slide-sub', html: 'Explore seven parts and an appendix.<br>From the verdict (<span class="sig-word-red">Research RED</span> · <span class="sig-word-yellow">Alternatives YELLOW</span> · <span class="sig-word-green">Action GREEN</span>) to your first customer message.' },
    { sel: '#report-pyramid .detail-trigger', text: 'View the contents +' },

    // 06 Use Cases
    { sel: '#use-cases .hero-metric', text: '3 tracks' },
    { sel: '#use-cases .slide-h2', text: 'Questions tailored to your industry' },
    { sel: '#use-cases .slide-sub', text: 'Check peak demand and waste for physical stores, churn and API costs for SaaS, or four indicators covering grants, donors and program delivery for nonprofits and public organizations.' },
    { sel: '#use-cases .detail-trigger', text: 'Compare all 3 tracks +' },

    // 07 Welcome Offer
    { sel: '#pricing .hero-metric', text: '₩19,900' },
    { sel: '#pricing .slide-h2', text: '20P for a full diagnosis · No subscription' },
    { sel: '#pricing .slide-sub', text: 'Get a three-color verdict and three turnaround options for 20P. Compare your field results with the original report for 5P per reassessment.' },
    { sel: '#pricing .btn-pill-primary', text: 'Start for free →' },
    { sel: '#pricing .detail-trigger', text: 'View Full Pricing +' },

    // 08 Security
    { sel: '#security .hero-metric', text: '100%' },
    { sel: '#security .slide-h2', html: 'Report sharing is<br />your decision' },
    { sel: '#security .slide-sub', text: 'Create a read-only link when you want another opinion. Require a PIN and revoke access when the review is over.' },
    { sel: '#security .btn-pill-primary', text: 'Try it free →' },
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
    'process': '4-Step Process',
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
    desc: 'Start with one free market snapshot. Get three stress scenarios, competitor complaints, a playbook and reassessment using measured results.'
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

    document.querySelectorAll('.sample-panel img').forEach(img => {
      img.alt = img.nextElementSibling.textContent;
    });
    document.querySelector('.report-samples [role="tablist"]').ariaLabel = isEn ? 'Sample pages' : '보고서 미리보기';
    const menu = document.querySelector('#mobileMenuBtn');
    const open = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-label', isEn ? (open ? 'Close menu' : 'Open menu') : (open ? '메뉴 닫기' : '메뉴 열기'));
    document.querySelector('.site-nav').setAttribute('aria-label', isEn ? 'Main menu' : '메인 메뉴');
    document.querySelector('#mobileDrawer').setAttribute('aria-label', isEn ? 'Mobile menu' : '모바일 메뉴');
    document.querySelectorAll('a[href^="faq.html"]').forEach(link => link.href = isEn ? 'faq.html?lang=en' : 'faq.html');

    // 우측 도트 라벨 동기화
    const sections = Array.from(document.querySelectorAll('.story-section'));
    const dots = Array.from(document.querySelectorAll('#section-dots .s-dot'));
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
