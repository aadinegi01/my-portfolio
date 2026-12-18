export type TechCategoryId = 'all' | 'languages' | 'ai-ml' | 'web' | 'tools';

export interface TechItem {
  id: string;
  name: string;
  category: Exclude<TechCategoryId, 'all'>;
  categoryLabel: string;
  focusNote: string;
  /** Optional 0-100 proficiency; leave null until confirmed so no fake mastery bars appear */
  proficiency: number | null;
}

export interface AITopic {
  index: string;
  id: string;
  title: string;
  description: string;
  focusTag: string;
  nodeCoords: { x: number; y: number };
  connections: string[];
}

export interface UpcomingProjectSlot {
  index: string;
  id: string;
  category: string;
  status: string;
  headline: string;
  plannedFocus: string;
  intendedStack: string[];
  visualMotif: 'neural' | 'interface' | 'experiment';
}

export interface RealProject {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  image?: string;
  techStack: string[];
  problemStatement: string;
  solution: string;
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface JourneyMilestone {
  id: string;
  phaseLabel: string;
  category: string;
  title: string;
  description: string;
  confirmed: boolean;
}

export interface StatMilestone {
  id: string;
  label: string;
  /** Leave null until verified; UI displays neutral statusText instead of fake counts */
  value: number | null;
  suffix?: string;
  statusText: string;
}

export interface HackathonMilestone {
  id: string;
  index: string;
  title: string;
  format: string;
  date: string;
  location: string;
  role: string;
  certificateId: string;
  certificateUrl: string;
  partners: readonly string[];
  description: string;
}

export const portfolioData = {
  brand: {
    wordmark: 'ADITYA.DEV',
    tagline: 'BUILDING THE FUTURE, ONE IDEA AT A TIME.',
  },
  profile: {
    name: 'ADITYA',
    fullName: 'Aaditya Singh Negi',
    displayName: 'Aaditya Singh Negi',
    age: 18,
    greeting: "HELLO, I'M",
    topLabel: 'DIGITAL THINKER / FUTURE BUILDER',
    roleLines: ['ASPIRING AI ENGINEER', 'FUTURE ENTREPRENEUR'],
    intro:
      '18-year-old aspiring All-in-One AI Engineer · B.Tech CSE (AI & ML) in Bhopal · Building toward CHAKRAVYUH.',
    institution: 'Bansal Institute of Research, Technology and Science',
    location: 'Kokta Bypass Road, Bhopal, Madhya Pradesh, India',
    course: 'B.Tech in Computer Science Engineering (Artificial Intelligence & Machine Learning)',
    academicYear: '18 Years Old · Vision: CHAKRAVYUH',
    /** Primary portrait path — replace public/images/profile.jpg to update photo */
    portraitUrl: '/images/profile.jpg' as string | null,
    portraitFallbackUrl: '/assets/aistudio/aaditya_ab27a9a4.jpeg',
    githubUrl: 'https://github.com/aadinegi01',
    githubUsername: 'aadinegi01',
    linkedinUrl: 'https://www.linkedin.com/in/aaditya-singh-negi-7a6722451/',
    email: 'aadityasinghnegi1005@gmail.com',
  },
  navigation: [
    { id: 'home', label: 'HOME', href: '#home' },
    { id: 'about', label: 'ABOUT', href: '#about' },
    { id: 'tech-stack', label: 'TECH STACK', href: '#tech-stack' },
    { id: 'projects', label: 'PROJECTS', href: '#projects' },
    { id: 'ai-ml', label: 'AI/ML', href: '#ai-ml' },
    { id: 'journey', label: 'JOURNEY', href: '#journey' },
    { id: 'contact', label: 'CONTACT', href: '#contact' },
  ],
  about: {
    sectionLabel: '01 / ABOUT ME',
    sectionNumber: '01',
    headingLines: ['THINK BEYOND LIMITS.', 'ALL-IN-ONE AI ENGINEER.', 'VISION: CHAKRAVYUH.'],
    paragraphs: [
      '18-year-old B.Tech CSE (AI & ML) student at Bansal Institute of Research, Technology and Science, Bhopal.',
      'Aspiring All-in-One AI Engineer mastering machine learning, deep learning, intelligent agents, automation, and software systems to build practical AI solutions.',
      'Driven to understand technology deeply, experiment relentlessly, and turn ambitious ideas into real-world impact.',
    ],
    beyondEngineering: {
      title: 'BEYOND ENGINEERING',
      paragraphs: [
        'Building toward my own tech venture, CHAKRAVYUH — creating an ecosystem of intelligent automation and next-generation AI solutions.',
        'Focused on connecting multiple technologies end-to-end rather than staying confined to a single stack or domain.',
      ],
    },
    mindset: {
      title: 'MY MINDSET',
      items: [
        {
          index: '01',
          title: 'Think Beyond Limits',
          description: 'Never stop questioning what technology can achieve.',
        },
        {
          index: '02',
          title: "Build, Don't Just Imagine",
          description: 'Turn ideas into practical software.',
        },
        {
          index: '03',
          title: 'Master AI',
          description: 'Understand and orchestrate intelligent systems.',
        },
        {
          index: '04',
          title: 'Innovate Continuously',
          description: 'Learn, experiment, iterate, and evolve.',
        },
        {
          index: '05',
          title: 'Create an Impact',
          description: 'Build tech that solves meaningful problems.',
        },
      ],
      closingStatement: 'Not just preparing for the future of AI — preparing to build it.',
      closingSubtext: 'Vision: CHAKRAVYUH · Mission: Build something extraordinary.',
    },
    interests: [
      'All-in-One AI Engineering',
      'Intelligent Agents & Automation',
      'Deep Learning & Systems',
      'CHAKRAVYUH Vision',
    ],
  },
  techStack: {
    sectionLabel: '02 / TECH STACK',
    sectionNumber: '02',
    headingLines: ['MY TOOLS.', 'MY TECHNOLOGIES.', 'MY LEARNING.'],
    disclaimer: 'Core stack and focus areas under active study.',
    categories: [
      { id: 'all' as TechCategoryId, label: 'ALL AREAS' },
      { id: 'languages' as TechCategoryId, label: 'A. LANGUAGES' },
      { id: 'ai-ml' as TechCategoryId, label: 'B. AI & ML' },
      { id: 'web' as TechCategoryId, label: 'C. WEB DEV' },
      { id: 'tools' as TechCategoryId, label: 'D. TOOLS' },
    ],
    items: [
      // A. Programming Languages
      {
        id: 'python',
        name: 'Python',
        category: 'languages',
        categoryLabel: 'Programming Languages',
        focusNote: 'AI/ML experiments & scripting',
        proficiency: null,
      },
      {
        id: 'c-lang',
        name: 'C',
        category: 'languages',
        categoryLabel: 'Programming Languages',
        focusNote: 'Memory, pointers & systems',
        proficiency: null,
      },
      {
        id: 'cpp',
        name: 'C++',
        category: 'languages',
        categoryLabel: 'Programming Languages',
        focusNote: 'DSA & computational speed',
        proficiency: null,
      },
      // B. Artificial Intelligence & Machine Learning
      {
        id: 'ai',
        name: 'Artificial Intelligence',
        category: 'ai-ml',
        categoryLabel: 'AI & Machine Learning',
        focusNote: 'Reasoning & intelligent agents',
        proficiency: null,
      },
      {
        id: 'ml',
        name: 'Machine Learning',
        category: 'ai-ml',
        categoryLabel: 'AI & Machine Learning',
        focusNote: 'Pattern recognition models',
        proficiency: null,
      },
      {
        id: 'data-analysis',
        name: 'Data Analysis',
        category: 'ai-ml',
        categoryLabel: 'AI & Machine Learning',
        focusNote: 'Datasets & statistical insight',
        proficiency: null,
      },
      {
        id: 'cv',
        name: 'Computer Vision',
        category: 'ai-ml',
        categoryLabel: 'AI & Machine Learning',
        focusNote: 'Visual processing & inference',
        proficiency: null,
      },
      // C. Web Development
      {
        id: 'html',
        name: 'HTML',
        category: 'web',
        categoryLabel: 'Web Development',
        focusNote: 'Semantic markup & accessibility',
        proficiency: null,
      },
      {
        id: 'css',
        name: 'CSS',
        category: 'web',
        categoryLabel: 'Web Development',
        focusNote: 'Responsive layouts & motion',
        proficiency: null,
      },
      // D. Developer Tools
      {
        id: 'git',
        name: 'Git',
        category: 'tools',
        categoryLabel: 'Developer Tools',
        focusNote: 'Branching & version control',
        proficiency: null,
      },
      {
        id: 'github',
        name: 'GitHub',
        category: 'tools',
        categoryLabel: 'Developer Tools',
        focusNote: 'Code hosting & collaboration',
        proficiency: null,
      },
      {
        id: 'vscode',
        name: 'Visual Studio Code',
        category: 'tools',
        categoryLabel: 'Developer Tools',
        focusNote: 'Primary editor for code & web',
        proficiency: null,
      },
    ] as TechItem[],
  },
  aiExploration: {
    sectionLabel: '03 / BEYOND THE CODE',
    sectionNumber: '03',
    headingLines: ['EXPLORING', 'ARTIFICIAL', 'INTELLIGENCE.'],
    subtitle: 'Core AI & ML domains currently under active study.',
    topics: [
      {
        index: '01',
        id: 'machine-learning',
        title: 'MACHINE LEARNING',
        description: 'Predicting patterns from structured data.',
        focusTag: 'Area of Study · Pattern Inference',
        nodeCoords: { x: 18, y: 24 },
        connections: ['deep-learning', 'nlp', 'computer-vision'],
      },
      {
        index: '02',
        id: 'deep-learning',
        title: 'DEEP LEARNING',
        description: 'Multilayer neural-network architectures.',
        focusTag: 'Area of Study · Neural Representations',
        nodeCoords: { x: 50, y: 18 },
        connections: ['machine-learning', 'computer-vision', 'generative-ai'],
      },
      {
        index: '03',
        id: 'nlp',
        title: 'NATURAL LANGUAGE PROCESSING',
        description: 'Processing and interpreting human language.',
        focusTag: 'Area of Study · Linguistic Models',
        nodeCoords: { x: 22, y: 72 },
        connections: ['machine-learning', 'generative-ai', 'automation'],
      },
      {
        index: '04',
        id: 'computer-vision',
        title: 'COMPUTER VISION',
        description: 'Teaching machines to interpret visual data.',
        focusTag: 'Area of Study · Visual Perception',
        nodeCoords: { x: 78, y: 28 },
        connections: ['deep-learning', 'generative-ai', 'automation'],
      },
      {
        index: '05',
        id: 'generative-ai',
        title: 'GENERATIVE AI',
        description: 'AI systems capable of synthesizing content.',
        focusTag: 'Area of Study · Synthesis & Reasoning',
        nodeCoords: { x: 54, y: 56 },
        connections: ['deep-learning', 'nlp', 'computer-vision', 'automation'],
      },
      {
        index: '06',
        id: 'automation',
        title: 'INTELLIGENT AUTOMATION',
        description: 'Automating complex, multi-step software workflows.',
        focusTag: 'Area of Study · Workflow Systems',
        nodeCoords: { x: 80, y: 76 },
        connections: ['nlp', 'computer-vision', 'generative-ai'],
      },
    ] as AITopic[],
  },
  projects: {
    sectionLabel: '04 / SELECTED WORK',
    sectionNumber: '04',
    headingLines: ['IDEAS IN PROGRESS.', 'PROJECTS COMING SOON.'],
    bannerTitle: 'UNDER DEVELOPMENT.',
    bannerDescription: 'Exploring ideas and building upcoming AI & web prototypes.',
    upcomingSlots: [
      {
        index: '01',
        id: 'slot-ai-ml',
        category: 'AI / MACHINE LEARNING',
        status: 'COMING SOON',
        headline: 'INTELLIGENT MODELING & DATA EXPERIMENTS',
        plannedFocus: 'Upcoming ML notebooks, predictive models, and applied AI prototypes.',
        intendedStack: ['Python', 'Jupyter Notebook', 'Machine Learning', 'Data Analysis'],
        visualMotif: 'neural',
      },
      {
        index: '02',
        id: 'slot-web-dev',
        category: 'WEB DEVELOPMENT',
        status: 'COMING SOON',
        headline: 'MODERN INTERACTIVE WEB APPLICATIONS',
        plannedFocus: 'Full-stack web utilities, clean interfaces, and API-connected tools.',
        intendedStack: ['React', 'JavaScript', 'Node.js', 'Tailwind CSS'],
        visualMotif: 'interface',
      },
      {
        index: '03',
        id: 'slot-experimental',
        category: 'EXPERIMENTAL TECHNOLOGY',
        status: 'COMING SOON',
        headline: 'APPLIED AUTOMATION & PROTOTYPES',
        plannedFocus: 'Interdisciplinary builds combining AI logic and workflow automation.',
        intendedStack: ['Python', 'APIs', 'Automation', 'Systems Design'],
        visualMotif: 'experiment',
      },
    ] as UpcomingProjectSlot[],
    /** Add completed projects here when ready; each entry automatically renders with a detail modal */
    realProjects: [] as RealProject[],
  },
  journey: {
    sectionLabel: '05 / MY JOURNEY',
    sectionNumber: '05',
    headingLines: ['EVERY EXPERT', 'STARTS AS A BEGINNER.'],
    note: 'Verified academic track and active AI/ML milestones.',
    milestones: [
      {
        id: 'academic-foundation',
        phaseLabel: 'CURRENT',
        category: 'EDUCATION',
        title: 'Bansal Institute of Research, Technology and Science',
        description: 'B.Tech CSE (AI & ML) — building a foundation in CS, math, and engineering.',
        confirmed: true,
      },
      {
        id: 'programming-foundations',
        phaseLabel: 'FOUNDATION',
        category: 'PROGRAMMING',
        title: 'Core Programming & Problem Solving',
        description: 'Building problem-solving fluency in C, C++, Python, and JavaScript.',
        confirmed: true,
      },
      {
        id: 'ai-ml-exploration',
        phaseLabel: 'EXPLORING',
        category: 'AI & ML',
        title: 'Exploring Artificial Intelligence & Machine Learning',
        description: 'Studying data-driven models, neural architectures, and applied AI.',
        confirmed: true,
      },
      {
        id: 'web-craft',
        phaseLabel: 'LEARNING',
        category: 'WEB DEVELOPMENT',
        title: 'Modern Web Interfaces & Developer Tooling',
        description: 'Practicing responsive UI components and version control with Git & GitHub.',
        confirmed: true,
      },
      {
        id: 'promptwars-devlinkhub-2026',
        phaseLabel: '01 DEC 2026',
        category: 'HACKATHON',
        title: 'PromptWars × DevLinkHub — 8-Hour AI Buildathon',
        description: 'Completed 8-hour AI Buildathon at BIST, Bhopal (ID: CERT-2026-0006).',
        confirmed: true,
      },
      {
        id: 'next-chapter',
        phaseLabel: 'UPCOMING',
        category: 'ROADMAP',
        title: 'First Applied Projects & Technical Collaboration',
        description: 'Preparing hands-on AI/ML builds, open-source repos, and upcoming hackathons.',
        confirmed: false,
      },
    ] as JourneyMilestone[],
  },
  milestones: {
    sectionLabel: '06 / MILESTONES & HACKATHONS',
    sectionNumber: '06',
    headingLines: ['LEARNING. BUILDING. IMPROVING.'],
    stats: [
      {
        id: 'projects-built',
        label: 'PROJECTS BUILT',
        value: null,
        statusText: 'IN PROGRESS',
      },
      {
        id: 'technologies-explored',
        label: 'TECHNOLOGIES EXPLORED',
        value: null,
        statusText: 'GROWING',
      },
      {
        id: 'certifications',
        label: 'CERTIFICATIONS',
        value: 1,
        statusText: 'VERIFIED',
      },
      {
        id: 'hackathons',
        label: 'HACKATHONS & EVENTS',
        value: 1,
        statusText: 'PARTICIPATED',
      },
    ] as StatMilestone[],
    hackathons: [
      {
        id: 'promptwars-devlinkhub-2026',
        index: '01',
        title: 'PromptWars × DevLinkHub',
        format: '8-Hour AI Buildathon',
        date: '01 December 2026',
        location: 'Bansal Institute of Science and Technology (BIST), Bhopal',
        role: 'Participant · Certificate of Participation',
        certificateId: 'CERT-2026-0006',
        certificateUrl: '/assets/aistudio/certificate_Aaditya_Singh_Negi_CERT-2026-0006_a98b169e.pdf',
        partners: [
          'Bansal Group of Institutes',
          'DevLinkHub',
          'H2S',
          'Google for Developers',
          'DNDC',
          'Build with AI',
        ],
        description:
          'Completed an 8-hour AI Buildathon on 1st December 2026 at Bansal Institute of Science and Technology, Bhopal — applying AI problem-solving to build practical challenge solutions.',
      },
    ] as HackathonMilestone[],
  },
  contact: {
    sectionLabel: '07 / GET IN TOUCH',
    sectionNumber: '07',
    headingLines: ["LET'S BUILD", 'SOMETHING', 'MEANINGFUL.'],
    supportingText: 'Open to ideas, collaborations, and technology conversations.',
  },
} as const;
