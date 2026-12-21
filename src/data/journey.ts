export type JourneyType = 'education' | 'organization' | 'project' | 'internship' | 'certification' | 'milestone'

export type JourneyItem = {
  date: string
  type: JourneyType
  title: string
  org: string
  description: string
  tech: string[]
  /** Marks entries that still need real details. */
  placeholder?: boolean
}

export const journeyTypeLabel: Record<JourneyType, string> = {
  education: 'Education',
  organization: 'Organization',
  project: 'Personal project',
  internship: 'Internship',
  certification: 'Certification',
  milestone: 'Learning milestone',
}

// Most recent first. Replace the placeholders with your real history.
export const journey: JourneyItem[] = [
  {
    date: '20XX — Present',
    type: 'education',
    title: 'Bachelor of Computer Science',
    org: 'University name — replace',
    description:
      'Studying the foundations of computer science — algorithms, data structures, databases and software engineering — alongside self-directed creative work.',
    tech: ['Algorithms', 'Databases', 'Software Engineering'],
    placeholder: true,
  },
  {
    date: '20XX',
    type: 'internship',
    title: 'Internship role — replace',
    org: 'Company name — replace',
    description:
      'Reserved for internship experience. Add the team, the role, and what you worked on — or remove this entry for now.',
    tech: ['Add technologies'],
    placeholder: true,
  },
  {
    date: '20XX',
    type: 'organization',
    title: 'Member — student community',
    org: 'Organization name — replace',
    description:
      'Placeholder for an organization or community role. Describe your involvement, events, or responsibilities.',
    tech: ['Collaboration'],
    placeholder: true,
  },
  {
    date: '20XX',
    type: 'project',
    title: 'School Canteen Tycoon',
    org: 'Personal project · Roblox Studio',
    description:
      'I started with the canteen layout, then scripted the management loop in Lua. The multiplayer part meant deciding which actions change the room for everyone.',
    tech: ['Roblox Studio', 'Lua'],
  },
  {
    date: '20XX',
    type: 'milestone',
    title: 'Modular hard-surface modeling',
    org: 'Learning milestone · Blender',
    description:
      'For Cyberpunk Monorail, I broke the train into reusable sections. The interesting question was where to put each seam so the pieces would still read as one vehicle.',
    tech: ['Blender'],
  },
  {
    date: '20XX',
    type: 'project',
    title: 'Smart Humidity Dashboard',
    org: 'Personal project · IoT',
    description:
      'I connected a humidity sensor to an ESP32. The gauge tells me what’s happening now. A line chart in Node-RED tells me whether the room has been getting more humid.',
    tech: ['ESP32', 'Node-RED'],
  },
  {
    date: '20XX',
    type: 'certification',
    title: 'Certification name — replace',
    org: 'Issuing organization — replace',
    description: 'Add certifications as you earn them. Previews live in the gallery below.',
    tech: ['Add skills'],
    placeholder: true,
  },
]

export type Certificate = {
  id: string
  title: string
  issuer: string
  date: string
  credentialUrl: string | null
  image: string | null
  hue: 'violet' | 'cyan' | 'mono' | 'warm'
}

export const certificates: Certificate[] = [
  {
    id: 'c1',
    title: 'Certificate title — replace',
    issuer: 'Issuer',
    date: '20XX',
    credentialUrl: null,
    image: null,
    hue: 'violet',
  },
  {
    id: 'c2',
    title: 'Certificate title — replace',
    issuer: 'Issuer',
    date: '20XX',
    credentialUrl: null,
    image: null,
    hue: 'cyan',
  },
  {
    id: 'c3',
    title: 'Certificate title — replace',
    issuer: 'Issuer',
    date: '20XX',
    credentialUrl: null,
    image: null,
    hue: 'mono',
  },
  {
    id: 'c4',
    title: 'Certificate title — replace',
    issuer: 'Issuer',
    date: '20XX',
    credentialUrl: null,
    image: null,
    hue: 'warm',
  },
]
