import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiCheck, FiShoppingCart, FiStar } from "react-icons/fi";
import Card from "../common/Card";

import { useDispatch } from "react-redux";
import { addToCart } from "../../Redux/slices/cartSlice";
import { useRequireAuth } from "../../hooks/useRequireAuth";

function ProductCard({
  id,
  name,
  category,
  price,
  compareAtPrice,
  badge,
  image,
  rating,
}) {
  const { isAuthenticated, requireAuth } = useRequireAuth();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  function handleAddToCart(event) {
    event.stopPropagation();

    // Guests get sent to /login instead — the cart lives on the server.
    requireAuth(() => {
      dispatch(
        addToCart({
          product: { id, title: name, category, price, image, rating },
          quantity: 1,
        }),
      );

      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    });
  }

  return (
    <Card
      onClick={() => navigate(`/products/${id}`)}
      className="group cursor-pointer overflow-hidden border-outline-variant bg-surface-container-lowest transition-all duration-300 hover:-translate-y-1 hover:shadow-level3"
    >
      <div className="relative aspect-4/3 overflow-hidden bg-surface-container-low">
        {image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-contain p-lg transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <FiShoppingCart className="text-4xl text-outline-variant" />
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-on-background/10 to-transparent" />
        {badge && (
          <span
            className={`absolute top-3 left-3 rounded-full px-3 py-1 text-label-sm text-white ${
              badge === "SALE" ? "bg-error" : "bg-primary-container"
            }`}
          >
            {badge}
          </span>
        )}
        {rating?.rate ? (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-surface-container-lowest/90 px-3 py-1 text-label-sm text-on-surface shadow-level2">
            <FiStar className="text-amber-500" />
            {Number(rating.rate).toFixed(1)}
          </span>
        ) : null}
      </div>
      <div className="p-md">
        <h4 className="mb-1 line-clamp-2 text-body-md font-bold text-on-surface">
          {name}
        </h4>
        <p className="mb-md text-label-sm uppercase tracking-wider text-on-surface-variant">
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
            aria-label={
              isAuthenticated
                ? `Add ${name} to cart`
                : `Sign in to add ${name} to cart`
            }
            title={isAuthenticated ? "Add to cart" : "Sign in to add to cart"}
            className={`cursor-pointer rounded-lg p-2 transition-colors ${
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
