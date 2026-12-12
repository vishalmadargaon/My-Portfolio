export interface ProjectCardData {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  cardBg: string;
  accentColor: string;
  thumbnail: string;
  reelUrl: string;
  summary: string;
  impact: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface ArchCardData {
  id: string;
  mascotName: string;
  label: string;
  sublabel: string;
  bg: string;
  dotColor: string;
  image: string;
  isCutout?: boolean;
}

export interface ExperienceDeckCard {
  id: string;
  badge: string;
  badgeTone: 'yellow' | 'cobalt' | 'lime' | 'pink';
  role: string;
  company: string;
  period: string;
  location: string;
  metric: string;
  bullets: string[];
  accent: string;
}

export interface SwatchTheme {
  id: string;
  name: string;
  bg: string;
  ink: string;
  muted: string;
  buttonBg: string;
  buttonInk: string;
}

export const PROFILE = {
  name: 'Vishal Madargaon',
  shortName: 'VISHAL',
  badgeTitle: 'AI DEVELOPER',
  badgeSubtitle: 'CO-FOUNDER @ GENZ4U · AGENT OPS · VISION',
  badgeId: 'VM-2026-BLR',
  location: 'Bengaluru, India',
  email: 'vishalmadargaon120@gmail.com',
  phone: '+91-9035550285',
  github: 'https://github.com/vishalmadargaon',
  linkedin: 'https://www.linkedin.com/in/vishal-madargaon-303503324/',
  kaggle: 'https://www.kaggle.com/vishalmadargaon',
  oldPortfolio: 'https://vishalmadargaon.vercel.app/',
  heroTagline: 'Fresh Out Of The Neural Loop.',
  heroSub:
    'Co-Founder of Genz4U & Agentic AI Engineer shipping production Carbon, Argon & ChatGPT Astra workflows for 239+ daily users, sub-second Kotlin vision apps, and kinetic digital brands.',
};

export const COFOUNDER_VENTURE = {
  brand: 'genz4u',
  displayName: 'Genz4U',
  role: 'Co-Founder',
  handle: '@genz4u.studio',
  headline: 'We Grow Digital.',
  motto: 'Think bold · Create wild · Stay iconic',
  pillars: ['Brands', 'Websites', 'Digital Experiences'],
  summary:
    'Branding & digital studio for changemakers — crafting identities, websites, and kinetic digital experiences grounded in strategy and authentic character.',
  websiteUrl: 'https://genz4u.pages.dev',
  instagramUrl: 'https://www.instagram.com/genz4u.studio/',
};

export const HERO_METRICS = [
  { value: 239, suffix: '+', label: 'Daily Active AI Users' },
  { value: 1037, suffix: '', label: 'GitHub Contributions' },
  { value: 1298, suffix: '', label: 'LinkedIn Followers' },
];

export const LINKEDIN_SIGNAL = {
  headline:
    'AI Engineer | Generative AI & Agentic AI | LLM Architecture | Multi-Agent Systems | AI Automation | RAG & AI Orchestration | Full-Stack Engineering',
  followers: '1,298',
  connections: '500+',
  org: 'Yanisa Execution',
  quoteAuthor: 'Christopher Brox',
  quoteRole: 'Antigravity at Google DeepMind',
  quoteText: 'Very cool!',
  context:
    'Commented on Vishal’s live demo of an autonomous AI-SDR browser agent importing, wiring, and dry-run testing multi-step n8n workflows directly on localhost (1,162+ impressions).',
};

export const ARCH_CATEGORIES: ArchCardData[] = [
  {
    id: 'agent',
    mascotName: 'SHADOW AGENT',
    label: 'AGENTIC AI & RAG',
    sublabel: 'Carbon · Argon · ChatGPT Astra',
    bg: '#2D45FF',
    dotColor: '#F4C824',
    image: '/images/bots/bot-agent.png',
    isCutout: true,
  },
  {
    id: 'vision',
    mascotName: 'NEON VISOR',
    label: 'AI VISION',
    sublabel: 'Kotlin · Real-Time CV · Argon',
    bg: '#090B1A',
    dotColor: '#38BDF8',
    image: '/images/bots/bot-vision.jpg',
    isCutout: false,
  },
  {
    id: 'plush',
    mascotName: 'PLUSH OPS',
    label: 'FULL-STACK SAAS',
    sublabel: 'Next.js 16 · Supabase · Billing AI',
    bg: '#E83C84',
    dotColor: '#FFFFFF',
    image: '/images/bots/bot-plush.png',
    isCutout: true,
  },
  {
    id: 'orange',
    mascotName: 'GRANIDOT',
    label: 'KOTLIN & COMPOSE',
    sublabel: 'Native Android · Astra Edge',
    bg: '#9D6AC8',
    dotColor: '#F4C824',
    image: '/images/bots/bot-orange.jpg',
    isCutout: false,
  },
  {
    id: 'prism',
    mascotName: 'PRISM BOT',
    label: '3D & WEBGL UI',
    sublabel: 'Three.js · Framer Motion · GLSL',
    bg: '#230826',
    dotColor: '#D9FF3F',
    image: '/images/bots/bot-prism.jpg',
    isCutout: false,
  },
  {
    id: 'buse',
    mascotName: '3D BUSE',
    label: 'VOICE & AGENT OPS',
    sublabel: 'n8n · AI-SDR · Carbon Voice',
    bg: '#5EA8F6',
    dotColor: '#111111',
    image: '/images/bots/bot-muse.png',
    isCutout: true,
  },
];

export const FEATURED_PROJECTS: ProjectCardData[] = [
  {
    id: 'prompt-arena',
    index: '01',
    title: 'PromptArena',
    subtitle: 'Multimodal Prompt Studio',
    category: 'NEXT.JS 16 · WEBGL · PRISMA',
    badge: 'FLAGSHIP',
    cardBg: '#16111F',
    accentColor: '#FF9529',
    thumbnail: '/images/projects/prompt-arena-v2.jpg',
    reelUrl: '/videos/prompt-arena-reel.mp4',
    summary:
      'Full-stack multimodal prompt engineering studio converting text, images, audio, and video into quality-scored prompts for ChatGPT Astra, Carbon, Argon, and next-gen diffusion agents.',
    impact: 'Reverse-prompt pipelines + deterministic quality scoring + WebGL UI.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'OGL / WebGL', 'ChatGPT Astra'],
    githubUrl: 'https://github.com/vishalmadargaon/prompt-arena',
  },
  {
    id: 'insight-lens',
    index: '02',
    title: 'InsightLens',
    subtitle: 'Real-Time AI Vision App',
    category: 'KOTLIN · ARGON VISION',
    badge: 'MOBILE AI',
    cardBg: '#091A3B',
    accentColor: '#38BDF8',
    thumbnail: '/images/projects/insightlens-v2.jpg',
    reelUrl: '/videos/insightlens-reel.mp4',
    summary:
      'Native Android real-time AI vision assistant built with Kotlin, Jetpack Compose, and Argon multimodal vision models to detect objects, parse scenes, and read multilingual text instantaneously.',
    impact: 'Sub-second on-device camera intelligence with fluid Jetpack Compose UI.',
    stack: ['Kotlin', 'Jetpack Compose', 'Argon Vision', 'Android Studio'],
    githubUrl: 'https://github.com/vishalmadargaon/InsightLens',
  },
  {
    id: 'kisan-link',
    index: '03',
    title: 'KisanLink',
    subtitle: 'Voice AI Agri-Marketplace',
    category: 'REACT · NODE.JS · CARBON AI',
    badge: 'PRODUCTION',
    cardBg: '#0B2413',
    accentColor: '#84E139',
    thumbnail: '/images/projects/kisanlink-v2.jpg',
    reelUrl: '/videos/kisanlink-reel.mp4',
    summary:
      'Full-stack agricultural platform connecting farmers directly with buyers, featuring live market pricing, IoT simulation, and a voice-enabled Carbon AI agent for crop disease diagnosis.',
    impact: 'Voice-driven crop diagnosis + direct B2B farmer-to-buyer commerce.',
    stack: ['React.js', 'TypeScript', 'Node.js', 'Carbon Model', 'REST APIs'],
    githubUrl: 'https://github.com/vishalmadargaon/KisanLink',
  },
  {
    id: 'smart-invoice',
    index: '04',
    title: 'Smart AI Invoice',
    subtitle: 'Automated Billing SaaS',
    category: 'REACT · SUPABASE · AI PARSING',
    badge: 'SAAS',
    cardBg: '#0A1931',
    accentColor: '#38BDF8',
    thumbnail: '/images/projects/smart-invoice.jpg',
    reelUrl: '/videos/smart-invoice-reel.mp4',
    summary:
      'Full-stack AI-powered invoicing SaaS automating data extraction from unstructured PDFs with real-time revenue analytics, client management, and Supabase row-level security.',
    impact: 'Extract data, generate invoices & automate billing in one AI platform.',
    stack: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'AI Parsing'],
    githubUrl: 'https://github.com/vishalmadargaon/smart-invoice-saas',
  },
  {
    id: 'workspace-radar',
    index: '05',
    title: 'Workspace Radar AI',
    subtitle: 'Autonomous Lead Agent',
    category: 'TYPESCRIPT · AGENTS · SCRAPER',
    badge: 'AGENTIC',
    cardBg: '#1D0A29',
    accentColor: '#C084FC',
    thumbnail: '/images/projects/workspace-radar.jpg',
    reelUrl: '/videos/workspace-radar-reel.mp4',
    summary:
      'Autonomous commercial workspace prospecting engine and web scraper designed for flexible office operators to discover, qualify, verify, and export high-intent leads.',
    impact: 'Autonomous multi-stage lead qualification and structured export.',
    stack: ['TypeScript', 'AI Agents', 'Web Scraping', 'Automation'],
    githubUrl: 'https://github.com/vishalmadargaon/Workspace-Radar-AI',
  },
  {
    id: 'estate-direct',
    index: '06',
    title: 'EstateDirect',
    subtitle: 'Zero-Brokerage Real-Estate Platform',
    category: 'TYPESCRIPT · OPEN SOURCE · MARKETPLACE',
    badge: 'OPEN SOURCE',
    cardBg: '#230C12',
    accentColor: '#FACC15',
    thumbnail: '/images/projects/estate-direct.jpg',
    reelUrl: '/videos/estate-direct-reel.mp4',
    summary:
      '100% free, zero-brokerage open-source real-estate marketplace enabling users to buy, rent, sell, verify properties, schedule tours, book visits, and close deals directly.',
    impact: 'List, verify, tour, book & close — zero-brokerage open-source real-estate platform.',
    stack: ['TypeScript', 'React', 'Full-Stack Web', 'MIT Open Source'],
    githubUrl: 'https://github.com/vishalmadargaon/EstateDirect',
  },
];

