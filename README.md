# 🍗 Chick N Chunks - Premium Restaurant Web Application

A presentation-ready, high-performance **Next.js 14 (App Router)** frontend for **Chick N Chunks**. Designed with a modern fast-food UI/UX, responsive layouts, persistent cart state, rich menu filtering, guest checkout, order tracking, and an admin management workflow.

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js**: v20.0.0 or higher
- **Package Manager**: `npm` (v10+)

### 2. Installation & Running Locally

```bash
# 1. Clone or navigate into the repository
cd chick-n-chunks-premium

# 2. Configure Environment Variables
cp .env.example .env.local

# 3. Install Dependencies
npm install

# 4. Launch Development Server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router, React 18)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer
- **UI Components & Icons**: Lucide React Icons
- **Animations**: Framer Motion
- **State & Storage**: React Context API + LocalStorage (`cnc-cart-v1`)

---

## ✨ Key Features

- **🏠 Hero & Brand Presentation**: Immersive dark hero banner with dynamic navigation styling.
- **🍔 Interactive Menu Browser**: Category-based filtering, live search, and spicy indicators.
- **🍟 Product Customizer**: Item sizing options, extra toppings selection, and special cooking instructions.
- **🛒 Persistent Shopping Cart**:
  - Live subtotal calculation
  - Hydration-safe `localStorage` persistence
  - Floating bottom cart notification bar for quick checkout
- **💳 Multi-Method Checkout**:
  - Cash on Delivery (COD)
  - EasyPaisa & JazzCash payment details
  - Real-time form validation & guest checkout support
- **📦 Order Tracking**: Interactive tracking timeline for live order status updates (`/orders/[id]`).
- **👤 User Profile & Order History**: User profile details, past order logs, and saved favorites.
- **📊 Admin Dashboard Preview**: Operational order management, status updates, and detail view (`/admin`).

---

## 📁 Directory Structure

```
chick-n-chunks-premium/
├── public/                 # Static assets, SVG logos, OpenGraph graphics
├── src/
│   ├── app/                # Next.js App Router pages and layouts
│   │   ├── (auth)/         # Login, Register, Password Reset
│   │   ├── admin/          # Admin Dashboard & Orders Management
│   │   ├── cart/           # Shopping Cart & Checkout
│   │   ├── menu/           # Category & Product Detail routes
│   │   └── page.tsx        # Responsive Home Page
│   ├── components/
│   │   ├── admin/          # Admin UI tables & actions
│   │   ├── auth/           # Authentication forms
│   │   ├── cart/           # Cart view & Checkout widgets
│   │   ├── layout/         # Header, Footer, Mobile Navigation
│   │   ├── menu/           # Product cards & customizer modals
│   │   └── shared/         # Reusable buttons, badges, notifications
│   ├── data/               # Mock datasets (products, categories, reviews, orders)
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility helpers & formatting functions
│   ├── providers/          # CartProvider & ToastProvider contexts
│   ├── services/           # Mock API service abstraction layer
│   └── types/              # TypeScript interface definitions
├── .env.example            # Environment variables template
├── next.config.mjs         # Next.js configuration
├── tailwind.config.ts      # Custom Tailwind colors & theme extensions
└── tsconfig.json           # TypeScript configuration
```

---

## 🔧 Production Build & Quality Verification

Run the following commands to test type safety and create a production build:

```bash
# Typecheck TypeScript files without emitting code
npm run typecheck

# Build optimized production bundle
npm run build

# Start production server
npm start
```

---

## ⚙️ Recent Enhancements & Fixes

1. **Navigation Bar Color Contrast**:
   - Fixed an invalid Tailwind opacity syntax (`text-white/[0.08]0` -> `text-white/80`) in `Header.tsx`.
   - Ensures high-contrast, perfectly legible navigation text over dark hero backgrounds.

2. **Cart Sticky Sidebar Layout**:
   - Restructured `CartView.tsx` CSS Grid.
   - Separated top cart items and `Order Summary` sidebar from the bottom `"You may also like"` recommendations section, eliminating sticky element overlap.

3. **Cart Persistence & SPA Navigation**:
   - Enhanced `CartProvider.tsx` with a hydration-safe `isLoaded` flag to prevent `localStorage` from wiping on page refreshes.
   - Updated `StickyCartBar.tsx` to use Next.js `<Link>` for seamless client-side SPA routing.

---

## 🔌 Future Backend Integration

The current mock API layer resides in `src/services/mockApi.ts`. To connect to a live backend (Node.js/Express, MongoDB/Mongoose, or PostgreSQL):
1. Replace mock functions in `src/services/mockApi.ts` with API fetch/axios calls to your backend endpoints.
2. Update `NEXT_PUBLIC_SITE_URL` and API base URLs in `.env.local`.

---

## 📄 License

This project is created for **Chick N Chunks**. All rights reserved.
