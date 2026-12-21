export const STOPS = [
  { id: 'hero', label: ['Accueil', 'Home'] },
  { id: 'services', label: ['Services', 'Services'] },
  { id: 'projects', label: ['Projets', 'Work'] },
  { id: 'experience', label: ['Parcours', 'Experience'] },
  { id: 'skills', label: ['Compétences', 'Skills'] },
  { id: 'about', label: ['À propos', 'About'] },
  { id: 'contact', label: ['Contact', 'Contact'] },
] as const

export const scrollP = { value: 0, greeting: 0, breakup: 0 }
export type Vec3 = [number, number, number]
