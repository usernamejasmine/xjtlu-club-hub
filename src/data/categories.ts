import type { Category } from '../types'

export const categories: Category[] = [
  { id: 'creative', name: 'Creative Arts', image: '/images/photography.jpg', description: 'Make things, see differently and share your work with people who care about craft.' },
  { id: 'sports', name: 'Sports & Fitness', image: '/images/swimming.jpg', description: 'Stay active, train together and build a weekly routine that lasts.' },
  { id: 'technology', name: 'Technology', image: '/images/robotics.jpg', description: 'Build, test and discuss the ideas shaping robotics and artificial intelligence.' },
  { id: 'music', name: 'Music & Performance', image: '/images/music.jpg', description: 'Play, sing, jam and perform, whether it is your first chord or your fiftieth gig.' },
  { id: 'culture', name: 'Culture & Community', image: '/images/culture.jpg', description: 'Exchange languages, food and stories with students from many backgrounds.' },
]

export const getCategory = (id: string) => categories.find((c) => c.id === id)