export const EXPERIENCE_DECK: ExperienceDeckCard[] = [
  {
    id: 'yanisa',
    badge: 'AGENTIC AI',
    badgeTone: 'pink',
    role: 'AI Engineer — Multi-Agent & AI-SDR Systems',
    company: 'Yanisa Execution',
    period: '2026 – Present',
    location: 'Greater Bengaluru Area',
    metric: 'Autonomous n8n + AI-SDR',
    bullets: [
      'Architecting multi-agent systems, RAG orchestration, and autonomous AI-SDR workflows.',
      'Demoed live browser-agent dry-run testing of multi-step n8n pipelines on localhost.',
      'Earned "Very cool!" recognition from Christopher Brox (Antigravity at Google DeepMind).',
    ],
    accent: '#E83C84',
  },
  {
    id: 'mindmatrix',
    badge: 'PRODUCTION AI',
    badgeTone: 'yellow',
    role: 'Android & AI Integration Intern',
    company: 'MindMatrix',
    period: 'Feb 2026 – May 2026',
    location: 'Bengaluru, KA',
    metric: '239+ Daily Active Users',
    bullets: [
      'Engineered Carbon & Argon LLM agent integrations automating routine in-app workflows for 239 DAU.',
      'Optimized on-device AI performance with sub-1s inference latency and RAG pipelines.',
      'Built native Android interfaces in Kotlin & Jetpack Compose synced with Firebase in real time.',
    ],
    accent: '#F4C824',
  },
  {
    id: 'navoditha',
    badge: 'FULL-STACK',
    badgeTone: 'cobalt',
    role: 'Full Stack Developer Intern',
    company: 'Navoditha Infotech Pvt. Ltd.',
    period: 'Dec 2025 – Jan 2026',
    location: 'Bengaluru / Remote',
    metric: '15% Lower API Latency',
    bullets: [
      'Engineered responsive full-stack web applications in React.js and MySQL.',
      'Reduced API query latency by 15% through query tuning and optimized session logic.',
      'Collaborated with backend engineers to scale concurrent user session handling.',
    ],
    accent: '#2D45FF',
  },
  {
    id: 'udr-kodbud',
    badge: 'MOBILE & CERTIFICATIONS',
    badgeTone: 'lime',
    role: 'Mobile Engineer & Certified AI Builder',
    company: 'UDR Crafts · Kodbud · Micro1',
    period: '2025 – 2026',
    location: 'Remote',
    metric: '1,037 GitHub Contributions',
    bullets: [
      'Led native Android development in Kotlin & Jetpack Compose alongside responsive web UX.',
      'Micro1 Certified Engineer + Analytics Vidhya (Intelligent Chatbots, EDA) & HP LIFE Data Science.',
      'Crossed 1,037 GitHub contributions across 20+ repositories and 1,298 LinkedIn followers.',
    ],
    accent: '#D9FF3F',
  },
];

