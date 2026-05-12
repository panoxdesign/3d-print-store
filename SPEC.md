# Panox Design — Technische Spezifikation

## Überblick

Persönlicher Webshop für 3D-gedruckte Produkte (Dekoration & Kunst, Tech & Gaming) mit integrierter Blog-Funktion. Betrieben von einem einzigen Admin-Nutzer.

---

## Tech Stack

| Layer       | Technologie                     | Version                      |
| ----------- | ------------------------------- | ---------------------------- |
| Framework   | Next.js                         | 15 (App Router)              |
| CMS/Backend | PayloadCMS                      | 3.0 (Postgres Adapter)       |
| Datenbank   | PostgreSQL                      | 16                           |
| Payments    | Stripe                          | Checkout Sessions + Webhooks |
| Styling     | TailwindCSS + Shadcn/ui         | –                            |
| Unit Tests  | Vitest                          | –                            |
| E2E Tests   | Playwright                      | –                            |
| Deployment  | Docker + Docker Compose + Caddy | Self-hosted VPS              |
| Sprache     | Nur Deutsch                     | –                            |
| Analytics   | Plausible                       | –                            |
| E-Mail      | Resend                          | –                            |
| Cart State  | Zustand + localStorage          | –                            |

---

## Externe Services (Setup-Checkliste)

| Service            | Wofür                               | Kosten                    | Benötigte Keys                                                         |
| ------------------ | ----------------------------------- | ------------------------- | ---------------------------------------------------------------------- |
| stripe.com         | Zahlungsabwicklung (Karte + Klarna) | 1,5% + 0,25€/Transaktion  | `STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` |
| resend.com         | Transaktions-E-Mails                | Kostenlos bis 3.000/Monat | `RESEND_API_KEY`                                                       |
| plausible.io       | Privacy-freundliche Analytics       | ~9€/Monat                 | Domain registrieren                                                    |
| VPS (z.B. Hetzner) | Hosting                             | ~5–15€/Monat              | SSH-Zugang                                                             |

> **Stripe wird initial gemockt.** Die echte Integration erfolgt sobald der Stripe-Account bereit ist (WP-06b).

---

## Zahlungsmethoden

| Methode                         | Anbieter             | Status              |
| ------------------------------- | -------------------- | ------------------- |
| Kreditkarte / Debitkarte        | Stripe               | ab Launch           |
| Klarna (Rechnung, Ratenzahlung) | Stripe               | ab Launch           |
| PayPal                          | Separate Integration | nach Launch (WP-17) |

---

## Architektur-Entscheidungen

### Monorepo (Next.js + PayloadCMS)

Payload 3.0 läuft als Next.js Plugin — ein Repository, ein Deployment, ein Docker-Container. Admin-Panel unter `/admin`.

### Preise in Cents

Alle Geldbeträge als Integer in Cents (`1990 = 19,90 €`). Formatierung im Frontend via `Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' })`.

### Order Snapshots

`lineItems` speichert Produktname, SKU, Preis und Varianten zum Kaufzeitpunkt als Snapshot — spätere Produktänderungen korrumpieren keine historischen Bestellungen.

### Payload Local API

Server Components und Route Handlers nutzen `getPayload()` direkt — kein HTTP-Overhead. Client Components → Route Handlers → Local API.

### Stock-Dekrementierung im Webhook

Lagerbestand wird erst nach `checkout.session.completed` dekrementiert. Seltenes Überverkaufen ist für einen Ein-Personen-Shop akzeptabel.

### Steuer

19% MwSt. wird server-seitig selbst berechnet — kein Stripe Tax.

---

## Stripe Checkout Flow

