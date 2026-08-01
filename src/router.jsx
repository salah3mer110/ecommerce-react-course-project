import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";

const lazyPage = (importer) => ({
  lazy: async () => ({ Component: (await importer()).default }),
});

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, ...lazyPage(() => import("./pages/Home/Home")) },
      { path: "about", ...lazyPage(() => import("./pages/About/About")) },
      {
        path: "products",
        ...lazyPage(() => import("./pages/Products/Products")),
      },
      {
        path: "products/:id",
        ...lazyPage(() => import("./pages/ProductDetails/ProductDetails")),
      },
      {
        path: "categories",
        ...lazyPage(() => import("./pages/Categories/Categories")),
      },
      {
        path: "categories/:category",
        ...lazyPage(() => import("./pages/Categories/CategoryDetails")),
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "profile",
            ...lazyPage(() => import("./pages/Profile/Profile")),
          },
          { path: "cart", ...lazyPage(() => import("./pages/Cart/Cart")) },
          {
            path: "checkout",
            ...lazyPage(() => import("./pages/Checkout/Checkout")),
          },
          {
            path: "order-success",
            ...lazyPage(() => import("./pages/OrderSuccess/OrderSuccess")),
          },
        ],
      },
    ],
  },
  { path: "/login", ...lazyPage(() => import("./pages/Auth/Login")) },
  { path: "/register", ...lazyPage(() => import("./pages/Auth/Register")) },
  {
    path: "/admin",
    element: <AdminRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          {
            path: "dashboard",
            ...lazyPage(() => import("./pages/Admin/Dashboard")),
          },
        ],
      },
    ],
  },
  { path: "*", ...lazyPage(() => import("./pages/NotFound/NotFound")) },
]);

export default router;
