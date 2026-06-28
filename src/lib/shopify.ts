// ═══════════════════════════════════════════════════════════════
//  SHOPIFY HEADLESS — Preparado para conexión futura
//  Por ahora NO está activo. La web funciona en modo DEMO.
//
//  Para activar:
//  1. Crea una app Headless en tu Shopify admin
//  2. Copia las credenciales en .env.local
//  3. Reemplaza los hooks de productos para usar fetchProducts()
// ═══════════════════════════════════════════════════════════════

const SHOPIFY_DOMAIN  = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ?? ''
const STOREFRONT_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN ?? ''
const API_URL = `https://${SHOPIFY_DOMAIN}/api/2024-01/graphql.json`

// ── GraphQL helper ─────────────────────────────────────────────

async function shopifyFetch<T>(query: string, variables?: Record<string, unknown>): Promise<T> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
  })

  if (!res.ok) throw new Error(`Shopify API error: ${res.statusText}`)
  const data = await res.json()
  if (data.errors) throw new Error(data.errors[0].message)
  return data.data as T
}

// ── Types ──────────────────────────────────────────────────────

export interface ShopifyProduct {
  id: string
  title: string
  handle: string
  description: string
  priceRange: { minVariantPrice: { amount: string; currencyCode: string } }
  images: { edges: { node: { url: string; altText: string } }[] }
  variants: { edges: { node: { id: string; title: string; price: { amount: string } } }[] }
}

export interface ShopifyCart {
  id: string
  checkoutUrl: string
  totalQuantity: number
  cost: { totalAmount: { amount: string; currencyCode: string } }
  lines: { edges: { node: { id: string; quantity: number; merchandise: { id: string; title: string; product: { title: string }; price: { amount: string } } } }[] }
}

// ── Productos ──────────────────────────────────────────────────

export async function fetchProducts(first = 20): Promise<ShopifyProduct[]> {
  const query = `
    query GetProducts($first: Int!) {
      products(first: $first) {
        edges {
          node {
            id title handle description
            priceRange { minVariantPrice { amount currencyCode } }
            images(first: 1) { edges { node { url altText } } }
            variants(first: 1) { edges { node { id title price { amount } } } }
          }
        }
      }
    }
  `
  const data = await shopifyFetch<{ products: { edges: { node: ShopifyProduct }[] } }>(query, { first })
  return data.products.edges.map(e => e.node)
}

// ── Carrito ────────────────────────────────────────────────────

export async function createCart(): Promise<ShopifyCart> {
  const query = `
    mutation CreateCart {
      cartCreate { cart {
        id checkoutUrl totalQuantity
        cost { totalAmount { amount currencyCode } }
        lines(first: 10) { edges { node {
          id quantity
          merchandise { ... on ProductVariant { id title price { amount } product { title } } }
        }}}
      }}
    }
  `
  const data = await shopifyFetch<{ cartCreate: { cart: ShopifyCart } }>(query)
  return data.cartCreate.cart
}

export async function addToCart(cartId: string, variantId: string, quantity = 1): Promise<ShopifyCart> {
  const query = `
    mutation AddToCart($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) { cart {
        id checkoutUrl totalQuantity
        cost { totalAmount { amount currencyCode } }
        lines(first: 10) { edges { node {
          id quantity
          merchandise { ... on ProductVariant { id title price { amount } product { title } } }
        }}}
      }}
    }
  `
  const data = await shopifyFetch<{ cartLinesAdd: { cart: ShopifyCart } }>(query, {
    cartId,
    lines: [{ merchandiseId: variantId, quantity }],
  })
  return data.cartLinesAdd.cart
}

export async function updateCartLine(cartId: string, lineId: string, quantity: number): Promise<ShopifyCart> {
  const query = `
    mutation UpdateCartLine($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) { cart {
        id checkoutUrl totalQuantity
        cost { totalAmount { amount currencyCode } }
        lines(first: 10) { edges { node {
          id quantity
          merchandise { ... on ProductVariant { id title price { amount } product { title } } }
        }}}
      }}
    }
  `
  const data = await shopifyFetch<{ cartLinesUpdate: { cart: ShopifyCart } }>(query, {
    cartId,
    lines: [{ id: lineId, quantity }],
  })
  return data.cartLinesUpdate.cart
}

export async function redirectToCheckout(checkoutUrl: string): Promise<void> {
  window.location.href = checkoutUrl
}
