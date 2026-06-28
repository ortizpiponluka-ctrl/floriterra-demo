'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { products, categories } from '@/data/products'
import ProductCard from './ProductCard'

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState('Todos')

  const filtered = activeCategory === 'Todos'
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <section id="catalogo" className="py-20 md:py-28 px-6 md:px-12 lg:px-16" style={{ background: 'var(--cream)' }}>
      <div className="mx-auto" style={{ maxWidth: 'var(--max-w)' }}>

        {/* Header */}
        <div className="mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-label"
          >
            Catálogo
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="section-title"
          >
            Nuestras <em>plantas</em>
          </motion.h2>
        </div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex gap-2 flex-wrap mb-10"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[0.75rem] tracking-[0.12em] uppercase px-5 py-2.5 rounded-sm border transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[var(--color-primary)] border-[var(--color-primary)] text-[var(--cream)]'
                  : 'border-[var(--mist)] text-[var(--sage)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-[var(--mist)]">
          <AnimatePresence mode="wait">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center" style={{ color: 'var(--sage)' }}>
            <p className="font-display text-2xl font-light">No hay productos en esta categoría</p>
          </div>
        )}
      </div>
    </section>
  )
}
