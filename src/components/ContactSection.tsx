'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { business } from '@/data/business.config'
import { createWhatsAppLink } from '@/lib/whatsapp'

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = `Hola, mi nombre es ${formData.name}.\n\n${formData.message}\n\nEmail: ${formData.email}`
    window.open(createWhatsAppLink(msg), '_blank')
  }

  return (
    <section id="contacto" className="py-20 md:py-28 px-6 md:px-12 lg:px-16" style={{ background: 'var(--cream)' }}>
      <div className="mx-auto" style={{ maxWidth: 'var(--max-w)' }}>

        {/* Header */}
        <div className="mb-12 md:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-label"
          >
            Contacto
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="section-title"
          >
            Hablemos sobre <em>tus plantas</em>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {[
              {
                label: 'WhatsApp',
                value: `+${business.whatsappNumber}`,
                href: createWhatsAppLink(),
              },
              {
                label: 'Email',
                value: business.email,
                href: `mailto:${business.email}`,
              },
              {
                label: 'Dirección',
                value: business.address,
                href: business.mapUrl,
              },
              {
                label: 'Horario',
                value: business.openingHours,
                href: null,
              },
            ].map(item => (
              <div
                key={item.label}
                className="flex gap-4 py-5 border-b"
                style={{ borderColor: 'var(--mist)' }}
              >
                <div className="flex-1">
                  <p className="text-[0.7rem] tracking-[0.12em] uppercase mb-1" style={{ color: 'var(--sage)' }}>
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener"
                      className="text-[0.9375rem] transition-colors hover:opacity-70"
                      style={{ color: 'var(--earth)' }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-[0.9375rem]" style={{ color: 'var(--earth)' }}>
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}

            <div className="mt-8">
              <a
                href={createWhatsAppLink()}
                target="_blank"
                rel="noopener"
                className="btn btn-dark"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Escribir por WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[0.75rem] tracking-[0.12em] uppercase mb-2" style={{ color: 'var(--sage)' }}>
                  Nombre
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                  placeholder="Tu nombre"
                  className="w-full px-4 py-3.5 rounded-sm text-[0.9375rem] outline-none transition-all duration-200
                    border border-transparent focus:border-[var(--sage)] focus:bg-white"
                  style={{ background: 'var(--mist)', color: 'var(--earth)' }}
                />
              </div>
              <div>
                <label className="block text-[0.75rem] tracking-[0.12em] uppercase mb-2" style={{ color: 'var(--sage)' }}>
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                  placeholder="tu@email.com"
                  className="w-full px-4 py-3.5 rounded-sm text-[0.9375rem] outline-none transition-all duration-200
                    border border-transparent focus:border-[var(--sage)] focus:bg-white"
                  style={{ background: 'var(--mist)', color: 'var(--earth)' }}
                />
              </div>
              <div>
                <label className="block text-[0.75rem] tracking-[0.12em] uppercase mb-2" style={{ color: 'var(--sage)' }}>
                  Mensaje
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                  placeholder="¿En qué podemos ayudarte?"
                  className="w-full px-4 py-3.5 rounded-sm text-[0.9375rem] outline-none transition-all duration-200
                    border border-transparent focus:border-[var(--sage)] focus:bg-white resize-y"
                  style={{ background: 'var(--mist)', color: 'var(--earth)', minHeight: 120 }}
                />
              </div>
              <button type="submit" className="btn btn-primary w-full justify-center">
                Enviar por WhatsApp
              </button>
              <p className="text-xs text-center" style={{ color: 'var(--sage)' }}>
                Al enviar, se abrirá WhatsApp con tu mensaje pre-cargado.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
