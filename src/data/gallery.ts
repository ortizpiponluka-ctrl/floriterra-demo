// ═══════════════════════════════════════════════════════════════
//  GALERÍA — Edita para cada cliente
//  size: 'normal' | 'tall' | 'wide'
// ═══════════════════════════════════════════════════════════════

export interface GalleryImage {
  id: string
  image: string
  alt: string
  size: 'normal' | 'tall' | 'wide'
}

export const galleryImages: GalleryImage[] = [
  {
    id: 'g1',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80',
    alt: 'Interior con plantas tropicales',
    size: 'tall',
  },
  {
    id: 'g2',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80',
    alt: 'Jardín del vivero al amanecer',
    size: 'normal',
  },
  {
    id: 'g3',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80',
    alt: 'Colección de plantas de interior',
    size: 'normal',
  },
  {
    id: 'g4',
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=800&q=80',
    alt: 'Suculentas en macetas artesanales',
    size: 'wide',
  },
  {
    id: 'g5',
    image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=800&q=80',
    alt: 'Detalles de hojas tropicales',
    size: 'normal',
  },
]
