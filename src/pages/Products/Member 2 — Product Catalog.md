Member 2 — Product Catalog
Backend Tasks (Express)

Flesh out the product schema (productsmodel.js) with the fields the catalog needs (images, category, stock, etc.).
Build product APIs: list all, get one by id (productsrouts.js, productcontroller.js).
Add query params for search, filtering, and pagination.
Frontend Tasks (React)

Build out src/pages/Products/Products.jsx and src/pages/ProductDetails/ProductDetails.jsx (currently text-only placeholders).
Add a productsSlice (or RTK Query API slice) to fetch and cache catalog data.
Reuse ProductCard (src/components/ecommerce) for listing; extend it as needed for the details page.
Wire up the search input already in Navbar and add filter/pagination controls.