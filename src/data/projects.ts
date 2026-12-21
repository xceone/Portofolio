import humidity from '@/assets/projects/humidity.webp'
import canteen from '@/assets/projects/canteen.webp'
import monorail from '@/assets/projects/monorail.webp'
import dss from '@/assets/projects/dss.webp'
import similarity from '@/assets/projects/similarity.webp'
import portfolio from '@/assets/projects/portfolio.webp'

export type ProjectCategory = 'web' | '3d' | 'game' | 'iot' | 'ai'

/** Use 'tbc' until a status is confirmed — nothing here is assumed. */
export type ProjectStatus = 'tbc' | 'in-progress' | 'completed' | 'concept'

export type Project = {
  slug: string
  title: string
  summary: string
  categories: ProjectCategory[]
  status: ProjectStatus
  tags: string[]
  image: string
  imageAlt: string
  liveUrl: string | null
  githubUrl: string | null
  caseStudy: {
    overview: string
    problem: string
    solution: string
    role: string[]
    process: { title: string; body: string }[]
    challenges: string[]
    lessons: string[]
    result: string
  }
}

export const projectCategories: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web Development' },
  { id: '3d', label: '3D Design' },
  { id: 'game', label: 'Game Development' },
  { id: 'iot', label: 'IoT' },
  { id: 'ai', label: 'Artificial Intelligence' },
]

export const categoryLabel: Record<ProjectCategory, string> = {
  web: 'Web Development',
  '3d': '3D Design',
  game: 'Game Development',
  iot: 'IoT',
  ai: 'Artificial Intelligence',
}

export const statusLabel: Record<ProjectStatus, string> = {
  tbc: 'Status TBC',
  'in-progress': 'In progress',
  completed: 'Completed',
  concept: 'Concept',
}

export const PLACEHOLDER_NOTE = 'Replace with your own notes.'
const TODO = PLACEHOLDER_NOTE

