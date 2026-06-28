'use client'

import { motion } from 'framer-motion'
import { testimonials } from '@/data/testimonials'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 mb-4">
      {[1, 2, 3, 4, 5].map(n => (
        <span key={n} className={n <= rating ? 'star-filled' : 'star-empty'}>★</span>
      ))}
    </div>
  )
}

function Avatar({ name }: { name: string }) {
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  return (
    <div
      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium text-[var(--cream)] shrink-0"
      style={{ background: 'var(--color-secondary)' }}
    >
      {initials}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-12 lg:px-16" style={{ background: 'var(--mist)' }}>
      <div className="mx-auto" style={{ maxWidth: 'var(--max-w)' }}>

        {/* Header */}
        <div className="mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-label"
          >
            Testimonios
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="section-title"
          >
            Lo que dicen <em>nuestros clientes</em>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white p-6 flex flex-col"
            >
              <Stars rating={t.rating} />
              <p className="text-sm leading-relaxed flex-1 mb-6" style={{ color: 'var(--sage)' }}>
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[var(--mist)]">
                <Avatar name={t.name} />
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--earth)' }}>{t.name}</p>
                  <p className="text-xs" style={{ color: 'var(--sage)' }}>{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
