import type { IconType } from 'react-icons'
import {
  SiArduino,
  SiBlender,
  SiCss,
  SiEspressif,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiLua,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRobloxstudio,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

export type TechCategory = 'frontend' | 'backend' | 'database' | 'tools' | 'other'

export type Tech = {
  id: string
  name: string
  category: TechCategory
  icon: IconType
  /** Brand color. `null` uses the current text color (for black logos). */
  color: string | null
  description: string
}

export const techCategories: { id: TechCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Creative & Tools' },
  { id: 'other', label: 'Other' },
]

// Sample list — edit freely. No proficiency levels are implied.
export const techStack: Tech[] = [
  {
    id: 'html',
    name: 'HTML',
    category: 'frontend',
    icon: SiHtml5,
    color: '#E34F26',
    description: 'Semantic, accessible page structure.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    icon: SiCss,
    color: '#663399',
    description: 'Layout, motion and visual styling.',
  },
  {
    id: 'js',
    name: 'JavaScript',
    category: 'frontend',
    icon: SiJavascript,
    color: '#F7DF1E',
    description: 'The language of the interactive web.',
  },
  {
    id: 'ts',
    name: 'TypeScript',
    category: 'frontend',
    icon: SiTypescript,
    color: '#3178C6',
    description: 'Typed JavaScript for safer, scalable code.',
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    icon: SiReact,
    color: '#61DAFB',
    description: 'Component-driven user interfaces.',
  },
  {
    id: 'next',
    name: 'Next.js',
    category: 'frontend',
    icon: SiNextdotjs,
    color: null,
    description: 'React framework for full-stack web apps.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    icon: SiTailwindcss,
    color: '#06B6D4',
    description: 'Utility-first styling with design tokens.',
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'backend',
    icon: SiPhp,
    color: '#777BB4',
    description: 'Server-side scripting for the web.',
  },
  {
    id: 'laravel',
    name: 'Laravel',
    category: 'backend',
    icon: SiLaravel,
    color: '#FF2D20',
    description: 'Expressive PHP framework for web apps.',
  },
  {
    id: 'node',
    name: 'Node.js',
    category: 'backend',
    icon: SiNodedotjs,
    color: '#5FA04E',
    description: 'JavaScript runtime for servers and tooling.',
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'backend',
    icon: SiExpress,
    color: null,
    description: 'Minimal web framework for Node.js APIs.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database',
    icon: SiMysql,
    color: '#4479A1',
    description: 'Popular open-source relational database.',
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    category: 'database',
    icon: SiPostgresql,
    color: '#4169E1',
    description: 'Advanced open-source relational database.',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'database',
    icon: SiFirebase,
    color: '#FFCA28',
    description: 'Realtime database, auth and hosting.',
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'tools',
    icon: SiFigma,
    color: '#F24E1E',
    description: 'Interface design and prototyping.',
  },
  {
    id: 'blender',
    name: 'Blender',
    category: 'tools',
    icon: SiBlender,
    color: '#E87D0D',
    description: 'Open-source 3D modeling and rendering.',
  },
  {
    id: 'roblox',
    name: 'Roblox Studio',
    category: 'tools',
    icon: SiRobloxstudio,
    color: '#00A2FF',
    description: 'Engine for building Roblox experiences.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    icon: SiGit,
    color: '#F05032',
    description: 'Distributed version control.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    icon: SiGithub,
    color: null,
    description: 'Code hosting and collaboration.',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'tools',
    icon: VscVscode,
    color: '#2F80ED',
    description: 'Everyday code editor.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'other',
    icon: SiPython,
    color: '#3776AB',
    description: 'Scripting, data and NLP experiments.',
  },
  {
    id: 'lua',
    name: 'Lua',
    category: 'other',
    icon: SiLua,
    color: '#7C7CFF',
    description: 'Lightweight scripting, used by Roblox (Luau).',
  },
  {
    id: 'arduino',
    name: 'Arduino',
    category: 'other',
    icon: SiArduino,
    color: '#00979D',
    description: 'Microcontroller prototyping platform.',
  },
  {
    id: 'esp32',
    name: 'ESP32',
    category: 'other',
    icon: SiEspressif,
    color: '#E7352C',
    description: 'Wi-Fi enabled microcontroller for IoT.',
  },
]

export const techById = Object.fromEntries(techStack.map((t) => [t.id, t])) as Record<string, Tech>
