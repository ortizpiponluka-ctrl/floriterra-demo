# ✅ Checklist: Nueva Demo en 15 Minutos

Sigue este proceso exacto cada vez que necesites crear una demo para un nuevo cliente.

---

## ⏱️ Tiempo objetivo: 12–15 minutos

---

## PASO 1 — Duplicar el proyecto (1 min)

```bash
cp -r plantilla-agencia-viveros demo-[nombre-cliente]
cd demo-[nombre-cliente]
npm install
```

O en Windows:
```
Copiar carpeta → Renombrar → Abrir en Cursor
```

---

## PASO 2 — Editar business.config.ts (5 min)

Abrir `src/data/business.config.ts` y cambiar:

### Datos obligatorios (siempre cambiar)
- [ ] `businessName` → Nombre del cliente
- [ ] `slogan` → Rubro + ciudad
- [ ] `whatsappNumber` → Número real del cliente
- [ ] `whatsappMessage` → Mensaje apropiado al rubro
- [ ] `email` → Email del cliente
- [ ] `address` → Dirección real
- [ ] `openingHours` → Horario real

### Textos del Hero
- [ ] `heroTitle` → Frase impactante del rubro
- [ ] `heroTitleItalic` → Segunda línea en cursiva
- [ ] `heroSubtitle` → Propuesta de valor

### Colores
- [ ] `primaryColor` → Color principal del rubro
- [ ] `secondaryColor` → Color secundario
- [ ] `accentColor` → Color de acento

### SEO
- [ ] `seoTitle` → "[Nombre] | [Rubro] [Ciudad]"
- [ ] `seoDescription` → Descripción SEO (150-160 chars)

---

## PASO 3 — Cambiar logo (2 min)

### Opción A: Tienen logo
1. Copiar logo a `public/clients/demo/logo.png`
2. Mantener `logoPath: '/clients/demo/logo.png'`

### Opción B: No tienen logo
1. Cambiar `logoPath: null`  
2. El nombre del negocio se muestra como texto automáticamente

---

## PASO 4 — Cambiar imagen hero (2 min)

En `business.config.ts`:
```typescript
heroImage: 'https://images.unsplash.com/photo-XXXXXXXX?auto=format&fit=crop&w=1800&q=85',
```

**Búsqueda rápida en Unsplash:**
- Vivero: `https://unsplash.com/s/photos/nursery-plants`
- Café: `https://unsplash.com/s/photos/coffee-shop`
- Moda: `https://unsplash.com/s/photos/fashion-store`
- Restaurant: `https://unsplash.com/s/photos/restaurant`

Copia la URL de la imagen + agrega `?auto=format&fit=crop&w=1800&q=85`

---

## PASO 5 — Cambiar productos (3 min)

Editar `src/data/products.ts`:

1. Cambiar nombres de productos al rubro del cliente
2. Actualizar precios reales (o aproximados para demo)
3. Cambiar imágenes (Unsplash o fotos del cliente)
4. Ajustar categorías
5. Actualizar mensajes de WhatsApp por producto

**Truco rápido:** Para demo, usa 4-6 productos. No necesitas todos.

---

## PASO 6 — Verificar localmente (1 min)

```bash
npm run dev
```

Abrir `http://localhost:3000` y verificar:
- [ ] Logo/nombre correcto en Navbar
- [ ] Colores correctos
- [ ] Hero con imagen y textos del cliente
- [ ] Productos actualizados
- [ ] Links de WhatsApp con número correcto
- [ ] Footer con datos correctos
- [ ] Carrito funciona
- [ ] Responsive en móvil (F12 → modo mobile)

---

## PASO 7 — Deploy a Vercel (2 min)

### Primera vez (instala Vercel CLI):
```bash
npm install -g vercel
vercel login
```

### Cada demo:
```bash
vercel --prod
```

**La URL queda lista en ~2 minutos.**

Ejemplo resultado: `https://demo-floristeria-abc.vercel.app`

---

## PASO 8 — Enviar demo al cliente

Usar esta plantilla de mensaje:

---

*Hola [Nombre],*

*Te comparto la demo de tu sitio web: [URL]*

*En esta demo puedes ver:*
*✅ Diseño premium y minimalista*
*✅ Catálogo de productos con carrito*
*✅ Botones de WhatsApp integrados*
*✅ Sección de testimonios y galería*
*✅ Formulario de contacto*
*✅ Perfecto para móvil*

*¿Te gustaría ajustar algún color, texto o agregar más productos?*

---

## 🔁 Checklist Final

- [ ] URL funciona correctamente
- [ ] WhatsApp conecta al número correcto
- [ ] Nombre del negocio correcto en todos lados
- [ ] Colores representan la marca del cliente
- [ ] Al menos 4 productos en el catálogo
- [ ] Información de contacto real
- [ ] Se ve bien en móvil

---

## ⚡ Atajos por Rubro

### Para Cafeterías
- Hero: foto de café de ambiente
- Colores: `#2C1810`, `#6B4226`, `#D4A96A`
- Features: Granos de origen, Baristas expertos, Wi-Fi, Menú semanal

### Para Boutiques/Moda
- Hero: foto de tienda o ropa
- Colores: `#1A1A2E`, `#16213E`, `#E9D5C3`
- Features: Tallas XS-XXL, Envíos, Devoluciones, Personal shopper

### Para Restaurantes
- Hero: foto de platos o ambiente
- Colores: `#1C1008`, `#5C3317`, `#D4A96A`
- Features: Chef profesional, Ingredientes frescos, Reservas, Delivery

### Para Spa/Bienestar
- Hero: foto de spa o masaje
- Colores: `#3D405B`, `#81B29A`, `#F2CC8F`
- Features: Masajes, Faciales, Aromaterapia, Reserva online
