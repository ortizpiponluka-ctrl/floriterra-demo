// ═══════════════════════════════════════════════════════════════
//  BUSINESS CONFIG — Cambia esto para personalizar cada cliente
//  Tiempo estimado de cambio completo: < 5 minutos
// ═══════════════════════════════════════════════════════════════

export const business = {
  // ── Identidad ──────────────────────────────────────────────
  businessName: 'Floriterra',
  slogan: 'Cultivamos naturaleza para cada espacio',
  tagline: 'Cultivamos plantas únicas con atención personalizada.',

  // ── Hero ───────────────────────────────────────────────────
  heroTitle: 'La naturaleza transforma ',
  heroTitleItalic: 'cada espacio',
  heroSubtitle:
    'En Floriterra cultivamos plantas de interior, exterior y especies ornamentales para transformar tus espacios con naturaleza.',
  heroCTA: 'Ver catálogo',
  heroWhatsAppCTA: 'Consultar por WhatsApp',

  // ── Contacto ───────────────────────────────────────────────
  whatsappNumber: '56332272771',               // SIN + ni espacios
  whatsappMessage: 'Hola Floriterra, vi su página y me gustaría consultar por plantas disponibles.🌿',
  email: 'floriterra@floriterra.cl',
  address: 'Ruta 5 Norte km 107, Hijuelas, Valparaíso, Chile',
  openingHours: 'Lunes a sábado · Consultar disponibilidad',
  mapUrl: 'https://maps.google.com/?q=Av+Las+Flores+1234+Providencia+Santiago',

  // ── Redes Sociales ─────────────────────────────────────────
  instagramUrl: 'https://instagram.com/verdeprofundo',
  facebookUrl: 'https://facebook.com/verdeprofundo',

  // ── Colores (CSS custom properties) ───────────────────────
  // Cambia estos valores para cambiar TODO el color de la web
  primaryColor: '#1F3A2E',    // color principal (forest green)
  secondaryColor: '#6F8F5F',  // color secundario (mid green)
  accentColor: '#D8C7A3',     // color acento (beige)

  // ── Imágenes ───────────────────────────────────────────────
  logoPath: null,          // null = muestra businessName
  heroImage: '/images/hero.jpg',
  heroImageAlt: 'Jardín con plantas verdes exuberantes',

  // ── About Section ──────────────────────────────────────────
  aboutTitle: 'Un vivero pensado',
  aboutTitleItalic: 'para llenar de verde tus espacios.',
  aboutText1:
    'Floriterra es un vivero ubicado en Hijuelas, dedicado al cultivo y selección de plantas para hogares, jardines y proyectos verdes.',
  aboutText2:
  'Nuestro objetivo es acercar la naturaleza a cada hogar con plantas de calidad, atención cercana y una experiencia simple para elegir la especie ideal.',
  aboutImage: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=900&q=80',
  aboutImageAlt: 'Detalle de planta en vivero',

  // Stats about section
  stats: [
    { value: '2.400+', label: 'Clientes felices' },
    { value: '180+',   label: 'Especies disponibles' },
    { value: '15',     label: 'Años de experiencia' },
    { value: '4.9★',  label: 'Valoración promedio' },
  ],

  // ── Features (íconos y beneficios) ─────────────────────────
  features: [
    {
      icon: '🌱',
      title: 'Plantas Sanas',
      description: 'Cada planta es revisada y certificada antes de llegar a tus manos.',
    },
    {
      icon: '🚚',
      title: 'Despacho a Domicilio',
      description: 'Entregamos en todo Santiago con embalaje especial para plantas.',
    },
    {
      icon: '💬',
      title: 'Asesoría Experta',
      description: 'Nuestros horticultores te guían en la elección y cuidado de tus plantas.',
    },
    {
      icon: '♻️',
      title: 'Compromiso Verde',
      description: 'Usamos packaging 100% biodegradable y prácticas sostenibles.',
    },
  ],

  // ── SEO ────────────────────────────────────────────────────
  seoTitle: 'Floriterra | Vivero en Hijuelas, Valparaíso',
  seoDescription:
    'Vivero Floriterra en Hijuelas. Plantas de interior, exterior y especies ornamentales para hogares, jardines y proyectos verdes.',
  seoKeywords: 'vivero, plantas, Santiago, plantas interior, plantas exterior, cactus, suculentas',

  // ── Footer ─────────────────────────────────────────────────
  footerText: '© 2025 Verde Profundo. Todos los derechos reservados.',
  footerTagline:
    'Acercamos la naturaleza a tu hogar con plantas únicas, salud garantizada y atención personalizada.',

  // ── Navbar links ───────────────────────────────────────────
  navLinks: [
    { label: 'Catálogo',  href: '#catalogo' },
    { label: 'Nosotros',  href: '#nosotros' },
    { label: 'Galería',   href: '#galeria'  },
    { label: 'Contacto',  href: '#contacto' },
  ],

  // ── Footer links columns ───────────────────────────────────
  footerColumns: [
    {
      title: 'Navegación',
      links: [
        { label: 'Catálogo',  href: '#catalogo' },
        { label: 'Nosotros',  href: '#nosotros' },
        { label: 'Galería',   href: '#galeria'  },
        { label: 'Contacto',  href: '#contacto' },
      ],
    },
    {
      title: 'Categorías',
      links: [
        { label: 'Interior',   href: '#catalogo' },
        { label: 'Exterior',   href: '#catalogo' },
        { label: 'Suculentas', href: '#catalogo' },
        { label: 'Árboles',    href: '#catalogo' },
      ],
    },
    {
      title: 'Información',
      links: [
        { label: 'Cómo comprar', href: '#contacto' },
        { label: 'Despachos',    href: '#contacto' },
        { label: 'Cuidados',     href: '#contacto' },
        { label: 'FAQ',          href: '#contacto' },
      ],
    },
  ],
} as const

export type BusinessConfig = typeof business
