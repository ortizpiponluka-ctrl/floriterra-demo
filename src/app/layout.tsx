import type { Metadata } from 'next'
import '@/styles/globals.css'
import { business } from '@/data/business.config'

export const metadata: Metadata = {
  title: business.seoTitle,
  description: business.seoDescription,
  keywords: business.seoKeywords,
  openGraph: {
    title: business.seoTitle,
    description: business.seoDescription,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: business.seoTitle,
    description: business.seoDescription,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        {/* Dynamic CSS colors from business.config.ts */}
        <style>{`
          :root {
            --color-primary:   ${business.primaryColor};
            --color-secondary: ${business.secondaryColor};
            --color-accent:    ${business.accentColor};
            --font-display: 'Cormorant Garamond', Georgia, serif;
            --font-body: 'Inter', system-ui, sans-serif;
          }
        `}</style>
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
