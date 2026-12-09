export type Vec3 = [number, number, number]

export type Stop = {
  id: string
  label: [string, string]
  pos: Vec3
  look: Vec3
  side: 'center' | 'left' | 'right'
}

// Camera stops, in scroll order.
export const STOPS: Stop[] = [
  {
    id: 'hero',
    label: ['Entrée', 'Entrance'],
    pos: [1.6, 3.5, 8.2],
    look: [0, 1.45, -2.6],
    side: 'center',
  },
  {
    id: 'projects',
    label: ['Écran', 'Screen'],
    pos: [0.75, 1.95, 1.4],
    look: [0.75, 1.55, -3.1],
    side: 'right',
  },
  {
    id: 'experience',
    label: ['Étagère', 'Shelf'],
    pos: [-1.4, 2.0, 1.6],
    look: [-4.9, 1.58, -1.4],
    side: 'right',
  },
  {
    id: 'about',
    label: ['Bureau', 'Desk'],
    pos: [-0.3, 1.8, 1.1],
    look: [-1.5, 1.3, -2.9],
    side: 'right',
  },
  {
    id: 'contact',
    label: ['Téléphone', 'Phone'],
    pos: [2.15, 1.8, 1.2],
    look: [2.9, 0.72, -1.4],
    side: 'left',
  },
]

// Shared scroll value. Written by the DOM, read by useFrame. No re-render.
export const scrollP = { value: 0 }

export const smoothstep = (t: number) => {
  const x = Math.max(0, Math.min(1, t))
  return x * x * (3 - 2 * x)
}
