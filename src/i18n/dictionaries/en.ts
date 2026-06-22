import type { Dictionary } from "./pt";

const en: Dictionary = {
  metadata: {
    home: {
      title: "Hertwave: Where heart meets hertz",
      description:
        "Premium web agency. Bespoke design, modern technology, ongoing support.",
    },
    about: {
      title: "About",
      description:
        "Meet Hertwave, a premium web agency. Our story, method and vision.",
    },
    services: {
      title: "Services",
      description:
        "Custom websites, landing pages and tailor-made digital experiences.",
    },
    portfolio: {
      title: "Portfolio",
      description:
        "Recent projects by Hertwave, premium websites and digital experiences.",
    },
    contact: {
      title: "Contact",
      description:
        "Talk to Hertwave. Quick form, WhatsApp or email, we reply within 24 hours.",
    },
  },

  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    portfolio: "Portfolio",
    contact: "Contact",
    startProject: "Start a Project",
    talkToUs: "Talk to us",
    openMenu: "Open menu",
  },

  hero: {
    badge: "Premium Design Agency",
    headline: "We turn vision into",
    headlineHighlight: "digital experience",
    rotatingTexts: [
      "with real impact",
      "that makes waves",
      "tuned just right",
      "that sells more",
      "with results",
    ],
    body: "We pour heart into every pixel and precision into every line of code, building digital experiences that don't just work: they ripple outward and convert.",
    ctaPrimary: "View Portfolio",
    ctaSecondary: "Get in Touch",
    socialProof: "A design and engineering studio, from concept to deploy",
  },

  interlude: {
    lead: "We don't ship templates.",
    tail: "Every project, designed from scratch.",
  },

  services: {
    badge: "Our Services",
    heading: "Everything you need to amplify your digital presence.",
    subheading:
      "From concept to code, every delivery is fine-tuned for real results.",
    items: [
      {
        title: "Premium Web Design",
        description:
          "Sophisticated interfaces that balance aesthetics and functionality. Complete design systems with obsessive attention to detail.",
        deliverables: [
          "Complete design system",
          "Data-driven UI/UX",
          "Truly responsive",
          "Navigable prototype before any code",
        ],
      },
      {
        title: "Web Development",
        description:
          "Fast sites, found on Google and ready to sell. Cutting-edge tech without you needing to understand code.",
        deliverables: [
          "Loads in the blink of an eye",
          "Found on Google",
          "Integrates payments, scheduling & WhatsApp",
          "Stable, secure and easy to maintain",
        ],
      },
      {
        title: "Branding & Identity",
        description:
          "Strategic visual identity that positions your brand above the competition. From logo to complete style guide.",
        deliverables: [
          "Logo & symbol",
          "Palette & typography",
          "Brand guidelines",
          "Tone of voice",
        ],
      },
      {
        title: "Digital Strategy",
        description:
          "Technical SEO, advanced analytics and conversion optimization. Data that drives every design decision.",
        deliverables: [
          "Full SEO audit",
          "Analytics & dashboards",
          "CRO (conversion optimization)",
          "Monthly reports",
        ],
      },
    ],
    learnMore: "Learn more",
    viewAll: "View all services",
  },

  pricing: {
    badge: "Pricing",
    heading: "Transparency in every cent.",
    subheading:
      "Plans designed for different stages of your business. No surprises, no fine print.",
    plans: [
      {
        name: "Pulse",
        price: "$120",
        period: "/project",
        description: "The first heartbeat of your digital presence.",
        features: [
          "Professional landing page",
          "Responsive design",
          "Basic SEO setup",
          "2-week delivery",
          "1 round of revisions",
        ],
        cta: "Get Started",
      },
      {
        name: "Frequency",
        price: "$300",
        period: "/project",
        description: "For brands that want to stay on frequency.",
        features: [
          "Full website (up to 8 pages)",
          "Custom design system",
          "Animations & micro-interactions",
          "Advanced SEO + Analytics",
          "4-week delivery",
          "3 rounds of revisions",
          "30-day support",
        ],
        cta: "Choose Frequency",
      },
      {
        name: "Amplitude",
        price: "Custom quote",
        period: "",
        description: "Full amplitude for projects that demand scale.",
        features: [
          "Fully custom scope",
          "Web app or platform",
          "Integrations & APIs",
          "Scalable design system",
          "Dedicated team",
          "Ongoing support",
        ],
        cta: "Book a Call",
      },
    ],
  },


  faq: {
    badge: "FAQ",
    heading: "Frequently asked questions",
    subheading: "Everything you need to know before getting started.",
    items: [
      {
        question: "How long does it take to build a website?",
        answer:
          "A standard business website is usually ready in 2 to 4 weeks, but larger projects like e-commerce can take 6 to 10 weeks. We align everything in our first conversation so you know exactly what to expect.",
      },
      {
        question: "Do you offer maintenance after launch?",
        answer:
          "Yes, every project includes a support period for adjustments and fixes. If you need ongoing maintenance, we also offer monthly plans.",
      },
      {
        question: "How does the creative process work?",
        answer:
          "First we talk to understand your business, then we move to design where you see and approve everything before a single line of code is written. Only then do we develop and publish, you validate every step.",
      },
      {
        question: "Can I request changes during the project?",
        answer:
          "Of course, that's part of the process. Every stage includes revisions so you can request adjustments before we move forward. Nothing advances without your OK.",
      },
      {
        question: "Will the site work well on mobile?",
        answer:
          "Absolutely. We start designing for mobile first and then adapt for larger screens. Before delivery, we test across multiple devices to make sure everything works perfectly.",
      },
      {
        question: "Do you handle the domain and hosting?",
        answer:
          "We help you set everything up, but you own the domain, hosting and all the code. We work with fast, reliable platforms like Vercel and AWS.",
      },
      {
        question: "What's included in the price?",
        answer:
          "Custom design, responsive development, technical SEO and post-launch support. Everything is detailed in the plans above, no hidden costs.",
      },
      {
        question: "Do you work with international clients?",
        answer:
          "We do. Everything works remotely, so it doesn't matter if you're in São Paulo or London. We've worked with clients across multiple countries without any issues.",
      },
      {
        question: "How do I start a project?",
        answer:
          "Book a free call below and we'll chat, no strings attached. After our conversation, we send a proposal with everything laid out so you can decide at your own pace.",
      },
      {
        question: "What if I don't like the result?",
        answer:
          "That's unlikely because you approve everything along the way. But if something doesn't feel right at the end, we revise until you're satisfied. Our work is only done when you're proud of your site.",
      },
    ],
  },

  cta: {
    lead: "Let's tune into the same frequency and take your project to the next level.",
    words: ["Ready", "for", "your", "next", "digital", "wave?"],
    button: "Book a Free Call",
    whatsapp: "Chat on WhatsApp",
  },

  about: {
    hero: {
      badge: "About us",
      heading:
        "We build digital experiences with heart, not just websites that exist",
      body: "Hertwave was born from the belief that every business deserves a digital presence that matches its ambition. We put heart into the design and precision into every hertz of performance, delivering results you feel in your revenue.",
      cta: "Talk to us",
    },
    stats: {
      heading: "Results that speak for themselves.",
      subheading:
        "Every project gets the same heartbeat of intensity as our own business, because we know your website is the first impression your client gets of you.",
      items: [
        { value: "50+", label: "Projects Delivered" },
        { value: "98%", label: "Client Satisfaction" },
        { value: "3x", label: "More Conversions" },
        { value: "<7d", label: "Average Delivery Time" },
      ],
    },
    process: {
      heading: "Our wavelength",
      subheading:
        "Our process is transparent from start to finish, you follow every step and approve everything before we move on.",
      steps: [
        {
          title: "Briefing",
          subtitle: "Step 01: Tuning In",
          description:
            "Everything starts with a conversation to understand your business, audience and goals. We dive deep into what makes your brand unique to translate that into every detail of the site.",
          items: [
            "Alignment meeting with market and competitor analysis",
            "Defining personas and user journey",
            "Mapping features and project scope",
            "Clear proposal with timeline, investment and deliverables",
          ],
          imageAlt: "Project planning and organization interface",
        },
        {
          title: "Design",
          subtitle: "Step 02: Shaping the Wave",
          description:
            "With the briefing approved, we move to design, creating navigable prototypes you can see and interact with before a single line of code is written.",
          items: [
            "Low-fidelity wireframes to validate structure",
            "Full high-fidelity design with your visual identity",
            "Interactive prototype to test navigation flows",
            "Up to 2 rounds of revisions included in the package",
          ],
          imageAlt: "Web design references and mockups",
        },
        {
          title: "Development",
          subtitle: "Step 03: Building Momentum",
          description:
            "Approved design becomes clean, high-performance code. We build using the same technologies that companies like Vercel and Stripe use on their own sites.",
          items: [
            "Next.js with TypeScript, enterprise-grade performance and SEO",
            "Responsive from the first pixel, perfect on any screen",
            "Smooth animations that bring design to life without hurting load times",
            "Lighthouse performance tests with a 90+ target across the board",
          ],
          imageAlt: "Code editor with TypeScript and development tools",
        },
        {
          title: "Launch",
          subtitle: "Step 04: Making Waves",
          description:
            "Time to go live. We handle everything from domain setup to final optimization, and we don't disappear after launch.",
          items: [
            "Deploy on Vercel infrastructure with global CDN and automatic HTTPS",
            "Domain setup, analytics and SEO meta tags",
            "Final testing across all devices and browsers",
            "30 days of free post-launch support for adjustments",
          ],
          imageAlt: "Deploy platform with production-ready templates",
        },
      ],
    },
    differentials: {
      heading: "Why Hertwave?",
      subheading:
        "We're not the cheapest agency and we don't want to be. We're the one that puts heart into your brand and delivers results that make waves.",
      items: [
        {
          title: "Cutting-edge technology",
          description:
            "We use Next.js, TypeScript and Tailwind, the same stack that Vercel, Stripe and Linear use on their own sites. Your business deserves enterprise-grade tech without the enterprise price.",
        },
        {
          title: "Bespoke design",
          description:
            "No purchased templates adapted to fit. Every pixel is crafted for your business, we create visual identity that builds trust before a single word is read.",
        },
        {
          title: "Obsessive performance",
          description:
            "A slow site loses clients. We deliver Lighthouse 90+ across all categories because every second matters to Google and your bottom line.",
        },
        {
          title: "Real support",
          description:
            "We don't vanish after launch. You get 30 days of free support and a partner who knows your project inside and out for when you need to evolve.",
        },
      ],
    },
  },

  portfolio: {
    heading: "Our",
    headingHighlight: "portfolio",
    subheading: "Move your mouse to explore the project ring",
  },

  contact: {
    heading: "Talk to",
    headingHighlight: "Hertwave",
    subheading:
      "Ready to transform your digital presence? Pick whichever channel works best, form, WhatsApp or email. We reply fast.",
    form: {
      sideHeading: "Let's bring your idea",
      sideHighlight: "to life",
      sideBody:
        "Pick whichever channel works best for you. We're always on the same wavelength, fast replies, no red tape.",
      whatsappTitle: "WhatsApp",
      whatsappDescription: "Fastest reply, talk to us directly",
      whatsappCta: "Start a conversation",
      phoneTitle: "Phone",
      phoneDescription: "Prefer to call? You reach me directly",
      phoneCta: "Call now",
      email: "contact@hertwave.com",
      emailTitle: "Direct email",
      emailDescription: "For those who prefer writing it all out",
      locationTitle: "Location",
      locationDescription: "São Paulo, Brazil, we serve clients worldwide",
      badge: "We reply within 24 business hours",
      cardTitle: "Send a message",
      cardSubtitle: "Three fields, no fuss.",
      nameLabel: "Your name",
      namePlaceholder: "What should we call you?",
      emailLabel: "Your email",
      emailPlaceholder: "so we can get back to you",
      messageLabel: "Tell us about your project",
      messagePlaceholder:
        "What do you need? A new website, a redesign, a landing page... share whatever's on your mind.",
      submitButton: "Send message",
      submitting: "Sending...",
      successTitle: "Message sent!",
      successBody:
        "Thanks for reaching out. We'll get back to you within 24 business hours, keep an eye on your inbox.",
      privacy: "No spam, no newsletter. Just about your project.",
    },
  },

  footer: {
    tagline: "Built with heart, delivered in waves.",
    navHeading: "Navigation",
    servicesHeading: "Services",
    contactHeading: "Contact",
    serviceLinks: ["Web Design", "Development", "Branding", "Digital Strategy"],
    location: "São Paulo, Brazil",
    copyright: "Hertwave. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },


  portfolioPreview: {
    headingPrefix: "Projects that",
    headingHighlight: "speak for themselves",
    cta: "Click to explore",
    ctaTouch: "Tap to explore",
  },

  portfolioRing: {
    idle: "Hover over the projects",
    visitCta: "Click to visit",
    itemDescriptions: [
      "Deployment and hosting platform for modern web applications",
      "Serverless pay-per-request Redis and Kafka for the edge",
      "API key management with real-time rate limiting",
      "Open-source Firebase alternative with a Postgres database",
      "Serverless database with Git-style branching",
      "Serverless Postgres with branching and auto-scaling",
      "Distributed SQLite database on the edge, ultra fast",
      "Reactive backend with database and serverless functions",
      "Collaborative interface design and prototyping tool",
      "Interactive website design and publishing tool",
      "Utility-first CSS framework for custom interfaces",
      "Project management tool built for engineering teams",
      "All-in-one workspace for documentation and knowledge",
      "Open-source scheduling platform for meetings",
      "Reimagined browser focused on productivity and design",
      "Email API for developers focused on deliverability",
      "Authentication and user management ready to use",
      "Beautiful documentation that updates automatically",
      "Smart link platform with advanced analytics",
      "Real-time collaboration infrastructure for apps",
    ],
  },

  supportChat: {
    status: "online now",
    clientMsg1: "Hey, can I change the button color?",
    agentMsg: "Sure! Already updated, have a look 🚀",
    clientMsg2: "Looks great, thanks!",
    repliedIn: "replied in 12 minutes",
  },

  lighthouse: {
    performance: "Performance",
    seo: "SEO",
    accessibility: "Accessibility",
  },


  servicesPage: {
    hero: {
      badge: "Services",
      heading: "Digital solutions tuned to your business frequency.",
      subheading:
        "Every service is calibrated to deliver real results, from the first pixel to the final deploy.",
    },
    featuresHeader: {
      badge: "What we deliver",
      heading: "Every detail at the right frequency",
      subheading:
        "We don't sell generic packages. Each service is custom-built with the exact pieces your project actually needs.",
    },
    visuals: {
      conversions: "Conversions",
      conversion: "conversion",
      traffic: "Traffic",
      consistentGrowth: "Consistent growth",
      brand: "Brand",
      brandIdentity: "Brand Identity",
      performance: "performance",
    },
    quickNav: ["Web Design", "Development", "Branding", "Digital Strategy"],
    details: [
      {
        id: "web-design",
        title: "Premium Web Design",
        description:
          "Sophisticated interfaces where aesthetics meet performance. It's not just beautiful, it's strategic. Every layout is crafted to guide attention, reduce friction and amplify conversions.",
        features: [
          {
            title: "Complete Design System",
            description:
              "Components, tokens and guidelines documented to keep consistency at any scale.",
          },
          {
            title: "Data-Driven UI/UX",
            description:
              "Design decisions backed by heatmaps, A/B tests and real user behavior.",
          },
          {
            title: "Truly Responsive",
            description:
              "Not just shrinking, each breakpoint is redesigned for the ideal experience on every screen.",
          },
          {
            title: "Micro-interactions",
            description:
              "Subtle animations that give feedback, guide action and make the interface feel alive.",
          },
          {
            title: "Accessibility (WCAG)",
            description:
              "Contrast, keyboard nav, screen readers, design that reaches everyone.",
          },
          {
            title: "Interactive Prototyping",
            description:
              "Navigable prototypes before a single line of code. You approve by seeing, not imagining.",
          },
        ],
        cta: "I want premium design",
      },
      {
        id: "desenvolvimento",
        title: "Web Development",
        description:
          "Next.js, React and TypeScript with obsessive performance. Sites that load fast, rank high and scale without pain. Clean code any developer can understand and maintain.",
        features: [
          {
            title: "Next.js 15 + React",
            description:
              "Server Components, streaming, edge runtime, the most cutting-edge stack on the market.",
          },
          {
            title: "90+ Performance",
            description:
              "Green Lighthouse across all metrics. Core Web Vitals optimized for SEO and UX.",
          },
          {
            title: "Strict TypeScript",
            description:
              "Zero any, rigorous types, perfect autocomplete. Bugs caught at compile time, not production.",
          },
          {
            title: "Technical SEO",
            description:
              "SSR, dynamic metadata, sitemaps, structured data, everything Google needs to rank you.",
          },
          {
            title: "Integrations & APIs",
            description:
              "Headless CMS, payments, analytics, automations, we connect with any platform.",
          },
          {
            title: "Deploy & CI/CD",
            description:
              "Automatic deploy on Vercel, branch previews, instant rollback. Zero downtime.",
          },
        ],
        cta: "I want to build my site",
      },
      {
        id: "branding",
        title: "Branding & Identity",
        description:
          "Visual identity that positions your brand above the noise. From naming to the complete style guide, everything aligned to transmit exactly what your brand needs to communicate.",
        features: [
          {
            title: "Logo & Symbol",
            description:
              "Unique, versatile and memorable brand mark. Tested across every application context.",
          },
          {
            title: "Palette & Typography",
            description:
              "Colors and fonts chosen with intent, every decision has a strategic reason.",
          },
          {
            title: "Brand Guidelines",
            description:
              "Complete brand usage manual. Consistency guaranteed across any channel or material.",
          },
          {
            title: "Tone of Voice",
            description:
              "How your brand speaks, writes and positions itself. Documented, replicable personality.",
          },
          {
            title: "Digital Assets",
            description:
              "Icons, patterns, social media templates, all ready to use day-to-day.",
          },
          {
            title: "Applications",
            description:
              "Business cards, stationery, email signatures, your brand alive at every touchpoint.",
          },
        ],
        cta: "I want to build my brand",
      },
      {
        id: "estrategia",
        title: "Digital Strategy",
        description:
          "Technical SEO, advanced analytics and conversion optimization. We don't guess, every decision is grounded in real data that shows what's working and what needs to change.",
        features: [
          {
            title: "Full SEO Audit",
            description:
              "Technical + content + backlink analysis. Prioritized roadmap to climb the rankings.",
          },
          {
            title: "Analytics & Dashboards",
            description:
              "Mixpanel, GA4, custom dashboards, data you actually understand and use.",
          },
          {
            title: "CRO: Conversion Optimization",
            description:
              "A/B tests, funnel analysis, heatmaps, more results from the same traffic.",
          },
          {
            title: "Technical Consulting",
            description:
              "Stack review, architecture, performance, technical guidance for the right decisions.",
          },
          {
            title: "Monthly Reports",
            description:
              "Clear reports with metrics that matter, actionable insights and next steps.",
          },
          {
            title: "Growth Playbook",
            description:
              "Documented digital growth plan: channels, tactics, goals and timeline.",
          },
        ],
        cta: "I want a digital strategy",
      },
    ],
    process: {
      badge: "How We Work",
      heading: "From brief to deploy, we stay on your wavelength.",
      subheading:
        "Lean process, direct communication and on-time deliveries. No bureaucracy, no surprises.",
      steps: [
        {
          number: "01",
          title: "Tuning In",
          subtitle: "Step 01",
          description:
            "We dive into your business before opening Figma. We understand your audience, competition, goals and tone of voice. We leave aligned on scope, timeline and investment, no rework later.",
          duration: "1-2 weeks",
          items: [
            "Strategic briefing",
            "Competitive analysis",
            "Audience mapping",
            "Detailed proposal",
          ],
        },
        {
          number: "02",
          title: "Shaping the Wave",
          subtitle: "Step 02",
          description:
            "Design and prototyping with real-time approvals. You see every evolution before it becomes code. Wireframes, design system and interactive prototype, all open for feedback.",
          duration: "2-3 weeks",
          items: [
            "Wireframes",
            "Interactive prototype",
            "Design System",
            "Style guide",
          ],
        },
        {
          number: "03",
          title: "Building Momentum",
          subtitle: "Step 03",
          description:
            "Development with short sprints and preview deploys. Follow the progress live. Clean code, obsessive performance, native technical SEO, no shortcuts.",
          duration: "3-5 weeks",
          items: [
            "Next.js front-end",
            "Integrated CMS",
            "Performance optimization",
            "Technical SEO",
          ],
        },
        {
          number: "04",
          title: "Making Waves",
          subtitle: "Step 04",
          description:
            "Launch with rigorous testing, assisted DNS migration and analytics setup. After: ongoing support, monthly reports and data-driven optimizations.",
          duration: "1 week + ongoing",
          items: [
            "Cross-browser QA",
            "Assisted go-live",
            "Analytics setup",
            "Ongoing support",
          ],
        },
      ],
    },
  },

  langSwitcher: {
    label: "Language",
    pt: "PT",
    en: "EN",
  },

  cookieConsent: {
    message:
      "We use cookies to improve your experience and analyze site traffic. By accepting, you agree to our",
    privacyLink: "privacy policy",
    accept: "Accept",
    decline: "Decline",
  },
};

export default en;
