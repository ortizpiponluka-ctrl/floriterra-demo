'use client'

import { motion } from 'framer-motion'
import { business } from '@/data/business.config'

export default function Features() {
  return (
    <section
      className="py-16"
      style={{ background: 'var(--color-primary)' }}
      aria-label="Características"
    >
      <div
        className="mx-auto grid grid-cols-2 md:grid-cols-4"
        style={{ maxWidth: 'var(--max-w)' }}
      >
        {business.features.map((feat, i) => (
          <motion.div
            key={feat.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="px-8 py-10 border-r border-[var(--cream)]/10 last:border-r-0
              [&:nth-child(2)]:border-r-0 md:[&:nth-child(2)]:border-r
              border-b md:border-b-0
              [&:nth-child(n+3)]:border-b-0"
          >
            <span className="text-3xl mb-4 block">{feat.icon}</span>
            <h3
              className="font-display text-xl font-light mb-2 leading-tight"
              style={{ color: 'var(--cream)' }}
            >
              {feat.title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(247,244,238,0.6)' }}>
              {feat.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