export const projects: Project[] = [
  {
    slug: 'smart-humidity-dashboard',
    title: 'Smart Humidity Dashboard',
    summary: 'An IoT monitoring dashboard using ESP32 and Node-RED to visualize environmental humidity data.',
    categories: ['iot', 'web'],
    status: 'tbc',
    tags: ['ESP32', 'Node-RED', 'Sensors', 'Dashboard'],
    image: humidity,
    imageAlt: 'ESP32 board with a humidity sensor beside a laptop showing humidity charts',
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      overview:
        'A small end-to-end IoT system: an ESP32 microcontroller reads environmental humidity from a sensor and streams the values to a Node-RED flow, where they are visualized on a dashboard.',
      problem:
        'Raw sensor readings on a microcontroller are hard to interpret — there is no history, no visual trend, and no easy way to check conditions from another device.',
      solution:
        'Pair the ESP32 with Node-RED: the board publishes readings over the network and a Node-RED dashboard turns them into gauges and time-series charts that can be opened in a browser.',
      role: ['Hardware wiring & sensor setup', 'Microcontroller firmware', 'Node-RED flow & dashboard', `Role details — ${TODO}`],
      process: [
        { title: 'Prototype the circuit', body: 'Connect the humidity sensor to the ESP32 and verify readings over serial.' },
        { title: 'Transmit the data', body: 'Send readings from the board to Node-RED over the network.' },
        { title: 'Design the dashboard', body: 'Build the Node-RED dashboard views that display current values and trends.' },
      ],
      challenges: [TODO],
      lessons: [TODO],
      result: 'Add final screenshots, a short demo video, or a description of the finished build here once confirmed.',
    },
  },
  {
    slug: 'school-canteen-tycoon',
    title: 'School Canteen Tycoon',
    summary: 'A Roblox simulation game featuring a school environment, interactive gameplay, and multiplayer management systems.',
    categories: ['game'],
    status: 'tbc',
    tags: ['Roblox Studio', 'Lua', 'Game Design', 'Multiplayer'],
    image: canteen,
    imageAlt: 'Isometric render of a stylized blocky school canteen interior',
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      overview:
        'A tycoon-style simulation set inside a school canteen, built in Roblox Studio. Players interact with the environment and manage the canteen together in a multiplayer setting.',
      problem:
        'Tycoon games live or die by their loop — the game needs to feel rewarding to manage while staying readable and fun for players joining the same server.',
      solution:
        'A recognizable school environment combined with interactive gameplay and multiplayer management systems, scripted in Lua inside Roblox Studio.',
      role: ['Game & level design', 'Lua scripting', 'Environment building', `Role details — ${TODO}`],
      process: [
        { title: 'World blockout', body: 'Lay out the school and canteen spaces to establish scale and flow.' },
        { title: 'Core gameplay', body: 'Script the interactive systems that make up the management loop.' },
        { title: 'Multiplayer systems', body: 'Handle shared state so multiple players can manage the canteen together.' },
      ],
      challenges: [TODO],
      lessons: [TODO],
      result: 'Add gameplay captures, a link to the experience, or player-facing details here once confirmed.',
    },
  },
  {
    slug: 'cyberpunk-monorail',
    title: 'Cyberpunk Monorail',
    summary: 'A futuristic modular 3D transportation asset designed in Blender for game environments.',
    categories: ['3d'],
    status: 'tbc',
    tags: ['Blender', 'Hard-surface', 'Modular Assets', 'Game-ready'],
    image: monorail,
    imageAlt: 'Futuristic monorail train with neon light strips on an elevated track',
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      overview:
        'A futuristic monorail designed as a modular transportation asset for game environments, modeled in Blender with a cyberpunk visual language.',
      problem:
        'Environment artists need vehicles and props that can be reused and recombined across scenes without rebuilding them from scratch.',
      solution:
        'A modular approach: separate, combinable parts so the monorail can be assembled in different configurations for different game scenes.',
      role: ['Concept & visual direction', 'Hard-surface modeling', 'Materials & lighting', `Role details — ${TODO}`],
      process: [
        { title: 'Reference & concept', body: 'Collect cyberpunk and transit references to define the shape language.' },
        { title: 'Modular modeling', body: 'Model the train in reusable sections designed to snap together.' },
        { title: 'Shading & presentation', body: 'Apply materials and emissive details, then render presentation shots.' },
      ],
      challenges: [TODO],
      lessons: [TODO],
      result: 'Add turntables, wireframes, or engine screenshots here once confirmed.',
    },
  },
  {
    slug: 'decision-support-system',
    title: 'Decision Support System',
    summary: 'A decision support application using the Fuzzy Simple Additive Weighting method.',
    categories: ['ai'],
    status: 'tbc',
    tags: ['Fuzzy SAW', 'Decision Making', 'Algorithms'],
    image: dss,
    imageAlt: 'Abstract glass panels showing ranked criteria bars and a weighted matrix',
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      overview:
        'An application that helps rank alternatives against multiple criteria using the Fuzzy Simple Additive Weighting (Fuzzy SAW) method.',
      problem:
        'Choosing between options with several competing criteria is subjective and hard to justify, especially when some criteria are vague rather than precise numbers.',
      solution:
        'Fuzzy SAW converts linguistic assessments into fuzzy numbers, normalizes them, applies criterion weights, and produces a ranked list of alternatives.',
      role: ['Method research', 'Application development', `Stack & role details — ${TODO}`],
      process: [
        { title: 'Define criteria', body: 'Identify the criteria, their weights, and the alternatives to evaluate.' },
        { title: 'Fuzzification', body: 'Map linguistic ratings to fuzzy numbers for each criterion.' },
        { title: 'Normalize & rank', body: 'Normalize the decision matrix, apply weights, and compute final scores.' },
      ],
      challenges: [TODO],
      lessons: [TODO],
      result: 'Add screenshots of the application and a description of the case it was applied to once confirmed.',
    },
  },
  {
    slug: 'document-similarity-analysis',
    title: 'Document Similarity Analysis',
    summary: 'A text similarity analysis project using Python and natural language processing techniques.',
    categories: ['ai'],
    status: 'tbc',
    tags: ['Python', 'NLP', 'Text Analysis'],
    image: similarity,
    imageAlt: 'Two stacks of translucent documents connected by glowing threads',
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      overview: 'A Python project that measures how similar documents are to each other using natural language processing techniques.',
      problem: 'Comparing documents by reading them is slow and inconsistent; a repeatable, quantitative measure of similarity is more useful.',
      solution:
        'Pre-process the text, represent each document numerically, and compute a similarity score between document pairs with Python.',
      role: ['Data preparation', 'NLP pipeline', `Method details — ${TODO}`],
      process: [
        { title: 'Pre-processing', body: 'Clean and normalize the raw text before analysis.' },
        { title: 'Representation', body: 'Turn each document into a numerical representation.' },
        { title: 'Similarity scoring', body: 'Compare representations to score how alike documents are.' },
      ],
      challenges: [TODO],
      lessons: [TODO],
      result: 'Add sample outputs, visualizations, or notebook links here once confirmed.',
    },
  },
  {
    slug: 'personal-portfolio',
    title: 'Personal Portfolio',
    summary: 'A modern responsive website showcasing creative and technical projects.',
    categories: ['web'],
    status: 'in-progress',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js'],
    image: portfolio,
    imageAlt: 'Laptop and phone showing a dark portfolio website with a violet crystal',
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      overview:
        'The site you are looking at: a personal portfolio that brings web, 3D, game and IoT work together under one consistent identity.',
      problem:
        'Work spread across different disciplines is hard to present coherently — a generic template makes 3D renders, games and code projects feel disconnected.',
      solution:
        'A custom dark design system, an interactive Three.js hero, a bento-style about section, and case study pages that give each project room to breathe.',
      role: ['Design', 'Front-end development', '3D scene'],
      process: [
        { title: 'Identity & system', body: 'Define tokens for color, type, spacing and motion before building pages.' },
        { title: 'Components', body: 'Build reusable cards, buttons, inputs and modals on top of the tokens.' },
        { title: 'Interaction & 3D', body: 'Add a lightweight React Three Fiber hero with a static mobile fallback.' },
      ],
      challenges: [TODO],
      lessons: [TODO],
      result: 'Live link and launch notes go here once the site is published.',
    },
  },
]
