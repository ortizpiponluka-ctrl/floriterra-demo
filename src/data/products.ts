// ═══════════════════════════════════════════════════════════════
//  PRODUCTOS — Edita esta lista para cada cliente
//  Agrega, elimina o modifica productos sin tocar componentes
// ═══════════════════════════════════════════════════════════════

export interface Product {
  id: string
  name: string
  category: string
  description: string
  price: number
  image: string
  badge?: string | null  // 'Nuevo' | 'Popular' | 'Oferta' | 'Agotado' | null
  whatsappMessage: string
  featured: boolean
  available: boolean
}

export const products: Product[] = [
  {
    id: 'monstera-deliciosa',
    name: 'Monstera Deliciosa',
    category: 'Interior',
    description: 'La planta tropical más icónica. Sus grandes hojas perforadas traen vida y textura a cualquier espacio interior.',
    price: 28900,
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80',
    badge: 'Popular',
    whatsappMessage: 'Hola, me interesa la Monstera Deliciosa. ¿Está disponible?',
    featured: true,
    available: true,
  },
  {
    id: 'pilea-peperomioides',
    name: 'Pilea Peperomioides',
    category: 'Interior',
    description: 'Conocida como "planta china del dinero". Perfecta para escritorios y mesas. Muy fácil de mantener.',
    price: 14900,
    image: 'https://images.unsplash.com/photo-1599598425947-5202edd56bdb?auto=format&fit=crop&w=600&q=80',
    badge: 'Nuevo',
    whatsappMessage: 'Hola, me interesa la Pilea Peperomioides. ¿Está disponible?',
    featured: true,
    available: true,
  },
  {
    id: 'fiddle-leaf-fig',
    name: 'Ficus Lyrata',
    category: 'Interior',
    description: 'El árbol de interior más buscado por diseñadores. Hojas grandes y dramáticas que transforman cualquier rincón.',
    price: 45900,
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80',
    badge: null,
    whatsappMessage: 'Hola, me interesa el Ficus Lyrata. ¿Está disponible?',
    featured: true,
    available: true,
  },
  {
    id: 'sansevieria-trifasciata',
    name: 'Sansevieria',
    category: 'Interior',
    description: 'La planta más resistente del mercado. Purifica el aire, tolera poca luz y necesita muy poca agua.',
    price: 12900,
    image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=600&q=80',
    badge: null,
    whatsappMessage: 'Hola, me interesa la Sansevieria. ¿Está disponible?',
    featured: false,
    available: true,
  },
  {
    id: 'calathea-orbifolia',
    name: 'Calathea Orbifolia',
    category: 'Interior',
    description: 'Sus hojas plateadas con rayas verdes son únicas. Perfecta para ambientes con luz indirecta.',
    price: 22900,
    image: 'https://images.unsplash.com/photo-1550159930-40066082a4fc?auto=format&fit=crop&w=600&q=80',
    badge: 'Nuevo',
    whatsappMessage: 'Hola, me interesa la Calathea Orbifolia. ¿Está disponible?',
    featured: false,
    available: true,
  },
  {
    id: 'echeveria-mix',
    name: 'Mix Suculentas Premium',
    category: 'Suculentas',
    description: 'Set de 3 suculentas seleccionadas por color y forma. Incluye macetas de cerámica artesanal.',
    price: 18900,
    image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=600&q=80',
    badge: 'Oferta',
    whatsappMessage: 'Hola, me interesa el Mix de Suculentas Premium. ¿Está disponible?',
    featured: true,
    available: true,
  },
  {
    id: 'pothos-golden',
    name: 'Pothos Dorado',
    category: 'Interior',
    description: 'Enredadera colgante ideal para estantes y baldas. Purifica el aire y crece en casi cualquier condición.',
    price: 9900,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80',
    badge: null,
    whatsappMessage: 'Hola, me interesa el Pothos Dorado. ¿Está disponible?',
    featured: false,
    available: true,
  },
  {
    id: 'olive-tree',
    name: 'Olivo en Maceta',
    category: 'Exterior',
    description: 'El árbol mediterráneo por excelencia. Perfecto para terrazas y balcones. Aporta elegancia atemporal.',
    price: 89900,
    image: 'https://images.unsplash.com/photo-1474377207190-a7d8b3334068?auto=format&fit=crop&w=600&q=80',
    badge: 'Popular',
    whatsappMessage: 'Hola, me interesa el Olivo en Maceta. ¿Está disponible?',
    featured: true,
    available: true,
  },
]

// Categorías únicas para el filtro
export const categories = ['Todos', ...Array.from(new Set(products.map(p => p.category)))]
