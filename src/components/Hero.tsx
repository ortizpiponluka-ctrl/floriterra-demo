'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { business } from '@/data/business.config'
import { createWhatsAppLink } from '@/lib/whatsapp'

const fadeUp = (delay = 0) => ({
  initial:   { opacity: 0, y: 20 },
  animate:   { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
})

export default function Hero() {
  return (
    <section
      className="relative flex items-end overflow-hidden"
      style={{ height: '100svh', minHeight: 600 }}
      aria-label="Hero principal"
    >
      {/* Background image */}
      <div className="absolute inset-0" style={{ background: 'var(--color-primary)' }}>
        <Image
          src={business.heroImage}
          alt={business.heroImageAlt}
          fill
          priority
          className="object-cover opacity-65"
          sizes="100vw"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(
              to top,
              color-mix(in srgb, var(--color-primary) 85%, transparent) 0%,
              color-mix(in srgb, var(--color-primary) 30%, transparent) 40%,
              color-mix(in srgb, var(--color-primary) 10%, transparent) 100%
            )`,
          }}
        />
      </div>

      {/* Content */}
      <div
        className="relative z-10 w-full mx-auto px-6 md:px-12 lg:px-16 pb-16 md:pb-20 lg:pb-24"
        style={{ maxWidth: 'var(--max-w)' }}
      >
        <motion.p {...fadeUp(0.2)} className="text-xs tracking-[0.2em] uppercase mb-5" style={{ color: 'var(--color-accent)' }}>
          {business.slogan}
        </motion.p>

        <motion.h1
          {...fadeUp(0.35)}
          className="font-display text-[clamp(2.8rem,6vw,5.5rem)] font-light leading-[1.08] mb-8 max-w-3xl"
          style={{ color: 'var(--cream)' }}
        >
          {business.heroTitle}
          <br />
          <em className="font-light not-italic" style={{ color: 'var(--color-accent)' }}>
            {business.heroTitleItalic}
          </em>
        </motion.h1>

        <motion.p
          {...fadeUp(0.5)}
          className="text-base leading-relaxed max-w-sm mb-10"
          style={{ color: 'rgba(247,244,238,0.75)' }}
        >
          {business.heroSubtitle}
        </motion.p>

        <motion.div {...fadeUp(0.65)} className="flex gap-4 flex-wrap">
          <a href="#catalogo" className="btn btn-primary">
            {business.heroCTA}
          </a>
          <a
            href={createWhatsAppLink()}
            target="_blank"
            rel="noopener"
            className="btn btn-ghost"
          >
            {business.heroWhatsAppCTA}
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 right-10 z-10 flex flex-col items-center gap-2"
        style={{ color: 'rgba(247,244,238,0.4)' }}
        aria-hidden="true"
      >
        <span className="text-[0.6875rem] tracking-[0.15em] uppercase">Explorar</span>
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 1.4, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-px h-12 origin-top"
          style={{ background: 'linear-gradient(to bottom, rgba(247,244,238,0.4), transparent)' }}
        />
      </motion.div>
    </section>
  )
}
