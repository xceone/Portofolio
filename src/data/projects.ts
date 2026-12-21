import humidity from '@/assets/projects/humidity.webp'
import canteen from '@/assets/projects/canteen.webp'
import monorail from '@/assets/projects/monorail.webp'
import dss from '@/assets/projects/weights.svg'
import similarity from '@/assets/projects/comparison.svg'
import portfolio from '@/assets/projects/site.webp'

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

const records: Project[] = [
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
        'A humidity sensor, an ESP32 board and a browser window. The dashboard shows the current reading alongside changes over time.',
      problem:
        'A single reading tells me how humid the room is. It leaves out how quickly the air is changing and whether the change is unusual.',
      solution:
        'The ESP32 sends readings to Node-RED over the network. Pairing a gauge with a time series makes both questions easy to check from a browser.',
      role: [
        'Hardware wiring & sensor setup',
        'Microcontroller firmware',
        'Node-RED flow & dashboard',
        `Role details — ${TODO}`,
      ],
      process: [
        {
          title: 'Prototype the circuit',
          body: 'Connect the humidity sensor to the ESP32 and verify readings over serial.',
        },
        { title: 'Transmit the data', body: 'Send readings from the board to Node-RED over the network.' },
        {
          title: 'Design the dashboard',
          body: 'Build the Node-RED dashboard views that display current values and trends.',
        },
      ],
      challenges: [TODO],
      lessons: [TODO],
      result: 'Add final screenshots, a short demo video, or a description of the finished build here once confirmed.',
    },
  },
  {
    slug: 'school-canteen-tycoon',
    title: 'School Canteen Tycoon',
    summary:
      'A Roblox simulation game featuring a school environment, interactive gameplay, and multiplayer management systems.',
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
        'A new player can walk into a canteen that other players are already running. How can the room help them work out where to go and what to do?',
      solution:
        'I used the layout of a familiar school canteen as the starting point for the level. Lua scripts connect the interactions in the room to a management system that multiple players can use together.',
      role: ['Game & level design', 'Lua scripting', 'Environment building', `Role details — ${TODO}`],
      process: [
        { title: 'World blockout', body: 'Lay out the school and canteen spaces to establish scale and flow.' },
        { title: 'Core gameplay', body: 'Script the interactive systems that make up the management loop.' },
        {
          title: 'Multiplayer systems',
          body: 'Handle shared state so multiple players can manage the canteen together.',
        },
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
        'A modular train for game environments, modeled in Blender. Bright strips of light trace the edges of the carriages against a dark city.',
      problem:
        'Environment artists need vehicles and props that can be reused and recombined across scenes without rebuilding them from scratch.',
      solution:
        'I split the train into sections that fit together. An artist can change the length of the train and reuse its parts across different scenes.',
      role: ['Concept & visual direction', 'Hard-surface modeling', 'Materials & lighting', `Role details — ${TODO}`],
      process: [
        {
          title: 'Reference & concept',
          body: 'Study the profiles of transit vehicles and the way illuminated edges stand out in a city at night.',
        },
        { title: 'Modular modeling', body: 'Model the train in reusable sections designed to snap together.' },
        {
          title: 'Shading & presentation',
          body: 'Apply materials and emissive details, then render presentation shots.',
        },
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
    imageAlt: 'Illustration of four columns of stacked blocks arranged by rank',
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
    imageAlt: 'Ink illustration linking corresponding passages in two documents',
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      overview:
        'A Python project that measures how similar documents are to each other using natural language processing techniques.',
      problem:
        'A reader can spot overlap in two short texts. Comparing many pairs by hand makes it hard to apply the same standard each time.',
      solution:
        'The Python pipeline cleans each text and converts it into a numerical representation. Each pair then receives a similarity score.',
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
    summary: 'The design and development of this portfolio, including its interactive glass and metal sculpture.',
    categories: ['web'],
    status: 'in-progress',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js'],
    image: portfolio,
    imageAlt: 'The portfolio home page with its interactive trefoil sculpture',
    liveUrl: null,
    githubUrl: null,
    caseStudy: {
      overview:
        'This portfolio brings my work in web development, 3D modeling, games and electronics into one collection.',
      problem:
        'A train render needs space for the silhouette. A decision algorithm needs a clear explanation. The challenge was giving each project the right introduction.',
      solution:
        'The gallery opens with the monorail at cinematic scale. Switching to the index makes all six projects easy to compare. The sculpture and the desk illustration share a trefoil motif.',
      role: ['Design', 'Front-end development', '3D scene'],
      process: [
        {
          title: 'Identity & system',
          body: 'Define tokens for color, type, spacing and motion before building pages.',
        },
        {
          title: 'Components',
          body: 'Pair a gallery and a compact project index with case studies, keyboard controls and an image viewer.',
        },
        {
          title: 'Interaction & 3D',
          body: 'Model a continuous trefoil in Three.js and render a matching WebP image for mobile.',
        },
      ],
      challenges: [TODO],
      lessons: [TODO],
      result:
        'The hero responds to pointer movement and keyboard input. A still render keeps the same silhouette on smaller screens.',
    },
  },
]

// Curatorial order is shared by the collection, project numbering and next links.
export const projects = [records[2], records[1], records[0], records[3], records[4], records[5]]
