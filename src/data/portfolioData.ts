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
      'Aaditya Singh Negi — an 18-year-old aspiring All-in-One AI Engineer pursuing B.Tech CSE (AI & ML) in Bhopal, building intelligent systems toward CHAKRAVYUH.',
    institution: 'Bansal Institute of Research, Technology and Science',
    location: 'Kokta Bypass Road, Bhopal, Madhya Pradesh, India',
    course: 'B.Tech in Computer Science Engineering (Artificial Intelligence & Machine Learning)',
    academicYear: '18 Years Old · Vision: CHAKRAVYUH',
    /** Optional custom portrait URL; when null, hero displays the interactive AI neural visual */
    portraitUrl: '/assets/aistudio/aaditya_ab27a9a4.jpeg' as string | null,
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
      'My name is Aaditya Singh Negi, an 18-year-old aspiring AI Engineer, technology enthusiast, and future entrepreneur currently pursuing a B.Tech in Computer Science Engineering (Artificial Intelligence & Machine Learning) at Bansal Institute of Research, Technology and Science, Kokta Bypass Road, Bhopal, Madhya Pradesh, India.',
      'I am passionate about exploring the limitless possibilities of Artificial Intelligence and building intelligent systems that can transform the way people interact with technology.',
      'My vision goes beyond becoming a traditional software developer. I aspire to become an All-in-One AI Engineer — someone capable of understanding, designing, developing, integrating, and orchestrating intelligent AI systems. I want to master the complete AI ecosystem, from machine learning and deep learning to automation, intelligent agents, advanced software development, and emerging AI technologies.',
      "I believe the future belongs to those who don't just use technology but understand it, innovate with it, and create something extraordinary with it.",
      'I enjoy exploring new ideas, experimenting with technology, solving challenging problems, and continuously expanding my technical knowledge. Every new concept I learn is another step towards turning my ideas into real-world innovations.',
    ],
    beyondEngineering: {
      title: 'BEYOND ENGINEERING',
      paragraphs: [
        'One of my biggest ambitions is to establish my own technology company, CHAKRAVYUH — a vision driven by innovation, intelligence, automation, and next-generation AI solutions.',
        'My goal is to build an ecosystem of intelligent technologies that can solve real-world problems, simplify complex tasks, and push the boundaries of what AI can achieve.',
        "I don't want to limit myself to a single technology, programming language, or domain. I want to become someone who can connect different technologies, build complete intelligent solutions, and turn ambitious ideas into reality.",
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
          description: 'Turn creative ideas into practical solutions.',
        },
        {
          index: '03',
          title: 'Master AI',
          description: 'Understand how intelligent systems work and how to build and orchestrate them.',
        },
        {
          index: '04',
          title: 'Innovate Continuously',
          description: 'Learn, experiment, fail, improve, and evolve.',
        },
        {
          index: '05',
          title: 'Create an Impact',
          description: 'Build technology that makes a meaningful difference.',
        },
      ],
      closingStatement: 'I am not just preparing for the future of AI. I am preparing to build it.',
      closingSubtext:
        'This is just the beginning of my journey. The vision is CHAKRAVYUH, and the mission is to build something extraordinary.',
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
    disclaimer:
      'Suggested technical focus areas and tools currently under active study. Proficiency ratings remain hidden until verified through completed work.',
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
        focusNote: 'Core language for AI/ML experiments and scripting',
        proficiency: null,
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        category: 'languages',
        categoryLabel: 'Programming Languages',
        focusNote: 'Interactive web interfaces and full-stack logic',
        proficiency: null,
      },
      {
        id: 'c-lang',
        name: 'C',
        category: 'languages',
        categoryLabel: 'Programming Languages',
        focusNote: 'Foundational memory, pointers, and systems thinking',
        proficiency: null,
      },
      {
        id: 'cpp',
        name: 'C++',
        category: 'languages',
        categoryLabel: 'Programming Languages',
        focusNote: 'Data structures, algorithms, and computational speed',
        proficiency: null,
      },
      // B. Artificial Intelligence & Machine Learning
      {
        id: 'ai',
        name: 'Artificial Intelligence',
        category: 'ai-ml',
        categoryLabel: 'AI & Machine Learning',
        focusNote: 'Search, reasoning, and intelligent agent paradigms',
        proficiency: null,
      },
      {
        id: 'ml',
        name: 'Machine Learning',
        category: 'ai-ml',
        categoryLabel: 'AI & Machine Learning',
        focusNote: 'Supervised & unsupervised pattern recognition',
        proficiency: null,
      },
      {
        id: 'dl',
        name: 'Deep Learning',
        category: 'ai-ml',
        categoryLabel: 'AI & Machine Learning',
        focusNote: 'Multi-layer representations and gradient optimization',
        proficiency: null,
      },
      {
        id: 'data-analysis',
        name: 'Data Analysis',
        category: 'ai-ml',
        categoryLabel: 'AI & Machine Learning',
        focusNote: 'Exploring datasets, cleaning, and statistical insight',
        proficiency: null,
      },
      {
        id: 'neural-networks',
        name: 'Neural Networks',
        category: 'ai-ml',
        categoryLabel: 'AI & Machine Learning',
        focusNote: 'Perceptrons, activation functions, and backpropagation',
        proficiency: null,
      },
      {
        id: 'nlp',
        name: 'Natural Language Processing',
        category: 'ai-ml',
        categoryLabel: 'AI & Machine Learning',
        focusNote: 'Tokenization, embeddings, and language understanding',
        proficiency: null,
      },
      {
        id: 'cv',
        name: 'Computer Vision',
        category: 'ai-ml',
        categoryLabel: 'AI & Machine Learning',
        focusNote: 'Image representation, filters, and visual inference',
        proficiency: null,
      },
      // C. Web Development
      {
        id: 'html',
        name: 'HTML',
        category: 'web',
        categoryLabel: 'Web Development',
        focusNote: 'Semantic document structure and accessibility',
        proficiency: null,
      },
      {
        id: 'css',
        name: 'CSS',
        category: 'web',
        categoryLabel: 'Web Development',
        focusNote: 'Responsive layouts, grid systems, and motion',
        proficiency: null,
      },
      {
        id: 'js-web',
        name: 'JavaScript',
        category: 'web',
        categoryLabel: 'Web Development',
        focusNote: 'Client-side interactivity and asynchronous APIs',
        proficiency: null,
      },
      {
        id: 'react',
        name: 'React',
        category: 'web',
        categoryLabel: 'Web Development',
        focusNote: 'Modular UI components and declarative state',
        proficiency: null,
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        category: 'web',
        categoryLabel: 'Web Development',
        focusNote: 'Server-side JavaScript runtimes and REST endpoints',
        proficiency: null,
      },
      // D. Developer Tools
      {
        id: 'git',
        name: 'Git',
        category: 'tools',
        categoryLabel: 'Developer Tools',
        focusNote: 'Version tracking, branching, and clean commit history',
        proficiency: null,
      },
      {
        id: 'github',
        name: 'GitHub',
        category: 'tools',
        categoryLabel: 'Developer Tools',
        focusNote: 'Code hosting, documentation, and open collaboration',
        proficiency: null,
      },
      {
        id: 'vscode',
        name: 'Visual Studio Code',
        category: 'tools',
        categoryLabel: 'Developer Tools',
        focusNote: 'Primary editor for software and web workflows',
        proficiency: null,
      },
      {
        id: 'jupyter',
        name: 'Jupyter Notebook',
        category: 'tools',
        categoryLabel: 'Developer Tools',
        focusNote: 'Interactive notebooks for Python and ML exploration',
        proficiency: null,
      },
    ] as TechItem[],
  },
  aiExploration: {
    sectionLabel: '03 / BEYOND THE CODE',
    sectionNumber: '03',
    headingLines: ['EXPLORING', 'ARTIFICIAL', 'INTELLIGENCE.'],
    subtitle:
      'Core areas of technical curiosity and ongoing study — mapping how intelligent systems perceive, learn, reason, and assist human workflows.',
    topics: [
      {
        index: '01',
        id: 'machine-learning',
        title: 'MACHINE LEARNING',
        description:
          'Learning how algorithms identify patterns and make predictions from data.',
        focusTag: 'Area of Study · Pattern Inference',
        nodeCoords: { x: 18, y: 24 },
        connections: ['deep-learning', 'nlp', 'computer-vision'],
      },
      {
        index: '02',
        id: 'deep-learning',
        title: 'DEEP LEARNING',
        description: 'Exploring multilayer neural-network architectures.',
        focusTag: 'Area of Study · Neural Representations',
        nodeCoords: { x: 50, y: 18 },
        connections: ['machine-learning', 'computer-vision', 'generative-ai'],
      },
      {
        index: '03',
        id: 'nlp',
        title: 'NATURAL LANGUAGE PROCESSING',
        description:
          'Understanding how computers process and interpret human language.',
        focusTag: 'Area of Study · Linguistic Models',
        nodeCoords: { x: 22, y: 72 },
        connections: ['machine-learning', 'generative-ai', 'automation'],
      },
      {
        index: '04',
        id: 'computer-vision',
        title: 'COMPUTER VISION',
        description:
          'Exploring how machines interpret visual information.',
        focusTag: 'Area of Study · Visual Perception',
        nodeCoords: { x: 78, y: 28 },
        connections: ['deep-learning', 'generative-ai', 'automation'],
      },
      {
        index: '05',
        id: 'generative-ai',
        title: 'GENERATIVE AI',
        description:
          'Understanding AI systems capable of generating new content.',
        focusTag: 'Area of Study · Synthesis & Reasoning',
        nodeCoords: { x: 54, y: 56 },
        connections: ['deep-learning', 'nlp', 'computer-vision', 'automation'],
      },
      {
        index: '06',
        id: 'automation',
        title: 'INTELLIGENT AUTOMATION',
        description:
          'Exploring how software can automate repetitive and complex workflows.',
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
    bannerTitle: 'THE NEXT CHAPTER IS UNDER DEVELOPMENT.',
    bannerDescription:
      'Currently exploring ideas, experimenting with technologies and preparing new projects.',
    upcomingSlots: [
      {
        index: '01',
        id: 'slot-ai-ml',
        category: 'AI / MACHINE LEARNING',
        status: 'COMING SOON',
        headline: 'INTELLIGENT MODELING & DATA EXPERIMENTS',
        plannedFocus:
          'Reserved for upcoming machine learning experiments, predictive analysis notebooks, and applied AI prototypes.',
        intendedStack: ['Python', 'Jupyter Notebook', 'Machine Learning', 'Data Analysis'],
        visualMotif: 'neural',
      },
      {
        index: '02',
        id: 'slot-web-dev',
        category: 'WEB DEVELOPMENT',
        status: 'COMING SOON',
        headline: 'MODERN INTERACTIVE WEB APPLICATIONS',
        plannedFocus:
          'Reserved for full-stack web tools, clean user interfaces, and API-connected software products.',
        intendedStack: ['React', 'JavaScript', 'Node.js', 'Tailwind CSS'],
        visualMotif: 'interface',
      },
      {
        index: '03',
        id: 'slot-experimental',
        category: 'EXPERIMENTAL TECHNOLOGY',
        status: 'COMING SOON',
        headline: 'APPLIED AUTOMATION & PROTOTYPES',
        plannedFocus:
          'Reserved for interdisciplinary builds bridging AI concepts, developer tooling, and everyday problem solving.',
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
    note: 'Timeline reflects verified academic identity and active learning areas. Additional milestones can be updated as new achievements are completed.',
    milestones: [
      {
        id: 'academic-foundation',
        phaseLabel: 'CURRENT',
        category: 'EDUCATION',
        title: 'Bansal Institute of Research, Technology and Science',
        description:
          'Studying as an AI/ML student, building a structured academic foundation in computer science, mathematics, and modern engineering concepts.',
        confirmed: true,
      },
      {
        id: 'programming-foundations',
        phaseLabel: 'FOUNDATION',
        category: 'PROGRAMMING',
        title: 'Core Programming & Problem Solving',
        description:
          'Developing comfort with programming logic, syntax, and computational thinking across foundational languages like C, C++, Python, and JavaScript.',
        confirmed: true,
      },
      {
        id: 'ai-ml-exploration',
        phaseLabel: 'EXPLORING',
        category: 'AI & ML',
        title: 'Exploring Artificial Intelligence & Machine Learning',
        description:
          'Diving into how data-driven models learn patterns, neural architectures process signals, and AI concepts translate into practical software.',
        confirmed: true,
      },
      {
        id: 'web-craft',
        phaseLabel: 'LEARNING',
        category: 'WEB DEVELOPMENT',
        title: 'Modern Web Interfaces & Developer Tooling',
        description:
          'Practicing component-based UI architecture, responsive design, and version-controlled workflows with Git and GitHub.',
        confirmed: true,
      },
      {
        id: 'next-chapter',
        phaseLabel: 'UPCOMING',
        category: 'ROADMAP',
        title: 'First Applied Projects & Technical Collaboration',
        description:
          'Preparing hands-on AI/ML and software builds, open-source repositories, and technical event participation as the portfolio grows.',
        confirmed: false,
      },
    ] as JourneyMilestone[],
  },
  milestones: {
    sectionLabel: '06 / MILESTONES',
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
        value: null,
        statusText: 'UPCOMING',
      },
      {
        id: 'hackathons',
        label: 'HACKATHONS & EVENTS',
        value: null,
        statusText: 'OPEN TO JOIN',
      },
    ] as StatMilestone[],
  },
  contact: {
    sectionLabel: '07 / GET IN TOUCH',
    sectionNumber: '07',
    headingLines: ["LET'S BUILD", 'SOMETHING', 'MEANINGFUL.'],
    supportingText:
      'Have an interesting idea, collaboration opportunity or technology-related discussion? I would love to connect, learn and explore new possibilities.',
  },
} as const;
