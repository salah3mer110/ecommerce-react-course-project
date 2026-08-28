# 🛒 ShopEase — E-commerce Project (React & Node.js/Express)

Welcome to the team's graduation/training project. This document details the project structure, required features, and the distribution of tasks among the five team members to ensure a smooth and professional workflow.

This repo is the **frontend**. The backend lives in a separate repo (`E-commerce-Project-Node.js-`).

## 🛠️ Tech Stack

**Frontend:** React 19 (Vite), Redux Toolkit (state management), Tailwind CSS v4, React Router v7 (data router, route-level lazy loading)

**Backend:** Node.js, Express.js

**Database:** MongoDB (Mongoose)

**Authentication:** JWT (JSON Web Tokens) & Bcrypt (for password hashing)

## 🚀 Getting Started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build
npm run lint      # run ESLint
```

Create a `.env` file in the project root pointing at your local backend:

```
VITE_API_URL=http://localhost:3001
```

If `VITE_API_URL` isn't set, it defaults to `http://localhost:3001` (see `src/Redux/slices/authSlice.js`). Run the backend repo alongside this one for login/register to work.

## 📐 Architecture & Structure

The project is organized to keep concerns separated and features easy to locate.

- **Backend:** 3-tier architecture (Routes → Controllers → Services/Models).
- **Frontend:** Feature-oriented pages under `src/pages`, with shared building blocks (UI primitives, layouts, route guards) factored out so every page composes the same system instead of reinventing it.

### 1. Backend Folder Structure (Express)

```
E-commerce-Project-Node.js-/
├── Mvc/
│   ├── config/             # Database connection and environment variables
│   ├── middleware/         # auth.js (JWT guard), validator.js
│   ├── models/             # usermodel, productsmodel, CartModel, usertype
│   ├── routs/               # auth.routes, userrouts, productsrouts, cartRoutes, adminrouts, userTypesroutes
│   ├── Controllers/         # usercontroller, productcontroller, usertypecontroller
│   └── validators/
└── app.js                   # main entry point for the server
```

### 2. Frontend Folder Structure (React)

```
src/
├── components/
│   ├── common/              # Reusable UI primitives: Button, Input, Card, Badge
│   ├── layout/               # Navbar, Footer
│   ├── auth/                 # AuthLayout (shared shell for Login/Register)
│   └── ecommerce/            # Product-specific components: ProductCard, ...
├── layouts/                  # MainLayout (Navbar+Footer+Outlet), AdminLayout
├── routes/                   # ProtectedRoute, AdminRoute (route guards)
├── pages/
│   ├── Home/, About/
│   ├── Auth/                 # Login, Register
│   ├── Products/, ProductDetails/
│   ├── Cart/, Checkout/, OrderSuccess/
│   ├── Profile/
│   ├── Admin/                # Dashboard
│   └── NotFound/
├── Redux/
│   ├── store/                # store.js
│   └── slices/                # authSlice.js, ...
├── assets/images/
├── router.jsx                 # createBrowserRouter route tree, lazy-loaded pages
├── App.jsx                    # <RouterProvider />
└── index.css                  # Tailwind v4 @theme — design tokens
```

## 👥 Task Distribution

Tasks are divided using a **Vertical Slicing (Full-Stack)** system. Each member owns a complete feature across both backend and frontend, to minimize hand-off delays and give everyone the full picture of their feature's data flow.

### Member 1 (Team Lead) — Core, Auth & Users

**Already done:**

- Repo setup for both sides; connected the frontend to the backend via `VITE_API_URL`.
- Backend: user model, auth routes/controller, and JWT middleware scaffolded (`usermodel.js`, `auth.routes.js`, `userrouts.js`, `usercontroller.js`, `middleware/auth.js`).
- Frontend project scaffold: Vite + React, ESLint config.
- Tailwind v4 design tokens for the whole app — colors, type scale, radii, spacing, shadows — defined in `src/index.css` (`@theme`), plus Inter font loading.
- Reusable UI primitives: `Button`, `Input`, `Card`, `Badge` (`src/components/common`).
- Shared layout: `Navbar`, `Footer` (`src/components/layout`), `MainLayout` and `AdminLayout` (`src/layouts`).
- Auth flow: `AuthLayout` shell, `Login` and `Register` pages (with confirm-password validation), wired to `authSlice` (`login`/`register` thunks, JWT persisted to `localStorage` with expiry check).
- Redux store setup (`src/Redux/store`).
- React Router v7 **data router** with route-level lazy loading (`src/router.jsx`), replacing the old `<BrowserRouter>`/`<Routes>` setup.
- Route guards: `ProtectedRoute` (redirects unauthenticated users to `/login`) and `AdminRoute` (redirects non-admins).
- `Home` page: hero, category grid, featured products, promo banner — wired to real images and the shared UI primitives.
- `ProductCard` component with an add-to-cart micro-interaction.
- `NotFound` page.
- Placeholder pages scaffolded and routed for every other member to build into: `About`, `Products`, `ProductDetails`, `Cart`, `Checkout`, `OrderSuccess`, `Profile`, `Admin/Dashboard`.

