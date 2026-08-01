import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { FiCheck, FiShoppingCart } from "react-icons/fi";
import Card from "../common/Card";
import { selectIsAuthenticated } from "../../Redux/slices/authSlice";

function ProductCard({ id, name, category, price, compareAtPrice, badge }) {
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const [added, setAdded] = useState(false);

  function handleAddToCart(event) {
    event.stopPropagation();

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <Card
      onClick={() => navigate(`/products/${id}`)}
      className="cursor-pointer overflow-hidden"
    >
      <div className="relative flex h-64 items-center justify-center bg-surface-container-low">
        <FiShoppingCart className="text-4xl text-outline-variant" />
        {badge && (
          <span
            className={`absolute top-3 left-3 rounded-full px-3 py-1 text-label-sm text-white ${
              badge === "SALE" ? "bg-error" : "bg-primary-container"
            }`}
          >
            {badge}
          </span>
        )}
      </div>
      <div className="p-md">
        <h4 className="mb-1 text-body-md font-bold text-on-surface">{name}</h4>
        <p className="mb-md text-label-sm text-on-surface-variant">
          {category}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-headline-md text-primary">${price}</span>
            {compareAtPrice && (
              <span className="ml-1 text-xs text-on-surface-variant line-through">
                ${compareAtPrice}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${name} to cart`}
            className={`rounded-lg p-2 transition-colors ${
              added
                ? "bg-primary-container text-white"
                : "bg-surface-container-highest hover:bg-primary-container hover:text-white"
            }`}
          >
            {added ? <FiCheck /> : <FiShoppingCart />}
          </button>
        </div>
      </div>
    </Card>
  );
}

export default ProductCard;
