import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import ProductFormModal from "./ProductFormModal";
import {
  fetchAdminProducts,
  deleteProduct,
  selectAdminProducts,
  selectAdminProductsLoading,
  selectAdminProductsError,
} from "../../Redux/slices/adminSlice";

function ProductsPanel() {
  const dispatch = useDispatch();
  const products = useSelector(selectAdminProducts);
  const loading = useSelector(selectAdminProductsLoading);
  const error = useSelector(selectAdminProductsError);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    // The backend defaults to a page of 12 products (getAllProducts). The
    // admin view needs the WHOLE catalog — both to actually manage every
    // product, and because the "next id" auto-assigned when creating a
    // product is computed from whatever's currently loaded; a partial page
    // could compute a duplicate id once there are more than 12 products.
    // 100 is the backend's own hard cap on `limit`.
    dispatch(fetchAdminProducts({ limit: 100 }));
  }, [dispatch]);

  function openCreateModal() {
    setEditingProduct(null);
    setModalOpen(true);
  }

  function openEditModal(product) {
    setEditingProduct(product);
    setModalOpen(true);
  }

  function handleDelete(product) {
    if (window.confirm(`Delete "${product.title}"? This can't be undone.`)) {
      dispatch(deleteProduct(product.id));
    }
  }

  return (
    <div className="flex flex-col gap-md">
      <div className="flex items-center justify-between">
        <h2 className="text-headline-md font-bold text-on-surface">Products</h2>
        <Button onClick={openCreateModal} className="gap-sm">
          <FiPlus /> Add Product
        </Button>
      </div>

      {error && <p className="text-label-sm text-error">{error}</p>}

      <Card className="overflow-x-auto p-0">
        <table className="w-full text-left text-body-md">
          <thead className="bg-surface-container-low text-label-sm uppercase text-on-surface-variant">
            <tr>
              <th className="px-md py-3">Image</th>
              <th className="px-md py-3">Name</th>
              <th className="px-md py-3">Category</th>
              <th className="px-md py-3">Price</th>
              <th className="px-md py-3">Stock</th>
              <th className="px-md py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={6} className="px-md py-lg text-center text-on-surface-variant">
                  Loading products...
                </td>
              </tr>
            )}
            {!loading && products.length === 0 && (
              <tr>
                <td colSpan={6} className="px-md py-lg text-center text-on-surface-variant">
                  No products yet.
                </td>
              </tr>
            )}
            {!loading &&
              products.map((product) => {
                const stock = Number(product.qunt ?? 0);
                return (
                  <tr key={product.id} className="border-t border-outline-variant">
                    <td className="px-md py-3">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-12 w-12 rounded-lg border border-outline-variant object-cover"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <span className="text-label-sm text-on-surface-variant">—</span>
                      )}
                    </td>
                    <td className="px-md py-3">{product.title}</td>
                    <td className="px-md py-3">{product.category ?? "—"}</td>
                    <td className="px-md py-3">
                      ${Number(product.price ?? 0).toFixed(2)}
                    </td>
                    <td className="px-md py-3">
                      <Badge tone={stock > 0 ? "primary" : "error"}>
                        {stock > 0 ? `${stock} in stock` : "Out of stock"}
                      </Badge>
                    </td>
                    <td className="px-md py-3">
                      <div className="flex justify-end gap-sm">
                        <button
                          onClick={() => openEditModal(product)}
                          className="text-outline-variant hover:text-primary"
                          aria-label="Edit product"
                        >
                          <FiEdit2 />
                        </button>
                        <button
                          onClick={() => handleDelete(product)}
                          className="text-outline-variant hover:text-error"
                          aria-label="Delete product"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </Card>

      {modalOpen && (
        <ProductFormModal product={editingProduct} onClose={() => setModalOpen(false)} />
      )}
    </div>
  );
}

export default ProductsPanel;
