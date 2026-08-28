# Contributing — Read This Before You Touch Anything

This doc exists because you're probably going to prompt an AI assistant to write most of your feature, and that assistant has never seen this repo before. It doesn't know the design tokens exist, doesn't know which files are shared, and will happily invent a second `Button` component if you let it. This doc is the context you paste in so it doesn't.

If you only read one section, read **§3 (patterns to copy)** and **§4 (files you don't touch)**.

## 0. Before you write any code

```bash
npm install
npm run dev     # http://localhost:5173
npm run lint    # must pass before you open a PR
```

Create a `.env` with `VITE_API_URL=http://localhost:3001` (or wherever the backend is running) and run the backend repo alongside this one.

Open `README.md` and find your row in the **Task Distribution** table. That's your feature. Everything below is about *how* to build it without breaking everyone else's branch.

## 1. Do / Don't

**Do**
- Work only inside your own page folder (`src/pages/<YourPage>/`) and your own new files (a new slice, a new component that only your page uses).
- Reuse `src/components/common/*` (`Button`, `Input`, `Card`, `Badge`) instead of writing new ones.
- Use the Tailwind theme tokens already defined in `src/index.css` (`primary`, `on-surface`, `surface-container-low`, spacing like `gap-md`/`p-lg`, radii like `rounded-lg`, etc.) — never a raw hex color or arbitrary px value.
- Follow the Redux Toolkit pattern already in `src/Redux/slices/authSlice.js` if you're adding a slice.
- Run `npm run lint` and fix everything before you say a task is done.
- Open a PR from a `feature/*` branch. No direct pushes to `main`.

**Don't**
- Don't add a second component library, a second CSS framework, or inline `style={{}}` colors "just for this page."
- Don't edit `router.jsx` to add a `<Routes>`/`<Route>` block of your own — every route already exists there as a stub pointing at your placeholder page. If your route is missing, ask, don't reinvent the routing setup.
- Don't touch files listed in §4 without pinging the team lead first — several people's branches depend on those staying stable.
- Don't let the AI "helpfully" restructure folders, rename existing components, or add a UI kit/npm package nobody agreed on.

## 2. Where things live

```
src/pages/<Feature>/<Feature>.jsx   ← you're almost certainly editing one of these
src/components/common/              ← Button, Input, Card, Badge — reuse, don't duplicate
src/components/ecommerce/           ← ProductCard and other product-specific pieces
src/components/layout/              ← Navbar, Footer — shared, ask before editing
src/layouts/                        ← MainLayout, AdminLayout — shared, ask before editing
src/routes/                         ← ProtectedRoute, AdminRoute — shared, ask before editing
src/Redux/slices/                   ← one file per feature's state (authSlice.js exists; add yours)
src/router.jsx                      ← the route tree — shared, ask before editing
src/index.css                       ← design tokens (@theme) — shared, ask before editing
```

Your placeholder page (e.g. `src/pages/Products/Products.jsx`) currently just returns `<div>Products</div>`. That's the file you're replacing with real UI.

## 3. Patterns to copy, not reinvent

**A real page already exists as a reference:** `src/pages/Home/Home.jsx` (static content) and `src/pages/Auth/Login.jsx` (form + Redux + validation + navigation). Copy their shape, don't start from a blank file.

**UI primitives — their actual APIs:**

```jsx
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";

<Button variant="primary" /* or "secondary" */ className="...">Buy Now</Button>
<Input id="email" label="Email address" rightIcon={<FiMail />} value={v} onChange={...} />
<Card className="p-md">...</Card>
<Badge tone="primary" /* or "error" | "neutral" */>In stock</Badge>
```

**Redux slice pattern — copy `authSlice.js`'s shape:** `createSlice` + `createAsyncThunk` for API calls, selectors exported alongside the slice (`selectX`), register the reducer in `src/Redux/store/store.js`.

**Routing — your route already exists.** Check `src/router.jsx`: your page is already wired in as a lazy-loaded route (and already wrapped in `ProtectedRoute` if it needs auth). You don't need to add routing code — just build the component the route points at. If a route is genuinely missing, ask instead of adding your own `<Routes>` tree.

## 4. Files you should NOT edit without asking first

These are shared across everyone's branches — editing them without coordinating is the #1 way to cause merge conflicts and silently break someone else's page:

- `src/components/layout/Navbar.jsx`, `src/components/layout/Footer.jsx`
- `src/layouts/MainLayout.jsx`, `src/layouts/AdminLayout.jsx`
- `src/routes/ProtectedRoute.jsx`, `src/routes/AdminRoute.jsx`
- `src/router.jsx`
- `src/index.css` (the `@theme` token block)
- `src/components/common/*` (Button/Input/Card/Badge) — if one is missing a prop you need, ask for it to be added rather than forking it

If your feature genuinely needs a change here (e.g. a nav link for your new page), say so — it's usually a one-line change someone can make fast, instead of a silent edit that conflicts with four other branches touching the same file.

## 5. If you're using an AI assistant (Claude, Copilot, Cursor, etc.)

Paste this at the start of your session so the model doesn't reinvent the design system:

```
I'm working in an existing React 19 + Vite + Redux Toolkit + Tailwind CSS v4 +
React Router v7 (data router) e-commerce project. Rules:

- Only edit files inside src/pages/<my feature>/ and, if needed, a new file
  in src/Redux/slices/. Don't touch src/router.jsx, src/layouts/,
  src/routes/, src/components/layout/, or src/index.css.
- Reuse src/components/common/Button.jsx, Input.jsx, Card.jsx, Badge.jsx —
  don't create new button/input/card components.
- Use only the Tailwind theme tokens already defined in src/index.css
  (@theme block) — no raw hex colors, no arbitrary px values.
- For Redux state, follow the pattern in src/Redux/slices/authSlice.js
  (createSlice + createAsyncThunk + exported selectors).
- My route already exists in src/router.jsx pointing at my page file —
  don't add new routing code.
- Run `npm run lint` after every change and fix all errors before finishing.

Here's the file I'm replacing: [paste your placeholder page]
Here's the pattern to follow: [paste Home.jsx or Login.jsx, and authSlice.js if adding state]
```

Then paste your actual placeholder file and the reference file(s) above so it has real code to pattern-match against, not just a description.

## 6. Before opening a PR

- [ ] `npm run lint` passes
- [ ] `npm run build` passes
- [ ] You only touched your page/slice (or you flagged shared-file changes to the team lead first)
- [ ] Branch is `feature/<your-feature-name>`, not `main`
- [ ] PR description says what backend endpoint(s) it expects, so the reviewer can check the contract matches

## 7. Questions / API contract mismatches

Check the **Data Agreement** note in `README.md`. If the backend response shape doesn't match what you assumed, that's a quick message to whoever owns that endpoint — not something to silently work around in the frontend.
