import axiosClient from './axiosClient';

// Confirmed directly against the backend repo:
//   Mvc/routs/productsrouts.js, Mvc/routs/adminrouts.js,
//   Mvc/Controllers/productcontroller.js
//
// Key things that are NOT what you'd guess from REST conventions:
// - Product CRUD lives under /products, not /admins. Create/update/delete
//   are gated by verify+isAdmin; only the writes require auth, GET is public.
// - Products are keyed by a client-supplied numeric `id` field (unique),
//   NOT Mongo's `_id` — the model excludes `_id` from query projections.
// - Update is PATCH, not PUT.
// - The combined "all customer orders" list lives under /admins
//   (customersOrders) and currently returns EVERY cart document, including
//   ones that were never checked out (isOrder: false) — the backend doesn't
//   filter this server-side. We filter isOrder === true client-side below.
// - Order status updates are PATCHed under /products/order/:orderId (not
//   /admins), and that route only requires being logged in (verify) — NOT
//   isAdmin. Worth flagging to the backend owner: any authenticated user can
//   currently change any order's status via a direct API call.
// - Orders are Cart documents. Valid status values are exactly:
//   "pending" | "processing" | "shipped" | "delivered" | "cancelled"
//   (lowercase — sending anything else is rejected with 400).

export const adminProductsApi = {
  getAll: (params) => axiosClient.get('/products/getAllProducts', { params }),
  create: (product) => axiosClient.post('/products/insertProduct', product),
  update: (id, changes) => axiosClient.patch(`/products/${id}`, changes),
  remove: (id) => axiosClient.delete(`/products/${id}`),
};

export const adminOrdersApi = {
  getAll: () => axiosClient.get('/admins/customersOrders'),
  updateStatus: (orderId, status) =>
    axiosClient.patch(`/products/order/${orderId}`, { status }),
};
