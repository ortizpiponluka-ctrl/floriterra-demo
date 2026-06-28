'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { business } from '@/data/business.config'
import { createWhatsAppLink } from '@/lib/whatsapp'
import { useCartStore } from '@/store/cartStore'

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const totalItems = useCartStore(s => s.totalItems)
  const toggleCart = useCartStore(s => s.toggleCart)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const navBase = `fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-500`
  const navStyle = scrolled
    ? 'bg-[var(--cream)]/92 backdrop-blur-md border-b border-[var(--color-accent)]/20 shadow-sm'
    : ''

  const linkColor = scrolled ? 'text-[var(--earth)]' : 'text-[var(--cream)]/80'
  const logoColor = scrolled ? 'text-[var(--color-primary)]' : 'text-[var(--cream)]'

  return (
    <>
      <header>
        <nav
          className={`${navBase} ${navStyle} px-6 md:px-12 lg:px-16`}
          style={{ height: 'var(--nav-h)' }}
          role="navigation"
          aria-label="Navegación principal"
        >
          {/* Logo */}
          <a href="#" className={`font-display text-2xl font-medium tracking-wide transition-colors duration-500 ${logoColor}`}>
            {business.logoPath ? (
              <Image
                src={business.logoPath}
                alt={business.businessName}
                width={140}
                height={40}
                className="object-contain"
                onError={(e) => {
                  // Fallback to text if logo not found
                  const target = e.target as HTMLImageElement
                  target.style.display = 'none'
                }}
              />
            ) : (
              <span>
                {business.businessName.split(' ')[0]}
                <em className="font-light not-italic" style={{ color: scrolled ? 'var(--color-secondary)' : 'var(--color-accent)' }}>
                  {business.businessName.includes(' ') ? ` ${business.businessName.split(' ').slice(1).join(' ')}` : ''}
                </em>
              </span>
            )}
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex gap-8 list-none">
            {business.navLinks.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-[0.8125rem] tracking-[0.12em] uppercase transition-colors duration-300 hover:opacity-100 opacity-80 ${linkColor}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Cart button */}
            <button
              onClick={toggleCart}
              className={`relative p-2 transition-colors ${linkColor}`}
              aria-label="Abrir carrito"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {totalItems() > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] font-medium flex items-center justify-center text-white"
                  style={{ background: 'var(--color-primary)' }}>
                  {totalItems()}
                </span>
              )}
            </button>

            <a
              href={createWhatsAppLink()}
              target="_blank"
              rel="noopener"
              className={`text-[0.8125rem] tracking-[0.12em] uppercase px-5 py-2.5 border rounded-sm transition-all duration-300 ${
                scrolled
                  ? 'border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--cream)]'
                  : 'border-[var(--cream)]/50 text-[var(--cream)] hover:bg-[var(--cream)]/10'
              }`}
            >
              Consultar
            </a>
          </div>

          {/* Mobile: cart + hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleCart}
              className={`relative p-2 transition-colors ${linkColor}`}
              aria-label="Abrir carrito"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {totalItems() > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] font-medium flex items-center justify-center text-white"
                  style={{ background: 'var(--color-primary)' }}>
                  {totalItems()}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              className={`flex flex-col gap-[5px] p-1 ${scrolled ? 'text-[var(--earth)]' : ''}`}
              aria-label="Abrir menú"
            >
              {[0,1,2].map(i => (
                <span key={i} className={`block w-[22px] h-[1.5px] transition-all duration-400 ${scrolled ? 'bg-[var(--earth)]' : 'bg-[var(--cream)]'}`} />
              ))}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/40 z-[140]"
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 w-80 z-[150] flex flex-col pt-20 pb-8 px-8"
              style={{ background: 'var(--color-primary)' }}
              role="dialog"
              aria-modal="true"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-6 right-6 text-[var(--cream)] text-xl p-1"
                aria-label="Cerrar menú"
              >
                ✕
              </button>
              <div className="flex flex-col gap-0">
                {business.navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.07 }}
                    onClick={() => setMobileOpen(false)}
                    className="font-display text-3xl font-light text-[var(--cream)] py-4 border-b border-[var(--cream)]/10"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
              <motion.a
                href={createWhatsAppLink()}
                target="_blank"
                rel="noopener"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => setMobileOpen(false)}
                className="mt-8 btn btn-primary justify-center"
              >
                Consultar por WhatsApp
              </motion.a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
