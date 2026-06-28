import { business } from '@/data/business.config'
import { createWhatsAppLink } from '@/lib/whatsapp'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--earth)', color: 'rgba(247,244,238,0.7)' }}>
      <div
        className="mx-auto px-6 md:px-12 lg:px-16 pt-16 md:pt-20 pb-8"
        style={{ maxWidth: 'var(--max-w)' }}
      >
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[rgba(247,244,238,0.1)]">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <p className="font-display text-2xl font-light mb-4" style={{ color: 'var(--cream)' }}>
              {business.businessName.split(' ')[0]}
              {business.businessName.includes(' ') && (
                <em className="font-light not-italic" style={{ color: 'var(--color-accent)' }}>
                  {' '}{business.businessName.split(' ').slice(1).join(' ')}
                </em>
              )}
            </p>
            <p className="text-sm leading-relaxed mb-6" style={{ maxWidth: 260 }}>
              {business.footerTagline}
            </p>
            {/* Social links */}
            <div className="flex gap-2">
              {business.instagramUrl && (
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full border border-[rgba(247,244,238,0.2)] flex items-center justify-center text-sm transition-all hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)]"
                  style={{ color: 'rgba(247,244,238,0.6)' }}
                >
                  IG
                </a>
              )}
              {business.facebookUrl && (
                <a
                  href={business.facebookUrl}
                  target="_blank"
                  rel="noopener"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full border border-[rgba(247,244,238,0.2)] flex items-center justify-center text-sm transition-all hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)]"
                  style={{ color: 'rgba(247,244,238,0.6)' }}
                >
                  FB
                </a>
              )}
              <a
                href={createWhatsAppLink()}
                target="_blank"
                rel="noopener"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-[rgba(247,244,238,0.2)] flex items-center justify-center text-sm transition-all hover:bg-[#25D366] hover:border-[#25D366]"
                style={{ color: 'rgba(247,244,238,0.6)' }}
              >
                WA
              </a>
            </div>
          </div>

          {/* Link columns */}
          {business.footerColumns.map(col => (
            <div key={col.title}>
              <h4 className="text-[0.75rem] tracking-[0.15em] uppercase mb-5" style={{ color: 'var(--cream)' }}>
                {col.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {col.links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors hover:opacity-100 opacity-55"
                      style={{ color: 'var(--cream)' }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[0.8rem]" style={{ color: 'rgba(247,244,238,0.35)' }}>
            {business.footerText}
          </p>
          <a
            href={createWhatsAppLink()}
            target="_blank"
            rel="noopener"
            className="text-[0.75rem] tracking-[0.1em] uppercase transition-colors"
            style={{ color: 'rgba(247,244,238,0.35)' }}
          >
            Hecho con ♥ por una agencia digital
          </a>
        </div>
      </div>
    </footer>
  )
}
