// ═══════════════════════════════════════════════════════════════
//  WHATSAPP UTILITY
//  Todos los botones de la web usan esta función
// ═══════════════════════════════════════════════════════════════

import { business } from '@/data/business.config'

/**
 * Crea un link de WhatsApp listo para usar
 * @param message - Mensaje personalizado (opcional, usa el default del config)
 * @param phone   - Número (opcional, usa el del config)
 */
export function createWhatsAppLink(
  message?: string,
  phone?: string
): string {
  const number  = phone   ?? business.whatsappNumber
  const text    = message ?? business.whatsappMessage
  const encoded = encodeURIComponent(text)
  return `https://wa.me/${number}?text=${encoded}`
}

/**
 * Crea un mensaje de carrito para WhatsApp
 */
export interface CartItem {
  name: string
  quantity: number
  price: number
}

export function createCartWhatsAppLink(items: CartItem[]): string {
  const lines = items.map(
    (item) => `• ${item.name} x${item.quantity} — $${(item.price * item.quantity).toLocaleString('es-CL')}`
  )
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)

  const message = [
    `Hola! Me gustaría hacer el siguiente pedido 🌿`,
    '',
    ...lines,
    '',
    `*Total: $${subtotal.toLocaleString('es-CL')}*`,
    '',
    '¿Cómo coordino el despacho?',
  ].join('\n')

  return createWhatsAppLink(message)
}
