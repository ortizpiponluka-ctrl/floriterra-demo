'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Product } from '@/data/products'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { useCartStore } from '@/store/cartStore'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [added, setAdded] = useState(false)
  const addItem = useCartStore(s => s.addItem)

  const handleAddToCart = () => {
    if (!product.available) return
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  const badgeColors: Record<string, string> = {
    'Nuevo':    'bg-[var(--color-primary)] text-[var(--cream)]',
    'Popular':  'bg-[var(--color-accent)] text-[var(--earth)]',
    'Oferta':   'bg-[var(--earth)] text-[var(--cream)]',
    'Agotado':  'bg-[var(--sage)] text-[var(--cream)]',
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col bg-white"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--mist)]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-3 left-3 text-[10px] tracking-[0.15em] uppercase px-2.5 py-1 ${badgeColors[product.badge] ?? 'bg-[var(--sage)] text-white'}`}>
            {product.badge}
          </span>
        )}

        {/* Hover overlay with WhatsApp CTA */}
        <div className="absolute inset-0 bg-[var(--color-primary)]/0 group-hover:bg-[var(--color-primary)]/70 transition-all duration-500 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
          <a
            href={createWhatsAppLink(product.whatsappMessage)}
            target="_blank"
            rel="noopener"
            className="btn btn-primary text-xs px-5 py-3 -translate-y-2 group-hover:translate-y-0 transition-transform duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Consultar
          </a>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col flex-1">
        <span className="text-[0.7rem] tracking-[0.15em] uppercase mb-1.5" style={{ color: 'var(--sage)' }}>
          {product.category}
        </span>
        <h3 className="font-display text-xl font-light leading-tight mb-2" style={{ color: 'var(--earth)' }}>
          {product.name}
        </h3>
        <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: 'var(--sage)' }}>
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-[var(--mist)]">
          <span className="font-display text-2xl font-light" style={{ color: 'var(--earth)' }}>
            ${product.price.toLocaleString('es-CL')}
          </span>

          <button
            onClick={handleAddToCart}
            disabled={!product.available}
            className={`text-[0.75rem] tracking-[0.1em] uppercase px-4 py-2.5 rounded-sm border transition-all duration-300 ${
              added
                ? 'bg-[var(--color-secondary)] border-[var(--color-secondary)] text-white'
                : product.available
                ? 'border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--cream)]'
                : 'border-[var(--mist)] text-[var(--sage)] cursor-not-allowed'
            }`}
          >
            {added ? '✓ Agregado' : product.available ? '+ Carrito' : 'Agotado'}
          </button>
        </div>
      </div>
    </motion.article>
  )
}
