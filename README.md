# 🌿 Plantilla Agencia — Sistema de Demos para Viveros

Sistema de plantillas premium para agencias digitales. Permite crear y personalizar demos para clientes en menos de 20 minutos.

---

## ⚡ Inicio Rápido

```bash
npm install
npm run dev
# Abrir http://localhost:3000
```

---

## 📦 Instalación Completa

### Requisitos
- Node.js 18 o superior
- npm o yarn

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Copiar variables de entorno (solo para Shopify futuro)
cp .env.example .env.local

# 3. Ejecutar en desarrollo
npm run dev

# 4. Build de producción
npm run build
npm start
```

---

## 🔧 Cómo Cambiar un Cliente Completo

Todo se controla desde **un solo archivo**:

```
src/data/business.config.ts
```

### Ejemplo: Cambiar de vivero a floristería

```typescript
export const business = {
  businessName: 'Flores de Otoño',
  slogan: 'Floristería Premium · Providencia',
  heroTitle: 'Cada flor cuenta',
  heroTitleItalic: 'su propia historia.',
  whatsappNumber: '56987654321',
  // ... etc
}
```

Al guardar, **TODA la web se actualiza**: Navbar, Hero, Footer, SEO, Contacto, WhatsApp.

---

## 🎨 Cómo Cambiar Colores

En `business.config.ts`, modifica:

```typescript
primaryColor:   '#1C3A2E',  // Color principal (fondos oscuros, botones)
secondaryColor: '#3E6B50',  // Color secundario (etiquetas, íconos)
accentColor:    '#C8B89A',  // Color acento (títulos en hero, highlights)
```

Los colores se aplican automáticamente a **toda la web** via CSS custom properties.

### Paletas de ejemplo por rubro

| Rubro | Primary | Secondary | Accent |
|-------|---------|-----------|--------|
| Vivero | `#1C3A2E` | `#3E6B50` | `#C8B89A` |
| Café | `#2C1810` | `#6B4226` | `#D4A96A` |
| Moda | `#1A1A2E` | `#16213E` | `#E94560` |
| Spa | `#3D405B` | `#81B29A` | `#F2CC8F` |
| Joyería | `#1C1C1E` | `#3A3A3C` | `#D4AF37` |

---

## 🖼️ Cómo Cambiar el Logo

### Opción 1: Imagen
1. Copia tu logo a `public/clients/demo/logo.png`
2. En `business.config.ts`:
```typescript
logoPath: '/clients/demo/logo.png',
```

### Opción 2: Texto (más rápido para demos)
```typescript
logoPath: null,  // o comenta la línea
businessName: 'NombreCliente',  // Se mostrará como texto
```

---

## 📱 Cómo Cambiar WhatsApp

En `business.config.ts`:

```typescript
whatsappNumber: '56912345678',  // SIN + ni espacios
whatsappMessage: 'Hola, me interesa saber más sobre sus servicios',
```

Esto actualiza **todos los botones** de la web: Navbar, Hero, Productos, Contacto, Flotante y Carrito.

---

## 🛍️ Cómo Cambiar Productos

Edita `src/data/products.ts`:

```typescript
export const products: Product[] = [
  {
    id: 'producto-1',           // Único, sin espacios
    name: 'Nombre Producto',
    category: 'Categoría',
    description: 'Descripción breve del producto.',
    price: 29900,               // En pesos CLP (sin puntos)
    image: 'https://...',       // URL de imagen (Unsplash funciona bien)
    badge: 'Nuevo',             // 'Nuevo' | 'Popular' | 'Oferta' | null
    whatsappMessage: 'Hola, me interesa el Producto X',
    featured: true,
    available: true,
  },
  // ... más productos
]
```

### Imágenes de productos
- **Para demos**: Usa Unsplash (`https://images.unsplash.com/photo-...?auto=format&fit=crop&w=600&q=80`)
- **Para producción**: Sube imágenes a `public/clients/demo/` y usa `/clients/demo/producto.jpg`

---

