'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { galleryImages } from '@/data/gallery'

export default function Gallery() {
  return (
    <section id="galeria" className="py-20 md:py-28 px-6 md:px-12 lg:px-16" style={{ background: 'var(--cream)' }}>
      <div className="mx-auto" style={{ maxWidth: 'var(--max-w)' }}>

        {/* Header */}
        <div className="mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-label"
          >
            Galería
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="section-title"
          >
            Nuestro <em>espacio</em>
          </motion.h2>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((img, i) => {
            const isWide = img.size === 'wide'
            const isTall = img.size === 'tall'

            return (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className={`relative overflow-hidden rounded-sm group ${
                  isWide ? 'col-span-2' : isTall ? 'row-span-2' : ''
                }`}
                style={{ aspectRatio: isTall ? '4/7' : isWide ? '16/7' : '4/5' }}
              >
                <Image
                  src={img.image}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-[var(--color-primary)]/0 group-hover:bg-[var(--color-primary)]/20 transition-all duration-500" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
