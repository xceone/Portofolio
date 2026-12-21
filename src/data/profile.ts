/**
 * Personal information — edit everything here.
 * Values marked "replace" are placeholders awaiting real details.
 */
export type SocialKind = 'github' | 'linkedin' | 'instagram' | 'email'

export const profile = {
  name: 'Clarisa',
  initials: 'CL',
  brand: 'Clarisa.',
  roles: ['Computer Science Student', 'Full-Stack Developer', 'Creative Developer', '3D Artist'],
  available: true,
  email: 'clarisa@example.com', // replace
  cvUrl: `${import.meta.env.BASE_URL}clarisa-cv.pdf`, // placeholder file in /public — replace with your CV
  portrait: null as string | null, // e.g. import portrait from '@/assets/portrait.webp'
  location: {
    country: 'Indonesia',
    region: 'City, Indonesia', // replace with your city
    timezone: 'Asia/Jakarta',
    timezoneLabel: 'WIB · UTC+7',
    // Marker position on the map (longitude / latitude)
    lon: 110.4,
    lat: -7.0,
  },
  githubUsername: 'your-username', // replace
  bio: "I'm a Computer Science student who likes building things that live somewhere between code and craft — web apps, small games, 3D assets, and the occasional sensor-powered gadget.",
  education: {
    degree: 'Bachelor of Computer Science',
    school: 'University name — replace',
    period: '20XX — Present',
  },
  interests: ['Blender sculpting', 'Game worlds', 'Interface details', 'Tinkering with hardware'],
  socials: [
    { kind: 'github', label: 'GitHub', href: 'https://github.com/your-username' },
    { kind: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-username' },
    { kind: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/your-username' },
    { kind: 'email', label: 'Email', href: 'mailto:clarisa@example.com' },
  ] satisfies { kind: SocialKind; label: string; href: string }[],
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]