## 📸 Cómo Cambiar la Galería

Edita `src/data/gallery.ts`:

```typescript
export const galleryImages: GalleryImage[] = [
  {
    id: 'g1',
    image: 'https://...',
    alt: 'Descripción de la imagen',
    size: 'tall',    // 'normal' | 'tall' | 'wide'
  },
  // ...
]
```

- `tall`: Ocupa 2 filas de alto (imagen vertical destacada)
- `wide`: Ocupa 2 columnas de ancho (imagen horizontal)
- `normal`: Tamaño estándar

---

## 💬 Cómo Cambiar Testimonios

Edita `src/data/testimonials.ts`:

```typescript
{
  id: 't1',
  name: 'Nombre Cliente',
  location: 'Sector/Ciudad',
  rating: 5,           // 1 a 5 estrellas
  text: 'Texto del testimonio...',
}
```

---

## 🚀 Cómo Subir a Vercel

### Opción 1: CLI (más rápido)
```bash
npm install -g vercel
vercel
# Seguir instrucciones
```

### Opción 2: GitHub + Vercel (recomendado para clientes)
1. Sube el proyecto a GitHub
2. Ve a [vercel.com](https://vercel.com) → Import Project
3. Conecta el repositorio
4. Click Deploy

**La URL quedará lista en ~2 minutos.**

Para dominio personalizado: Vercel → Settings → Domains → Add

---

## 🛒 Cómo Conectar Shopify (futuro)

Cuando el cliente quiera tienda real:

### 1. Crear app Headless en Shopify
- Ve a tu Shopify Admin → Apps → Develop Apps
- Crea nueva app → Configure Storefront API
- Copia el Storefront Access Token

### 2. Agregar variables de entorno
En Vercel → Settings → Environment Variables:
```
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=tu-tienda.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=tu-token
```

### 3. Activar integración
La infraestructura ya está preparada en `src/lib/shopify.ts`.
Solo necesitas reemplazar los hooks de productos en `ProductGrid.tsx` para usar `fetchProducts()` en lugar de los datos locales.

---

## 🏗️ Arquitectura del Proyecto

```
src/
├── app/
│   ├── layout.tsx          → SEO dinámico + fuentes + colores
│   └── page.tsx            → Composición de secciones
├── components/
│   ├── Navbar.tsx          → Navegación + menú mobile
│   ├── Hero.tsx            → Sección principal
│   ├── Features.tsx        → 4 beneficios
│   ├── ProductGrid.tsx     → Catálogo con filtros
│   ├── ProductCard.tsx     → Tarjeta de producto
│   ├── AboutSection.tsx    → Sobre nosotros + stats
│   ├── Gallery.tsx         → Galería masonry
│   ├── Testimonials.tsx    → Testimonios
│   ├── ContactSection.tsx  → Formulario + info
│   ├── Footer.tsx          → Pie de página
│   ├── WhatsAppButton.tsx  → Botón flotante
│   └── CartDrawer.tsx      → Carrito demo
├── data/
│   ├── business.config.ts  → 🎯 ARCHIVO MAESTRO
│   ├── products.ts         → Catálogo
│   ├── testimonials.ts     → Testimonios
│   └── gallery.ts          → Galería
├── lib/
│   ├── whatsapp.ts         → Links WhatsApp
│   └── shopify.ts          → API Shopify (futuro)
└── store/
    └── cartStore.ts        → Zustand cart
```

---

## 🐛 Problemas Comunes

**Error: Cannot find module '@/...'**
→ Asegúrate de tener `tsconfig.json` con `"paths": {"@/*": ["./src/*"]}`

**Las imágenes de Unsplash no cargan**
→ Verifica que `next.config.ts` tenga `images.remotePatterns` con `images.unsplash.com`

**El carrito no persiste al recargar**
→ Es intencional en modo demo. Para persistencia, agrega `localStorage` middleware a Zustand.

---

## 📞 Soporte

Este template fue creado para uso interno de agencia.
Para consultas, contacta al equipo de desarrollo.