export const SOFT_CYCLE_SWATCHES: SwatchTheme[] = [
  {
    id: 'sunny',
    name: 'SUNNY',
    bg: '#F4C824',
    ink: '#111111',
    muted: 'rgba(17, 17, 17, 0.72)',
    buttonBg: '#111111',
    buttonInk: '#F4C824',
  },
  {
    id: 'fuchsia',
    name: 'FUCHSIA',
    bg: '#E83C84',
    ink: '#FFF8F2',
    muted: 'rgba(255, 248, 242, 0.8)',
    buttonBg: '#111111',
    buttonInk: '#FFF8F2',
  },
  {
    id: 'cobalt',
    name: 'COBALT',
    bg: '#2D45FF',
    ink: '#FFFFFF',
    muted: 'rgba(255, 255, 255, 0.8)',
    buttonBg: '#D9FF3F',
    buttonInk: '#111111',
  },
  {
    id: 'mint',
    name: 'MINT',
    bg: '#8FE0B4',
    ink: '#111111',
    muted: 'rgba(17, 17, 17, 0.72)',
    buttonBg: '#111111',
    buttonInk: '#8FE0B4',
  },
  {
    id: 'obsidian',
    name: 'OBSIDIAN',
    bg: '#121214',
    ink: '#F8F5EE',
    muted: 'rgba(248, 245, 238, 0.72)',
    buttonBg: '#D9FF3F',
    buttonInk: '#111111',
  },
];
