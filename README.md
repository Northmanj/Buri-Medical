# Buri Medical and Laboratory Supplies

A professional ecommerce web application for **Buri Medical & School Laboratory Supplies**, a Kenyan company selling laboratory equipment, school stationery, and playfield/sports equipment.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **ShadCN UI**
- **Zustand** (cart & catalog state)
- **Vercel**-ready deployment

## Features

- **Home** – Hero, categories, featured products, why choose us, CTA
- **Products** – Grid layout, category filters, add to cart, additional price list
- **Product Detail** – Large image, description, quantity selector, add to cart
- **Cart** – Item list, quantity controls, total, remove, WhatsApp checkout
- **WhatsApp Checkout** – Order sent to 0703931346 with customer name, items, total
- **About** – Company intro, mission, vision, industries served
- **Testimonials** – School and lab feedback
- **Contact** – Form, business details, map placeholder
- **Admin Dashboard** (`/admin`) – Products CRUD, image upload, orders summary

## Getting Started

```bash
# Install
npm install

# Admin password (required to access /admin)
export ADMIN_PASSWORD="change-me"

# Dev
npm run dev

# Build
npm run build

# Production
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
/app
  /about
  /admin
  /cart
  /contact
  /product/[id]
  /products
  /testimonials
/components
  Navbar, Footer, ProductCard, CartDrawer
/data
  products.ts
/store
  cart.ts, catalog.ts, orders.ts
/lib
  business.ts, format.ts, whatsapp.ts
```

## Business Info

- **Location:** Charles Rubia Street, Kibugi House, Nairobi, Kenya
- **Phone / WhatsApp:** 0703931346
- **Email:** burisupplies@gmail.com
- **Hours:** Mon–Fri 9AM–5PM, Sat 9AM–2PM

## Deploy to Vercel

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add an environment variable:
   - `ADMIN_PASSWORD` (required)
4. Deploy
