// ═══════════════════════════════════════════════════════════════
//  TESTIMONIOS — Edita para cada cliente
// ═══════════════════════════════════════════════════════════════

export interface Testimonial {
  id: string
  name: string
  location: string
  rating: number   // 1–5
  text: string
  avatar?: string  // null = iniciales
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Valentina Morales',
    location: 'Las Condes',
    rating: 5,
    text: 'Compré tres plantas para mi departamento y llegaron perfectas, con un embalaje increíble. El asesoramiento fue excelente. Sin duda el mejor vivero de Santiago.',
  },
  {
    id: 't2',
    name: 'Sebastián Riquelme',
    location: 'Providencia',
    rating: 5,
    text: 'Mi Monstera llegó en perfectas condiciones. El servicio al cliente es impecable, respondieron todas mis dudas por WhatsApp en minutos. Muy recomendados.',
  },
  {
    id: 't3',
    name: 'Camila Vargas',
    location: 'Ñuñoa',
    rating: 5,
    text: 'Pedí un mix de suculentas para regalo y superó todas las expectativas. Las macetas son preciosas y las plantas llegaron muy sanas. Volvería a comprar sin duda.',
  },
  {
    id: 't4',
    name: 'Diego Fuentes',
    location: 'Vitacura',
    rating: 5,
    text: 'Transformé mi terraza gracias a su asesoría personalizada. El equipo conoce muy bien cada especie y te ayudan a elegir lo mejor según tu espacio y luz.',
  },
]
