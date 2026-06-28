'use client'

import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '@/store/cartStore'
import { createCartWhatsAppLink } from '@/lib/whatsapp'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalItems, totalPrice } = useCartStore()

  const handleCheckout = () => {
    if (items.length === 0) return
    const link = createCartWhatsAppLink(
      items.map(i => ({ name: i.product.name, quantity: i.quantity, price: i.product.price }))
    )
    window.open(link, '_blank')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/40 z-[300]"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-0 top-0 bottom-0 z-[310] w-full max-w-md flex flex-col"
            style={{ background: 'var(--cream)' }}
            aria-label="Carrito de compras"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor: 'var(--mist)' }}>
              <h2 className="font-display text-2xl font-light" style={{ color: 'var(--earth)' }}>
                Carrito
                {totalItems() > 0 && (
                  <span className="ml-2 text-lg font-body font-normal" style={{ color: 'var(--sage)' }}>
                    ({totalItems()})
                  </span>
                )}
              </h2>
              <button
                onClick={closeCart}
                className="p-2 transition-opacity hover:opacity-60"
                style={{ color: 'var(--earth)' }}
                aria-label="Cerrar carrito"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto cart-items px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 py-16">
                  <span className="text-5xl">🛒</span>
                  <p className="font-display text-xl font-light" style={{ color: 'var(--sage)' }}>
                    Tu carrito está vacío
                  </p>
                  <button
                    onClick={closeCart}
                    className="btn btn-outline mt-2"
                  >
                    Ver catálogo
                  </button>
                </div>
              ) : (
                <div className="space-y-1">
                  <AnimatePresence>
                    {items.map(item => (
                      <motion.div
                        key={item.product.id}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-4 py-5 border-b"
                        style={{ borderColor: 'var(--mist)' }}
                      >
                        {/* Image */}
                        <div className="relative w-20 h-24 shrink-0 overflow-hidden rounded-sm" style={{ background: 'var(--mist)' }}>
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <p className="text-[0.7rem] tracking-[0.12em] uppercase mb-1" style={{ color: 'var(--sage)' }}>
                            {item.product.category}
                          </p>
                          <h4 className="font-display text-lg font-light leading-tight mb-3" style={{ color: 'var(--earth)' }}>
                            {item.product.name}
                          </h4>

                          <div className="flex items-center justify-between">
                            {/* Quantity controls */}
                            <div className="flex items-center border rounded-sm" style={{ borderColor: 'var(--mist)' }}>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                className="w-8 h-8 flex items-center justify-center text-lg transition-colors hover:bg-[var(--mist)]"
                                style={{ color: 'var(--earth)' }}
                                aria-label="Reducir cantidad"
                              >
                                −
                              </button>
                              <span className="w-8 text-center text-sm" style={{ color: 'var(--earth)' }}>
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                className="w-8 h-8 flex items-center justify-center text-lg transition-colors hover:bg-[var(--mist)]"
                                style={{ color: 'var(--earth)' }}
                                aria-label="Aumentar cantidad"
                              >
                                +
                              </button>
                            </div>

                            <div className="flex items-center gap-3">
                              <span className="font-display text-lg" style={{ color: 'var(--earth)' }}>
                                ${(item.product.price * item.quantity).toLocaleString('es-CL')}
                              </span>
                              <button
                                onClick={() => removeItem(item.product.id)}
                                className="p-1 transition-opacity hover:opacity-60"
                                style={{ color: 'var(--sage)' }}
                                aria-label="Eliminar producto"
                              >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                  <path d="M18 6L6 18M6 6l12 12"/>
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-6 border-t" style={{ borderColor: 'var(--mist)' }}>
                {/* Subtotal */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm" style={{ color: 'var(--sage)' }}>Subtotal</span>
                  <span className="font-display text-2xl font-light" style={{ color: 'var(--earth)' }}>
                    ${totalPrice().toLocaleString('es-CL')}
                  </span>
                </div>
                <p className="text-xs mb-6" style={{ color: 'var(--sage)' }}>
                  Despacho se coordina por WhatsApp
                </p>

                {/* CTA */}
                <button
                  onClick={handleCheckout}
                  className="btn w-full justify-center gap-3 mb-3"
                  style={{ background: '#25D366', color: '#fff' }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Finalizar por WhatsApp
                </button>
                <button
                  onClick={closeCart}
                  className="w-full text-center text-sm py-2 transition-opacity hover:opacity-60"
                  style={{ color: 'var(--sage)' }}
                >
                  Seguir comprando
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
