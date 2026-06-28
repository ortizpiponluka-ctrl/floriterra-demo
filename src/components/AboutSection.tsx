'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { business } from '@/data/business.config'
import { createWhatsAppLink } from '@/lib/whatsapp'

export default function AboutSection() {
  return (
    <section id="nosotros" className="py-20 md:py-28 px-6 md:px-12 lg:px-16" style={{ background: 'var(--mist)' }}>
      <div className="mx-auto" style={{ maxWidth: 'var(--max-w)' }}>
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[4/5] rounded-sm overflow-hidden"
          >
            <Image
              src={business.aboutImage}
              alt={business.aboutImageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">Nosotros</span>
            <h2 className="section-title mb-6">
              {business.aboutTitle}
              <br />
              <em>{business.aboutTitleItalic}</em>
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: 'var(--sage)' }}>
              {business.aboutText1}
            </p>
            <p className="text-base leading-relaxed mb-10" style={{ color: 'var(--sage)' }}>
              {business.aboutText2}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-10 pt-8 border-t border-[var(--earth)]/10">
              {business.stats.map(stat => (
                <div key={stat.label}>
                  <div className="font-display text-3xl font-light mb-1" style={{ color: 'var(--color-primary)' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs tracking-[0.12em] uppercase" style={{ color: 'var(--sage)' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <a
              href={createWhatsAppLink()}
              target="_blank"
              rel="noopener"
              className="btn btn-dark"
            >
              Contactar ahora
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
