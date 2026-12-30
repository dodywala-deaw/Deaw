export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  index: string;
  category: string;
  title: string;
  description: string;
  deliverable: string;
  packageMatch: string;
  featured?: boolean;
}

export interface ProjectHighlight {
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  eyebrow: string;
  status?: 'Ongoing' | 'Live' | 'Concept';
  featured?: boolean;
  headline: string;
  title: string;
  notice?: string;
  noticeDetail?: string;
  meta: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights?: ProjectHighlight[];
  challenge: string;
  approach: string;
  capabilities: string[];
  packageMatch: string;
  liveUrl?: string;
  previewImage?: string;
}

export interface PricingTier {
  id: string;
  tier: string;
  name: string;
  priceLabel: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export const HERO_IMAGE = '/src/assets/images/hero_deaw_workspace_nofaces_1798166471574.jpg';

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_STATS: StatItem[] = [
  { value: '10+', label: 'Years industry experience' },
  { value: 'AI', label: 'Web development focus' },
  { value: 'SMB', label: 'Practical business solutions' },
];

export const EXPERTISE_LIST: string[] = [
  'Automation',
  'Sales',
  'Marketing',
  'AI Integration',
  'Web Development',
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    category: 'Web',
    title: 'Website Development',
    description:
      'Responsive, modern business websites and campaign landing pages structured for clarity, speed, and direct customer inquiries.',
    deliverable: 'Landing pages & multi-page sites',
    packageMatch: 'Business Website',
    featured: true,
  },
  {
    index: '02',
    category: 'AI',
    title: 'AI Integration',
    description:
      'Practical AI chatbots, website assistants, and guided inquiry experiences tailored to your products, services, and common customer questions.',
    deliverable: 'Website assistants & Q&A flows',
    packageMatch: 'AI-Enhanced Website',
  },
  {
    index: '03',
    category: 'Automation',
    title: 'Workflow Solutions',
    description:
      'Mapping repetitive operational tasks and designing simpler digital workflows that cut down manual handoffs between inquiry and follow-up.',
    deliverable: 'Process mapping & workflow design',
    packageMatch: 'AI-Enhanced Website',
  },
  {
    index: '04',
    category: 'Growth',
    title: 'Digital Business Solutions',
    description:
      'Marketing-focused digital experiences connecting clear positioning, conversion-ready page layouts, and practical customer engagement.',
    deliverable: 'Campaign pages & lead funnels',
    packageMatch: 'Landing Page',
    featured: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'talaga-tomohon-homestay',
    eyebrow: 'Featured Build',
    status: 'Ongoing',
    featured: true,
    headline: 'Building the digital presence for Talaga Tomohon Homestay.',
    title: 'Talaga Tomohon Homestay',
    meta: 'Ongoing project · Web development & digital experience',
    image: '/assets/aistudio/IMG_3838_9b648712.jpeg',
    imageAlt: 'Screenshot of the Talaga Tomohon Homestay website overlooking Mount Lokon',
    summary:
      'An active, ongoing project currently in development. Talaga Tomohon Homestay brings together clean editorial web design, structured digital storytelling, and practical inquiry flows built around real business goals.',
    challenge:
      'Creating a welcoming, clear online presence that reflects the character of Talaga Tomohon Homestay while keeping navigation simple and inquiries effortless on any device.',
    approach:
      'Iterative design and development focusing on calm visual pacing, mobile-ready layout, clear information architecture, and room for practical digital and AI-assisted enhancements as the project grows.',
    capabilities: [
      'Brand-aligned responsive web design',
      'Clear content & page architecture',
      'Mobile-first performance & legibility',
      'Planned digital & inquiry workflow integration',
    ],
    packageMatch: 'Business Website',
    liveUrl: '/assets/aistudio/rumah-lokon-website_a5d92b79.pdf',
    previewImage: '/assets/talaga-tomohon-preview.jpg',
  },
  {
    id: 'the-rustic-pour',
    eyebrow: 'Featured Build',
    status: 'Live',
    featured: true,
    headline: 'Artisanal café storefront engineered for instant global delivery.',
    title: 'The Rustic Pour',
    meta: 'Live web app · React, TypeScript & Tailwind CSS',
    image: '/assets/aistudio/IMG_3931_f8543ee6.jpeg',
    imageAlt: 'Screenshot of The Rustic Pour website featuring an overlapping hero collage and bilingual EN/ID navigation',
    summary:
      'The Rustic Pour is a custom-built, ultra-fast static web application engineered with React, TypeScript, and Tailwind CSS for instant global delivery combining bespoke artisanal branding with modern conversion-focused performance.',
    highlights: [
      {
        title: 'Interactive Overlapping Hero Collage',
        detail:
          'powered by hardware-accelerated CSS motion, cross-fading full-width photography, and responsive mobile framing;',
      },
      {
        title: 'Bilingual EN/ID Interface',
        detail:
          'with persistent client-side language switching and dynamic HTML lang updates built for international travelers and local guests alike;',
      },
      {
        title: 'Search-Ready SEO Architecture',
        detail:
          'featuring semantic HTML5, OpenGraph/Twitter share cards, Schema.org CafeOrCoffeeShop JSON-LD structured data, sitemap.xml, robots.txt, and pages edge-cache security headers (_headers);',
      },
      {
        title: 'Instant Support Chat',
        detail:
          'offering real-time keyword auto-replies, one-tap FAQ shortcuts, and direct pre-filled WhatsApp handoff;',
      },
      {
        title: 'Interactive Filterable Menu & Google Reviews',
        detail:
          'paired with a dotted café ledger, direct WhatsApp/Instagram/Facebook channels, custom SVG vector logo crest, and prefers-reduced-motion accessibility—delivering a striking, mobile-first digital storefront that loads in milliseconds and scales effortlessly for any growing hospitality brand.',
      },
    ],
    challenge:
      'Creating a distinctive, high-speed hospitality storefront that serves both international travelers and local guests while keeping menu browsing, reviews, and support effortless on mobile.',
    approach:
      'A bespoke static React, TypeScript, and Tailwind CSS build combining hardware-accelerated hero motion, persistent EN/ID language switching, structured SEO metadata, and instant WhatsApp-connected support.',
    capabilities: [
      'Interactive overlapping hero collage & CSS motion',
      'Bilingual EN/ID switching with dynamic lang updates',
      'CafeOrCoffeeShop JSON-LD, sitemap & edge headers',
      'Keyword auto-reply chat & filterable menu ledger',
    ],
    packageMatch: 'Business Website',
    liveUrl: 'https://therusticpour.deawdigital.com/',
  },
  {
    id: 'nexus-ink',
    eyebrow: 'Featured Build',
    status: 'Live',
    featured: true,
    headline: 'High-speed, mobile-first studio website with direct multi-channel booking.',
    title: 'Nexus Ink',
    meta: 'Live web app · React, TypeScript, Vite & Tailwind CSS',
    image: '/assets/aistudio/IMG_3943_b148d53c.jpeg',
    imageAlt: 'Screenshot of the Nexus Ink tattoo studio website in Seminyak, Bali with futuristic obsidian styling, Balinese Barong and mandala hero artwork, and bilingual EN/ID support',
    summary:
      'Nexus Ink is a high-converting web application engineered with React, TypeScript, Vite, and Tailwind CSS—ready to deploy globally on GitHub and Cloudflare with zero backend maintenance—featuring:',
    highlights: [
      {
        title: 'Gallery-Grade Design & Speed:',
        detail:
          'A futuristic obsidian theme, custom scalable SVG monogram logo, full-bleed Balinese Barong and mandala hero artwork, preloaded LCP imagery, and lazy-loaded media built for instant mobile performance.',
      },
      {
        title: 'Interactive Showcase & Booking Pipeline:',
        detail:
          'A style-filtered tattoo portfolio with accessible lightbox modals and resident artist profiles that feed directly into a client-side booking composer generating ready-to-send briefs for WhatsApp (pre-filled), Instagram DM, and Facebook DM.',
      },
      {
        title: 'Bilingual UX & Instant Client Support:',
        detail:
          'Seamless English and Indonesian (EN / ID) language switching with localStorage persistence, filterable Google reviews, and an instant offline-friendly support chat widget answering pricing, hygiene, walk-in, and aftercare questions with one-tap social handoff.',
      },
      {
        title: 'Technical SEO & Global Reach:',
        detail:
          'Clean semantic markup, OpenGraph/Twitter social share cards, bilingual hreflang tags, XML sitemap, and Schema.org (TattooParlor & FAQPage) JSON-LD structured data crafted to turn search traffic into booked chairs.',
      },
    ],
    challenge:
      'Delivering a refined, fast-loading digital studio experience on cellular connections for international travelers and locals seeking custom tattoo work in Seminyak, Bali.',
    approach:
      'A high-converting React, TypeScript, Vite, and Tailwind CSS build with zero backend maintenance—combining a futuristic obsidian aesthetic, bilingual EN/ID persistence, interactive portfolio modals, and ready-to-send social booking briefs.',
    capabilities: [
      'Gallery-grade obsidian design & preloaded LCP imagery',
      'Style-filtered portfolio, lightbox modals & booking composer',
      'Bilingual EN / ID persistence & offline-friendly support chat',
      'Technical SEO with hreflang tags, sitemap & JSON-LD schema',
    ],
    packageMatch: 'Business Website',
    liveUrl: 'https://nexusink.deawdigital.com/',
  },
  {
    id: 'joyful-journeys',
    eyebrow: 'Featured Build',
    status: 'Live',
    featured: true,
    headline: 'Full-stack hospitality platform built for speed, security, and real-time bookings.',
    title: 'JoyfulJourneys',
    notice: 'Demo Booking Is By Request',
    noticeDetail:
      'You can explore every page freely. To test the live booking flow, request a 1-hour demo pass (Up to 5 bookings).',
    meta: 'Live web app · React, Cloudflare Workers & Firestore',
    image: '/assets/aistudio/IMG_3937_cfb43bd3.jpeg',
    imageAlt: 'Screenshot of the JoyfulJourneys hospitality website showcasing its terrace pool deck, teak sleeping pods, guided tours, and scooter rentals',
    summary:
      'JoyfulJourneys is a production-ready, full-stack hospitality web application engineered for speed, security, and effortless scaling. Built with a responsive React + TypeScript front end, an edge-deployed serverless back end on Cloudflare Workers, and a real-time Firebase Cloud Firestore database, it delivers seamless guest bookings alongside enterprise-grade authentication, transactional integrity, and automated email infrastructure—ready to be white-labeled and customized for any travel or hospitality brand.',
    highlights: [
      {
        title: 'Modern Front End (React, TypeScript, Vite & Tailwind CSS)',
        detail:
          '— Mobile-first editorial UI with instant 2-language localization (EN, ID), live availability filtering, interactive lightbox gallery, and hybrid Google Maps / OpenStreetMap fallback rendering.',
      },
      {
        title: 'Serverless Back End & API (Cloudflare Workers + Resend API)',
        detail:
          "— Edge-hosted REST API (/api/booking-confirmation) with RS256 JWT signature verification against Google's JWKS, strict payload validation, request timeouts, retry logic with jitter, Idempotency-Key deduplication, and privacy-safe transactional emails (guest-only recipient view with team BCC).",
      },
      {
        title: 'Real-Time Database & Atomic Transactions (Cloud Firestore)',
        detail:
          '— Live listeners sync room pods, guided tours, scooters, reviews, local guides, and site settings in real time, while atomic Firestore transactions prevent double-booking and keep inventory accurate under concurrent traffic.',
      },
      {
        title: 'Authentication, RBAC & Security Rules (Firebase Auth)',
        detail:
          '— Google OAuth with redirect fallback, strict role-based access control (Firestore Security Rules), server-time-enforced 1-hour / 5-booking Demo Access passes, schema validation on every write, and cross-tab inactivity auto-logout (5-minute idle warning + 1-minute countdown).',
      },
      {
        title: 'Integrated Admin Desk & Guest Portal',
        detail:
          '— Full CRUD control over bookings, live stock, local guide content, support chat threads, demo access grants, catalog auto-seeding/validation, and batched cleanup tools—all wired directly to the live database without a separate CMS.',
      },
    ],
    challenge:
      'Building a scalable, white-label hospitality booking platform that handles concurrent availability accurately while keeping guest authentication, admin operations, and transactional emails secure.',
    approach:
      'A responsive React and TypeScript front end backed by Cloudflare Workers REST APIs, Resend transactional email delivery, Firebase Authentication with RBAC, and atomic Cloud Firestore transactions.',
    capabilities: [
      'Bilingual EN/ID UI with live availability & maps fallback',
      'Cloudflare Workers API with JWT verification & Resend emails',
      'Atomic Firestore transactions preventing double-booking',
      'Firebase Auth RBAC, demo passes & integrated admin desk',
    ],
    packageMatch: 'AI-Enhanced Website',
    liveUrl: 'https://joyfuljourneys.deawdigital.com/',
  },
  {
    id: 'business-website-concept',
    eyebrow: 'Business Website',
    headline: 'Structuring a clearer customer journey.',
    title: 'Business Website Concept',
    meta: 'Responsive design · Lead generation',
    image: '/src/assets/images/project_web_vibrant_1798166272127.jpg',
    imageAlt: 'Silver laptop on bright terrazzo desk showing a vibrant cyan, crimson, and white modern website layout',
    summary:
      'A concept multi-page company website designed for small and medium businesses that need credible positioning and a frictionless path from landing to inquiry.',
    challenge:
      'Many growing SMBs outgrow basic template pages where service details feel scattered and visitors struggle to understand how to start a conversation.',
    approach:
      'Clear editorial hierarchy, concise service breakdowns, responsive grid spacing, and a validated inquiry flow built to capture qualified project context on the first touch.',
    capabilities: [
      'Responsive multi-section architecture',
      'Service clarity & inquiry routing',
      'Foundational on-page SEO structure',
      'Accessible typography & contrast',
    ],
    packageMatch: 'Business Website',
  },
  {
    id: 'ai-assistant-concept',
    eyebrow: 'AI Integration',
    headline: 'Intelligent customer support.',
    title: 'AI Assistant Concept',
    meta: 'Conversational interface · AI experience',
    image: '/src/assets/images/project_ai_vibrant_1798166272364.jpg',
    imageAlt: 'Sleek dark tablet floating over bright white stone with vibrant cyan and crimson light reflections displaying colorful chat bubbles',
    summary:
      'A grounded website assistant concept (similar to the live DEAW assistant on this page) that answers recurring visitor questions and guides prospects toward submitting a brief.',
    challenge:
      'Prospective customers frequently browse after hours with quick questions about scope, services, or whether a studio fits their needs.',
    approach:
      'A focused, brand-grounded AI assistant wired via a secure server-side API route with clear guardrails, suggested prompts, and direct handoff to the contact form.',
    capabilities: [
      'Brand-grounded system instructions',
      'Multi-turn conversational UI',
      'Server-side Gemini API integration',
      'Graceful loading & error handling',
    ],
    packageMatch: 'AI-Enhanced Website',
  },
  {
    id: 'workflow-concept',
    eyebrow: 'Automation',
    headline: 'Making workflows simpler.',
    title: 'Workflow Concept',
    meta: 'Process design · Automation',
    image: '/src/assets/images/project_workflow_vibrant_1798166273410.jpg',
    imageAlt: 'Interlocking precision geometric blocks in crimson, cobalt blue, electric cyan, white, and silver aligned on sunlit stone',
    summary:
      'A modular operational blueprint demonstrating how inquiry intake, qualification, and internal follow-up can move smoothly without repetitive copy-pasting.',
    challenge:
      'Small teams often lose hours manually sorting contact emails, chasing missing project details, and updating separate spreadsheets.',
    approach:
      'Structured intake fields combined with logical workflow checkpoints informed by over a decade of hands-on automation engineering experience.',
    capabilities: [
      'Structured lead intake schemas',
      'Automated qualification checkpoints',
      'Clear human-in-the-loop handoffs',
      'Documentation for non-technical teams',
    ],
    packageMatch: 'AI-Enhanced Website',
  },
  {
    id: 'marketing-landing-page',
    eyebrow: 'Digital Marketing',
    headline: 'From visitor to customer.',
    title: 'Marketing Landing Page',
    meta: 'Conversion-focused design',
    image: '/src/assets/images/project_marketing_vibrant_1798166271869.jpg',
    imageAlt: 'Overhead view of a bright sunlit design desk with colorful layout grids, blue and crimson swatch cards, and fresh eucalyptus',
    summary:
      'A focused single-page campaign layout built to introduce a specific offer, answer buyer objections clearly, and drive direct inquiries.',
    challenge:
      'Sending campaign traffic to a crowded homepage dilutes attention and makes it harder for visitors to take one clear next step.',
    approach:
      'Disciplined single-offer pacing, scannable value statements, mobile-first spacing, and a streamlined contact form positioned at the moment of decision.',
    capabilities: [
      'Single-goal narrative structure',
      'Mobile-ready responsive layout',
      'Direct CTA placement & clarity',
      'Fast, lightweight front-end build',
    ],
    packageMatch: 'Landing Page',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    tier: 'Starter',
    name: 'Landing Page',
    priceLabel: 'Custom quote',
    description: 'For a new business, service launch, or focused campaign.',
    features: [
      'Single-page website',
      'Responsive desktop & mobile layout',
      'Validated contact section',
    ],
  },
  {
    id: 'business',
    tier: 'Business',
    name: 'Business Website',
    priceLabel: 'Custom quote',
    description: 'For growing businesses building a credible digital presence.',
    features: [
      'Multiple pages & clear structure',
      'Custom editorial design system',
      'SEO foundations & fast loading',
    ],
    highlighted: true,
  },
  {
    id: 'ai-solutions',
    tier: 'AI Solutions',
    name: 'AI-Enhanced Website',
    priceLabel: 'Custom quote',
    description: 'For businesses exploring practical AI and smarter workflows.',
    features: [
      'Complete website development',
      'AI integration planning',
      'Website assistant & chatbot options',
    ],
  },
];

export const CHAT_STARTERS: string[] = [
  'What services does DEAW offer?',
  'How do custom quotes work?',
  'Can you add an AI assistant to my site?',
];
