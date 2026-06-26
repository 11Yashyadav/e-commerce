# ShopVerse — Full-Stack Next.js Store

A complete e-commerce store built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

---

## 🔐 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Customer | user@store.com | user123 |
| Admin | admin@store.com | admin123 |

---

## 📁 Project Structure

```
app/
├── page.tsx              # Home page
├── layout.tsx            # Root layout (Header + Footer)
├── globals.css           # Global styles
├── not-found.tsx         # 404 page
├── HomeClient.tsx        # Client-side hero actions
├── products/
│   ├── page.tsx          # Product listing (SSR)
│   ├── ProductsClient.tsx # Search + filter UI
│   └── [id]/
│       ├── page.tsx      # Product detail (SSG)
│       └── ProductDetailClient.tsx
├── cart/
│   └── page.tsx          # Cart page
├── checkout/
│   └── page.tsx          # Checkout (COD + Card)
├── admin/
│   ├── layout.tsx        # Admin sidebar layout (auth guard)
│   ├── page.tsx          # Dashboard
│   ├── add-product/      # Add product form
│   ├── products/         # List custom products
│   └── discounts/        # Discount management
└── api/
    ├── auth/             # POST /api/auth
    ├── products/         # GET/POST /api/products
    ├── discounts/        # GET/POST/DELETE /api/discounts
    └── orders/           # GET/POST /api/orders

components/
├── Header.tsx            # Sticky nav with cart count
├── Footer.tsx
├── ProductCard.tsx       # Reusable card with add-to-cart
└── LoginModal.tsx        # User/Admin login toggle

context/
└── AppContext.tsx         # Cart + Auth context (React Context API)

lib/
├── types.ts              # TypeScript interfaces
├── store.ts              # In-memory server store
└── auth.ts               # Auth helpers
```

---

## ✨ Features

### Customer
- Browse products with SSR (fresh data every request)
- Product detail pages with SSG (pre-rendered at build time)
- Search by name/description, filter by category, sort by price
- Add to cart with live quantity controls
- Cart page with discount display and order summary
- Checkout with **Cash on Delivery** or **Credit/Debit Card**
- Order confirmation with unique order ID

### Admin
- Protected admin dashboard (role-based access)
- Add custom products (stored in-memory, shown in store)
- Create discounts: all products, by category, or by product ID
- Discounts applied automatically in cart and product pages

### UX
- Cart count badge in header
- Animated add-to-cart feedback
- Loading states + skeleton UI
- Empty state pages
- 404 custom page
- Mobile responsive
- SEO metadata on all pages
- Next.js `<Image>` component throughout

---

## 🛠️ Tech Stack

- **Next.js 14** — App Router, SSR, SSG
- **TypeScript** — Full type safety
- **Tailwind CSS** — Utility-first styling
- **React Context API** — Cart + Auth state
- **Fake Store API** — Product data source

---

## 📝 Notes

- The in-memory store resets on server restart (replace with a DB like PostgreSQL for production)
- Card payment is UI-only (no real payment gateway; integrate Stripe/Razorpay for production)
- Auth uses demo credentials (replace with NextAuth + DB in production)