```
Nutzer → POST /api/checkout/create-session
  → validateCart() [SKUs, Lagerbestand]
  → resolveShipping() [Zone-Lookup]
  → validateDiscount() [optional]
  → Preise berechnen (subtotal, discount, shipping, tax=19%, total)
  → Payload Order anlegen (status: "pending")
  → Stripe Session erstellen (payment_method_types: ["card", "klarna"])
  → { sessionUrl } zurück

Frontend leitet auf stripe.com weiter

Stripe → POST /api/webhooks/stripe
  → Signatur verifizieren
  → Idempotenz-Check
  → Order: status="paid", paidAt, stripePaymentIntentId
  → Lagerbestand dekrementieren
  → DiscountCode.usageCount +1
  → Bestellbestätigung per E-Mail (Resend)

Stripe → /checkout/success?session_id=...
  Success-Seite pollt GET /api/orders/status?sessionId=... (max. 10s)
```

---

## Umgebungsvariablen

```bash
# Payload / Datenbank
DATABASE_URI=postgresql://postgres:password@localhost:5432/3dprintstore
PAYLOAD_SECRET=<zufaelliger-langer-string>

# Stripe (vorerst gemockt)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# E-Mail
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=bestellungen@panox-design.de

# App
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## PayloadCMS Collections

### `users`

| Feld                            | Typ             | Pflicht | Hinweis                                    |
| ------------------------------- | --------------- | ------- | ------------------------------------------ |
| `email`                         | email (auth)    | ja      | Payload built-in                           |
| `password`                      | password (auth) | ja      | Payload built-in                           |
| `role`                          | select          | ja      | `admin` \| `customer`; default: `customer` |
| `firstName`                     | text            | nein    |                                            |
| `lastName`                      | text            | nein    |                                            |
| `savedAddresses`                | array           | nein    |                                            |
| `savedAddresses[].label`        | text            | nein    | z.B. "Zuhause"                             |
| `savedAddresses[].firstName`    | text            | ja      |                                            |
| `savedAddresses[].lastName`     | text            | ja      |                                            |
| `savedAddresses[].street`       | text            | ja      |                                            |
| `savedAddresses[].streetNumber` | text            | ja      |                                            |
| `savedAddresses[].addressLine2` | text            | nein    |                                            |
| `savedAddresses[].postalCode`   | text            | ja      |                                            |
| `savedAddresses[].city`         | text            | ja      |                                            |
| `savedAddresses[].country`      | text            | ja      | default: `DE`                              |
| `savedAddresses[].isDefault`    | checkbox        | nein    | default: false                             |

### `media`

| Feld      | Typ  | Hinweis                 |
| --------- | ---- | ----------------------- |
| `alt`     | text | required, Accessibility |
| `caption` | text | optional                |

imageSizes: `thumbnail` (300×300), `card` (600×600), `product` (1200×1200), `og` (1200×630).
Storage: `/uploads` (Docker Volume).

### `product-categories`

> Separate Collection für Produktkategorien (statt eines `type`-Feldes in einer gemeinsamen Collection).

| Feld          | Typ                               | Hinweis                                |
| ------------- | --------------------------------- | -------------------------------------- |
| `name`        | text (required)                   |                                        |
| `slug`        | text (unique)                     | auto-generated aus `name` (editierbar) |
| `description` | text                              |                                        |
| `parent`      | relationship → product-categories | hierarchisch                           |
| `image`       | upload → media                    |                                        |

### `blog-categories`

> Separate Collection für Blogkategorien.

| Feld          | Typ                            | Hinweis                                |
| ------------- | ------------------------------ | -------------------------------------- |
| `name`        | text (required)                |                                        |
| `slug`        | text (unique)                  | auto-generated aus `name` (editierbar) |
| `description` | text                           |                                        |
| `parent`      | relationship → blog-categories | hierarchisch                           |
| `image`       | upload → media                 |                                        |

### `tags`

`name` (required), `slug` (unique, auto-generated)

### `products`

**Basis:**

| Feld                 | Typ                                         | Pflicht  |
| -------------------- | ------------------------------------------- | -------- |
| `name`               | text                                        | ja       |
| `slug`               | text (unique)                               | ja, auto |
| `status`             | select `draft`\|`published`                 | ja       |
| `shortDescription`   | text (max 160)                              | nein     |
| `description`        | richText (Lexical)                          | nein     |
| `images`             | array (min 1)                               | ja       |
| `images[].image`     | upload → media                              | ja       |
| `images[].isPrimary` | checkbox                                    | nein     |
| `categories`         | relationship → product-categories (hasMany) | nein     |
| `tags`               | relationship → tags (hasMany)               | nein     |
| `seo`                | group (seoFields)                           | nein     |

**Varianten-Optionen:**

| Feld                              | Typ                 |
| --------------------------------- | ------------------- |
| `variantOptions[].name`           | text — z.B. `Farbe` |
| `variantOptions[].values[].label` | text — z.B. `Rot`   |
| `variantOptions[].values[].value` | text — z.B. `rot`   |

**Varianten (SKUs):**

| Feld                           | Typ                             | Pflicht                            |
| ------------------------------ | ------------------------------- | ---------------------------------- |
| `variants[].sku`               | text (unique)                   | ja                                 |
| `variants[].price`             | number (Cents)                  | ja                                 |
| `variants[].compareAtPrice`    | number (Cents)                  | nein                               |
| `variants[].stockType`         | select `tracked`\|`madeToOrder` | ja                                 |
| `variants[].stock`             | number                          | nur wenn `tracked`                 |
| `variants[].lowStockThreshold` | number                          | nein                               |
| `variants[].isActive`          | checkbox                        | ja                                 |
| `variants[].image`             | upload → media                  | nein                               |
| `variants[].options[].name`    | text                            | matcht variantOptions.name         |
| `variants[].options[].value`   | text                            | matcht variantOptions.values.value |

### `orders`

| Feld                         | Typ                          | Hinweis                                                                                           |
| ---------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------- |
| `orderNumber`                | text (unique)                | z.B. `ORD-2026-00042`                                                                             |
| `status`                     | select                       | `pending`\|`paymentFailed`\|`paid`\|`processing`\|`shipped`\|`delivered`\|`cancelled`\|`refunded` |
| `user`                       | relationship → users         | null bei Gast                                                                                     |
| `guestEmail`                 | email                        | required wenn kein `user`                                                                         |
| `stripeCheckoutSessionId`    | text (unique, indexed)       |                                                                                                   |
| `stripePaymentIntentId`      | text                         | vom Webhook                                                                                       |
| `currency`                   | text                         | default: `EUR`                                                                                    |
| `subtotalCents`              | number                       |                                                                                                   |
| `discountCents`              | number                       |                                                                                                   |
| `shippingCents`              | number                       |                                                                                                   |
| `taxCents`                   | number                       |                                                                                                   |
| `totalCents`                 | number                       |                                                                                                   |
| `discountCode`               | relationship → discountCodes | optional                                                                                          |
| `shippingAddress`            | group (Snapshot)             | firstName, lastName, street, streetNumber, addressLine2, postalCode, city, country                |
| `billingAddress`             | group (Snapshot, optional)   | gleiche Felder                                                                                    |
| `lineItems[].productId`      | text                         | Payload ID                                                                                        |
| `lineItems[].productName`    | text                         | **Snapshot**                                                                                      |
| `lineItems[].variantSku`     | text                         | **Snapshot**                                                                                      |
| `lineItems[].variantOptions` | json                         | **Snapshot**                                                                                      |
| `lineItems[].quantity`       | number                       |                                                                                                   |
| `lineItems[].unitPriceCents` | number                       | **Snapshot**                                                                                      |
| `lineItems[].totalCents`     | number                       |                                                                                                   |
| `lineItems[].imageUrl`       | text                         | **Snapshot**                                                                                      |
| `trackingNumber`             | text                         | optional                                                                                          |
| `trackingCarrier`            | text                         | optional                                                                                          |
| `notes`                      | textarea                     | intern                                                                                            |
| `paidAt`                     | date                         | vom Webhook                                                                                       |
| `shippedAt`                  | date                         |                                                                                                   |

### `discountCodes`

| Feld                 | Typ                                         |
| -------------------- | ------------------------------------------- |
| `code`               | text (unique, uppercase)                    |
| `type`               | select `percentage`\|`fixedAmount`          |
| `value`              | number (% oder Cents)                       |
| `isActive`           | checkbox                                    |
| `usageLimit`         | number (optional, null = unbegrenzt)        |
| `usageCount`         | number (default 0)                          |
| `minimumOrderCents`  | number (optional)                           |
| `expiresAt`          | date (optional)                             |
| `applicableProducts` | relationship → products (hasMany, optional) |
| `description`        | text (intern)                               |

### `reviews`

| Feld               | Typ                                                          |
| ------------------ | ------------------------------------------------------------ |
| `product`          | relationship → products (required)                           |
| `order`            | relationship → orders (required, Verified Purchase)          |
| `user`             | relationship → users (optional)                              |
| `guestName`        | text (optional)                                              |
| `guestEmail`       | email (optional)                                             |
| `rating`           | number (1–5)                                                 |
| `title`            | text (optional)                                              |
| `body`             | textarea (required)                                          |
| `status`           | select `pending`\|`approved`\|`rejected`; default: `pending` |
| `verifiedPurchase` | checkbox (auto-set)                                          |
| `adminNote`        | text (intern)                                                |

### `shippingZones`

| Feld                                   | Typ                       |
| -------------------------------------- | ------------------------- |
| `name`                                 | text                      |
| `isActive`                             | checkbox                  |
| `countries[].code`                     | text (ISO 3166-1 alpha-2) |
| `methods[].name`                       | text                      |
| `methods[].carrier`                    | text                      |
| `methods[].estimatedDaysMin`           | number                    |
| `methods[].estimatedDaysMax`           | number                    |
| `methods[].priceCents`                 | number                    |
| `methods[].freeShippingThresholdCents` | number (optional)         |
| `methods[].isActive`                   | checkbox                  |

### `posts` (Blog)

| Feld          | Typ                                      |
| ------------- | ---------------------------------------- |
| `title`       | text (required)                          |
| `slug`        | text (unique, auto)                      |
| `status`      | select `draft`\|`published`              |
| `publishedAt` | date                                     |
| `excerpt`     | text (max 300)                           |
| `content`     | richText (Lexical)                       |
| `coverImage`  | upload → media                           |
| `categories`  | relationship → blog-categories (hasMany) |
| `tags`        | relationship → tags (hasMany)            |
| `seo`         | group (seoFields)                        |

`afterChange` Hook: Bei Transition auf `published` → Newsletter-Benachrichtigung.

### `newsletterSubscribers`

| Feld               | Typ                                 |
| ------------------ | ----------------------------------- |
| `email`            | email (unique, required)            |
| `firstName`        | text                                |
| `status`           | select `active`\|`unsubscribed`     |
| `subscribedAt`     | date (auto)                         |
| `source`           | select `footer`\|`blog`\|`checkout` |
| `unsubscribeToken` | text (UUID, auto)                   |

---

## PayloadCMS Globals

### `shopSettings`

shopName, shopEmail, currency (`EUR`), taxRate (`19`), defaultShippingPriceCents, freeShippingThresholdCents, logoLight (media), logoDark (media), favicon (media), socialLinks (instagram, tiktok, youtube), footerText, metaTitle, metaDescription, maintenanceMode, plausibleDomain

### `navigationSettings`

mainNav (array: label, url, openInNewTab), footerNav (array: label, url)

### Wiederverwendbare SEO-Gruppe (`src/payload/fields/seoFields.ts`)

`seo.metaTitle`, `seo.metaDescription` (max 160), `seo.ogImage` (upload → media)

---

## Projektstruktur

```
3d-print-store/
├── .env.example
├── .env.local                  # nicht committen
├── docker-compose.yml          # Prod: app + postgres + caddy
├── docker-compose.dev.yml      # Dev: postgres only
├── Dockerfile
├── next.config.ts
├── payload.config.ts
├── tailwind.config.ts
├── vitest.config.ts
├── playwright.config.ts
├── SPEC.md                     # diese Datei
├── STYLEGUIDE.md
│
├── src/
│   ├── app/
│   │   ├── (frontend)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── produkte/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── warenkorb/page.tsx
│   │   │   ├── checkout/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── success/page.tsx
│   │   │   │   └── cancel/page.tsx
│   │   │   ├── konto/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   ├── bestellungen/[orderNumber]/page.tsx
│   │   │   │   └── adressen/page.tsx
│   │   │   ├── anmelden/page.tsx
│   │   │   ├── registrieren/page.tsx
│   │   │   └── blog/
│   │   │       ├── page.tsx
│   │   │       └── [slug]/page.tsx
│   │   ├── (payload)/admin/[[...segments]]/page.tsx
│   │   └── api/
│   │       ├── [...payload]/route.ts
│   │       ├── checkout/create-session/route.ts
│   │       ├── webhooks/stripe/route.ts
│   │       ├── orders/status/route.ts
│   │       ├── orders/my-orders/route.ts
│   │       ├── orders/lookup/route.ts
│   │       ├── discount/validate/route.ts
│   │       ├── newsletter/subscribe/route.ts
│   │       ├── newsletter/unsubscribe/route.ts
│   │       └── health/route.ts
│   │
│   ├── payload/
│   │   ├── collections/
│   │   │   ├── Users.ts
│   │   │   ├── Media.ts
│   │   │   ├── ProductCategories.ts
│   │   │   ├── BlogCategories.ts
│   │   │   ├── Tags.ts
│   │   │   ├── Products.ts
│   │   │   ├── Orders.ts
│   │   │   ├── DiscountCodes.ts
│   │   │   ├── Reviews.ts
│   │   │   ├── ShippingZones.ts
│   │   │   ├── Posts.ts
│   │   │   └── NewsletterSubscribers.ts
│   │   ├── globals/
│   │   │   ├── ShopSettings.ts
│   │   │   └── NavigationSettings.ts
│   │   ├── fields/
│   │   │   └── seoFields.ts
│   │   ├── hooks/
│   │   │   ├── generateSlug.ts
│   │   │   ├── generateOrderNumber.ts
│   │   │   ├── updateStockOnOrder.ts
│   │   │   └── sendOrderConfirmation.ts
│   │   └── access/
│   │       ├── isAdmin.ts
│   │       ├── isAdminOrSelf.ts
│   │       └── isPublished.ts
│   │
│   ├── components/
│   │   ├── ui/                 # shadcn/ui
│   │   ├── layout/             # Header, Footer, MobileMenu, ThemeSwitcher
│   │   ├── product/            # ProductCard, ProductGrid, ProductDetail, VariantSelector, ImageGallery, PriceDisplay, StockBadge
│   │   ├── cart/               # CartDrawer, CartItem, CartSummary
│   │   ├── checkout/           # AddressForm, ShippingSelector, DiscountCodeInput, OrderSummary
│   │   ├── account/            # OrderCard, AddressCard, ReviewForm
│   │   ├── blog/               # PostCard, PostGrid, RichTextRenderer
│   │   └── shared/             # NewsletterSignup, Breadcrumbs, StarRating, PlausibleScript
│   │
│   ├── store/
│   │   ├── cartStore.ts        # Zustand + persist (localStorage)
│   │   └── uiStore.ts
│   │
│   ├── lib/
│   │   ├── payload.ts          # getPayload() Singleton
│   │   ├── stripe.ts           # Stripe Client (gemockt bis WP-06b)
│   │   ├── formatters.ts       # formatPrice, formatDate (de-DE)
│   │   ├── shipping.ts         # ShippingZone-Lookup
│   │   ├── discount.ts         # Discount-Code-Validierung
│   │   ├── orderNumber.ts      # ORD-YYYY-NNNNN Generator
│   │   ├── email.ts            # Resend Client
│   │   └── cart.ts             # Server-seitige Warenkorb-Validierung
│   │
│   ├── hooks/
│   │   ├── useCart.ts
│   │   ├── useCartSync.ts
│   │   ├── useAuth.ts
│   │   └── useTheme.ts
│   │
│   └── types/
│       ├── payload-types.ts    # AUTO-GENERATED — nie manuell bearbeiten
│       └── cart.ts
│
├── tests/
│   ├── unit/
│   │   ├── lib/generateSlug.test.ts
│   │   ├── lib/formatters.test.ts
│   │   ├── lib/shipping.test.ts
│   │   ├── lib/discount.test.ts
│   │   └── store/cartStore.test.ts
│   └── e2e/
│       ├── product-listing.spec.ts
│       ├── product-detail.spec.ts
│       ├── cart.spec.ts
│       ├── checkout-guest.spec.ts
│       ├── checkout-auth.spec.ts
│       └── account.spec.ts
│
└── uploads/                    # Payload Media (Docker Volume)
```

---

## Arbeitspakete

### Abgeschlossen

| WP    | Titel                                                                    | Abhängigkeit |
| ----- | ------------------------------------------------------------------------ | ------------ |
| WP-01 | Projekt-Scaffold & Infrastruktur                                         | –            |
| WP-02 | Kern-Collections (Users, Media, ProductCategories, BlogCategories, Tags) | WP-01        |

### Offen

| WP     | Titel                                           | Abhängigkeit          |
| ------ | ----------------------------------------------- | --------------------- |
| WP-03  | Products + ShippingZones Collections            | WP-02                 |
| WP-04  | Orders, DiscountCodes, Reviews                  | WP-03                 |
| WP-05  | Blog, Newsletter, Globals                       | WP-04                 |
| WP-06  | Checkout Route (Stripe gemockt)                 | WP-05                 |
| WP-07  | Stripe Webhook Handler                          | WP-06                 |
| WP-08  | Account & Order API Routes                      | WP-07                 |
| WP-09  | Frontend Foundation (Layout, Theme, Navigation) | WP-05                 |
| WP-10  | Produktliste & Produktdetail                    | WP-09                 |
| WP-11  | Warenkorb & Checkout                            | WP-10                 |
| WP-12  | Benutzerkonto                                   | WP-11                 |
| WP-13  | Blog Frontend                                   | WP-09                 |
| WP-14  | SEO & Analytics                                 | WP-13                 |
| WP-15  | Docker & Production Deployment                  | WP-09                 |
| WP-16  | E2E-Testsuite & Quality Hardening               | WP-11, WP-12, WP-13   |
| WP-06b | Echte Stripe-Integration                        | WP-06, Stripe-Account |
| WP-17  | PayPal Integration                              | WP-06b                |

---

## REST API Endpunkte

Payload 3 generiert automatisch REST-Endpunkte unter `/api/[collection-slug]`. Alle Anfragen laufen durch `src/app/api/[...slug]/route.ts`.

**Query-Parameter (alle GET-Listen-Endpunkte):**

- `?limit=10` — Anzahl Ergebnisse (default: 10)
- `?page=1` — Seite
- `?where[slug][equals]=mein-slug` — Filterung
- `?sort=name` / `?sort=-createdAt` — Sortierung
- `?depth=1` — Tiefe für Relationship-Population

### Endpunkte `users`

| Methode  | Endpunkt                     | Zugriffsrecht              | Beschreibung                    |
| -------- | ---------------------------- | -------------------------- | ------------------------------- |
| `GET`    | `/api/users`                 | Admin                      | Alle Nutzer auflisten           |
| `GET`    | `/api/users/:id`             | Admin oder eigener Account | Einzelnen Nutzer abrufen        |
| `POST`   | `/api/users`                 | Admin                      | Neuen Nutzer anlegen            |
| `PATCH`  | `/api/users/:id`             | Admin oder eigener Account | Nutzer aktualisieren            |
| `DELETE` | `/api/users/:id`             | Admin                      | Nutzer löschen                  |
| `POST`   | `/api/users/login`           | Öffentlich                 | Einloggen → JWT-Cookie          |
| `POST`   | `/api/users/logout`          | Authentifiziert            | Ausloggen                       |
| `GET`    | `/api/users/me`              | Authentifiziert            | Aktuellen Nutzer abrufen        |
| `POST`   | `/api/users/forgot-password` | Öffentlich                 | Passwort-Reset anfordern        |
| `POST`   | `/api/users/reset-password`  | Öffentlich                 | Passwort mit Token zurücksetzen |

### Endpunkte `media`

| Methode  | Endpunkt                     | Zugriffsrecht | Beschreibung                                   |
| -------- | ---------------------------- | ------------- | ---------------------------------------------- |
| `GET`    | `/api/media`                 | Öffentlich    | Alle Medien auflisten                          |
| `GET`    | `/api/media/:id`             | Öffentlich    | Einzelnes Medium abrufen                       |
| `POST`   | `/api/media`                 | Admin         | Bild hochladen (`multipart/form-data`)         |
| `PATCH`  | `/api/media/:id`             | Admin         | Metadaten (alt, caption) aktualisieren         |
| `DELETE` | `/api/media/:id`             | Admin         | Medium löschen                                 |
| `GET`    | `/uploads/[filename]`        | Öffentlich    | Statische Datei direkt abrufen                 |
| `GET`    | `/uploads/[size]-[filename]` | Öffentlich    | Größen-Variante (thumbnail, card, product, og) |

### Endpunkte `product-categories`

| Methode  | Endpunkt                      | Zugriffsrecht | Beschreibung                     |
| -------- | ----------------------------- | ------------- | -------------------------------- |
| `GET`    | `/api/product-categories`     | Öffentlich    | Alle Produktkategorien auflisten |
| `GET`    | `/api/product-categories/:id` | Öffentlich    | Einzelne Kategorie abrufen       |
| `POST`   | `/api/product-categories`     | Admin         | Neue Kategorie anlegen           |
| `PATCH`  | `/api/product-categories/:id` | Admin         | Kategorie aktualisieren          |
| `DELETE` | `/api/product-categories/:id` | Admin         | Kategorie löschen                |

### Endpunkte `blog-categories`

| Methode  | Endpunkt                   | Zugriffsrecht | Beschreibung                  |
| -------- | -------------------------- | ------------- | ----------------------------- |
| `GET`    | `/api/blog-categories`     | Öffentlich    | Alle Blogkategorien auflisten |
| `GET`    | `/api/blog-categories/:id` | Öffentlich    | Einzelne Kategorie abrufen    |
| `POST`   | `/api/blog-categories`     | Admin         | Neue Kategorie anlegen        |
| `PATCH`  | `/api/blog-categories/:id` | Admin         | Kategorie aktualisieren       |
| `DELETE` | `/api/blog-categories/:id` | Admin         | Kategorie löschen             |

### Endpunkte `tags`

| Methode  | Endpunkt        | Zugriffsrecht | Beschreibung          |
| -------- | --------------- | ------------- | --------------------- |
| `GET`    | `/api/tags`     | Öffentlich    | Alle Tags auflisten   |
| `GET`    | `/api/tags/:id` | Öffentlich    | Einzelnen Tag abrufen |
| `POST`   | `/api/tags`     | Admin         | Neuen Tag anlegen     |
| `PATCH`  | `/api/tags/:id` | Admin         | Tag aktualisieren     |
| `DELETE` | `/api/tags/:id` | Admin         | Tag löschen           |

---

## Noch offen (nach Launch)

- Versandkosten-Modell final festlegen (ShippingZones befüllen)
- Echte Stripe-Integration (WP-06b) — sobald Stripe-Account bereit
- PayPal Integration (WP-17)
- Rechtliches: Impressum, Datenschutzerklärung, AGB
- Logo in Farbpalette einpassen (siehe STYLEGUIDE.md)
