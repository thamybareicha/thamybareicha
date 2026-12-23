// Everything you read in the images lives here. Edit, then run: npm run build
// Remember to update the matching alt text in README.md.

export const hero = {
  title: ['Full stack', 'developer'],
  name: 'Thamyris Bareicha',
  text: 'I develop complete web applications with React, Next.js, TypeScript and Node.js, from the screens to the database.',
}

export const about = {
  title: "Hi, I'm Thamyris",
  text: "I'm a full stack developer at SMUL, São Paulo's Municipal Department of Urban Planning and Licensing, where I work on the systems that keep cases, building permits and deadlines in order. I also create my own SaaS products. I came to code from technical support and design, so I like to understand the problem well before I start building.",
}

// `size` is the object width in px, on desktop and on phones
export const products = [
  { id: 'econocore', name: 'Econocore', text: 'Personal and small business finances, sorted by AI. Live.', light: '#2BB588', bg: '#0B5A41', fg: '#FFFFFF', size: [250, 126] },
  { id: 'antares', name: 'Antares', text: 'Cases and deadlines for the public sector.', light: '#7F76FF', bg: '#2F22E8', fg: '#FFFFFF', size: [232, 118] },
  { id: 'mais-igreja', name: 'Mais Igreja', text: 'Multi-tenant SaaS, built for four countries.', light: '#3E7BDD', bg: '#0E2A5E', fg: '#FFFFFF', size: [226, 114] },
  { id: 'gestorcraft', name: 'GestorCraft', text: 'Pricing, orders and stock for makers. Live.', light: '#FFD9E7', bg: '#FF8FBB', fg: '#14103A', size: [226, 114] },
  { id: 'sisar', wide: true, name: 'SISAR', text: 'Building permits from filing to issue, with every legal deadline in view.', light: '#FFE69A', bg: '#FFBF14', fg: '#14103A', size: [300, 158] },
]

export const stack = [
  { name: 'Interface', items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'shadcn/ui'], bg: 'radial-gradient(circle at 90% 90%, #7F76FF, #2F22E8 62%)', fg: '#FFFFFF' },
  { name: 'Server', items: ['Node.js', 'NestJS', 'REST APIs', 'Server Actions', 'Docker'], bg: 'radial-gradient(circle at 90% 90%, #5043C4, #1B1550 62%)', fg: '#FFFFFF' },
  { name: 'Data', items: ['PostgreSQL', 'MySQL', 'Prisma', 'Supabase'], bg: 'radial-gradient(circle at 90% 90%, #FFE69A, #FFBF14 62%)', fg: '#14103A' },
  { name: 'Quality', items: ['Jest', 'Vitest', 'Playwright', 'GitHub Actions'], bg: '#C9F2DE', fg: '#0B3A28' },
  { name: 'UX/UI', items: ['Figma', 'Research', 'Prototypes'], bg: '#DCD8F8', fg: '#14103A' },
]

export const studying = {
  title: 'Studying now',
  topics: [
    ['RAG', 'Answers based on your own documents'],
    ['Agents', 'Models that use tools to finish a task'],
    ['MCP', 'A standard way to connect models to apps'],
  ],
  facts: [
    ['Data Engineering and AI', 'Postgraduate programme, 2027'],
    ['Systems Analysis', 'Degree, expected March 2027'],
    ['Already in production', 'Gemini in Econocore: classification, chat and analysis'],
  ],
}

export const experience = [
  ['2026, now', 'Software resident', "SMUL, São Paulo's Municipal Department of Urban Planning and Licensing", 'Built Antares, for cases and deadlines, and remodelled SISAR, which follows building permits.'],
  ['2025 to 2026', 'Software development intern', 'SMUL', 'Features, components and fixes in internal systems.'],
  ['2023', 'Technology writer', 'Showmetech', 'Articles and news about technology.'],
  ['2022 to 2023', 'Technical support and customer success', 'Signa', 'Online stores on Magento: setup, small code changes and problem solving.'],
  ['2017 to 2021', 'IT support', 'UnitedHealth Group', 'Hardware, software and networks, next to the people who used them.'],
]

// [file name, text on desktop, text on phones, background, text color, download icon]
export const buttons = [
  ['portfolio', 'Portfolio', 'Portfolio', '#2F22E8', '#FFFFFF'],
  ['linkedin', 'LinkedIn', 'LinkedIn', '#FF8FBB', '#14103A'],
  ['email', 'Email', 'Email', '#FFBF14', '#14103A'],
  ['cv-en', 'CV in English', 'English', '#DCD8F8', '#14103A', true],
  ['cv-pt', 'CV em português', 'Português', '#DCD8F8', '#14103A', true],
  ['cv-es', 'CV en español', 'Español', '#DCD8F8', '#14103A', true],
]

export const headings = [['products', 'Products'], ['stack', 'Stack'], ['experience', 'Experience'], ['cv', 'Download my CV']]
