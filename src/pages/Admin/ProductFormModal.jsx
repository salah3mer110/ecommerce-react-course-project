import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import {
  createProduct,
  updateProduct,
  selectAdminProducts,
  selectAdminProductsSaving,
} from "../../Redux/slices/adminSlice";

// Field names match the real Products schema (Mvc/models/productsmodel.js):
// title, price, description, category, image, qunt (quantity) — there is
// no "name" or "stock" field on the backend. `id` is a client-supplied
// unique number (not editable once created — the backend's updateProduct
// doesn't accept id in the body), so for new products we auto-assign the
// next free id instead of asking the user to pick one.
function ProductFormModal({ product, onClose }) {
  const dispatch = useDispatch();
  const products = useSelector(selectAdminProducts);
  const saving = useSelector(selectAdminProductsSaving);
  const isEditing = Boolean(product);

  const [form, setForm] = useState({
    title: product?.title ?? "",
    category: product?.category ?? "",
    price: product?.price ?? "",
    qunt: product?.qunt ?? "",
    description: product?.description ?? "",
    image: product?.image ?? "",
  });
  const [error, setError] = useState(null);

  function handleChange(field) {
    return (event) =>
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);

    const changes = {
      title: form.title.trim(),
      category: form.category.trim(),
      price: Number(form.price),
      qunt: Number(form.qunt),
      description: form.description.trim(),
      image: form.image.trim(),
    };

    if (
      !changes.title ||
      changes.title.length < 4 ||
      !changes.description ||
      !changes.category ||
      !changes.image ||
      Number.isNaN(changes.price) ||
      Number.isNaN(changes.qunt)
    ) {
      setError(
        "Title (4+ chars), description, category, a valid image URL, price, and quantity are all required.",
      );
      return;
    }

    let result;
    if (isEditing) {
      result = await dispatch(updateProduct({ id: product.id, changes }));
    } else {
      const nextId =
        products.length > 0 ? Math.max(...products.map((p) => p.id || 0)) + 1 : 1;
      result = await dispatch(createProduct({ id: nextId, ...changes }));
    }

    if (result.meta.requestStatus === "fulfilled") {
      onClose();
    } else {
      setError(result.payload ?? "Something went wrong.");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-md">
      <Card className="w-full max-w-2xl p-lg">
        <h3 className="mb-md text-headline-md font-bold text-on-surface">
          {isEditing ? "Edit Product" : "Add Product"}
        </h3>

        <form className="flex flex-col gap-md" onSubmit={handleSubmit}>
          <Input
            id="title"
            label="Title"
            value={form.title}
            onChange={handleChange("title")}
            required
          />
          <Input
            id="category"
            label="Category"
            value={form.category}
            onChange={handleChange("category")}
            required
          />
          <div className="grid gap-md sm:grid-cols-2">
            <Input
              id="price"
              label="Price"
              type="number"
              step="0.01"
              min="0"
              value={form.price}
              onChange={handleChange("price")}
              required
            />
            <Input
              id="qunt"
              label="Quantity"
              type="number"
              min="0"
              value={form.qunt}
              onChange={handleChange("qunt")}
              required
            />
          </div>
          <Input
            id="description"
            label="Description"
            value={form.description}
            onChange={handleChange("description")}
            required
          />
          <Input
            id="image"
            label="Image URL"
            value={form.image}
            onChange={handleChange("image")}
            placeholder="https://..."
            required
          />

          {error && <p className="text-label-sm text-error">{error}</p>}

          <div className="flex justify-end gap-sm">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : isEditing ? "Save Changes" : "Add Product"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

export default ProductFormModal;