**Ongoing:** code review on incoming PRs, keeping shared primitives/layouts/guards consistent as other members build on top of them, unblocking merge conflicts in shared files (`Navbar`, `router.jsx`, `authSlice`).

### Member 2 — Product Catalog

**Backend Tasks (Express)**
- Flesh out the product schema (`productsmodel.js`) with the fields the catalog needs (images, category, stock, etc.).
- Build product APIs: list all, get one by id (`productsrouts.js`, `productcontroller.js`).
- Add query params for search, filtering, and pagination.

**Frontend Tasks (React)**
- Build out `src/pages/Products/Products.jsx` and `src/pages/ProductDetails/ProductDetails.jsx` (currently text-only placeholders).
- Add a `productsSlice` (or RTK Query API slice) to fetch and cache catalog data.
- Reuse `ProductCard` (`src/components/ecommerce`) for listing; extend it as needed for the details page.
- Wire up the search input already in `Navbar` and add filter/pagination controls.

### Member 3 — Shopping Cart

**Backend Tasks (Express)**
- Flesh out the cart schema (`CartModel.js`).
- Build endpoints to add, update, and remove items, linked to the user ID (`cartRoutes.js`).

**Frontend Tasks (React)**
- Build out `src/pages/Cart/Cart.jsx` (currently a placeholder).
- Add a `cartSlice` in Redux Toolkit for cart state; wire the cart icon in `Navbar` to show a live item count.
- Persist cart state to `localStorage` for guests; sync with the backend once authenticated.
- Calculate totals and tax.

### Member 4 — Checkout & Orders

**Backend Tasks (Express)**
- Design an order schema (linking user, products, address, status) — doesn't exist yet, build from scratch.
- Build an API to create an order: clear the cart and deduct stock on confirmation.
- Build an API to fetch a given user's orders.

**Frontend Tasks (React)**
- Build out `src/pages/Checkout/Checkout.jsx` — shipping form with strict validation (currently a placeholder).
- Process order confirmation and redirect to `src/pages/OrderSuccess/OrderSuccess.jsx` (currently a placeholder).
- Build out `src/pages/Profile/Profile.jsx` to show order history (currently a placeholder).

### Member 5 — Admin Dashboard

**Backend Tasks (Express)**
- Flesh out admin middleware to protect management routes (`adminrouts.js`).
- Build admin CRUD APIs for products (add/edit/delete).
- Build an API to update order status (e.g. Pending → Shipped).

**Frontend Tasks (React)**
- Build out `src/pages/Admin/Dashboard.jsx` (currently a placeholder) — it's already gated by `AdminRoute` + `AdminLayout`, so just build the screens inside it.
- CRUD forms to add/edit products.
- A table to manage customer orders and update their status.

> Note: `AdminRoute` currently checks `user?.role === "admin"` — the backend user model needs to actually return a `role` field for this to work end-to-end.

## 🚀 Git & Collaboration Workflow

**Branching Strategy:**
- The `main` branch is protected — direct pushing is strictly prohibited.
- Each member creates a dedicated branch for the feature they're working on: `git checkout -b feature/your-feature-name`.

**Pull Requests (PRs):**
- After finishing and testing a feature locally, push the branch and open a PR.
- The Team Lead or another member reviews the code before merging — no self-merges.

**Data Agreement:**
- Before writing frontend code against an endpoint, check the actual response shape the backend returns and agree on naming (e.g. `name` vs `title`) with whoever owns that backend route.
- Keep response shapes documented as you build them (a shared `docs/api-contracts.md`, or JSDoc comments near each Redux slice's thunk, works fine for a plain-JS project like this one) so nobody has to reverse-engineer another member's endpoint from the network tab.
