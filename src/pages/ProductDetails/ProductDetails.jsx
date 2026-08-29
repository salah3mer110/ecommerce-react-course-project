import { Link, useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiArrowLeft, FiCheckCircle, FiShoppingCart, FiStar, FiCheck } from "react-icons/fi";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import ProductCard from "../../components/ecommerce/ProductCard";
import { fetchProducts } from "../../Redux/slices/ProductsSlice";
import { addToCart } from "../../Redux/slices/cartSlice";
import { useRequireAuth } from "../../hooks/useRequireAuth";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.productsR);
  const { isAuthenticated, requireAuth } = useRequireAuth();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!data.length && !loading) {
      dispatch(fetchProducts());
    }
  }, [data.length, dispatch, loading]);

  const product = useMemo(
    () => data.find((item) => String(item.id) === String(id)),
    [data, id]
  );

  const handleAddToCart = () => {
    if (!product) return;
    // Guests get sent to /login instead — the cart lives on the server.
    requireAuth(() => {
      dispatch(addToCart({ 
        product: { 
          id: product.id, 
          title: product.title, 
          category: product.category, 
          price: product.price, 
          image: product.image, 
          rating: product.rating 
        }, 
        quantity: 1 
      }));
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    });
  };

  const relatedProducts = useMemo(() => {
    if (!product) {
      return [];
    }

    return data
      .filter((item) => item.id !== product.id && item.category === product.category)
      .slice(0, 4);
  }, [data, product]);

  if (loading && !product) {
    return (
      <div className="mx-auto max-w-7xl px-gutter py-lg">
        <Card className="overflow-hidden p-0">
          <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="h-120 animate-pulse bg-surface-container" />
            <div className="space-y-6 p-lg">
              <div className="h-6 w-1/3 rounded-full bg-surface-container" />
              <div className="h-12 w-4/5 rounded-full bg-surface-container" />
              <div className="h-4 w-full rounded-full bg-surface-container" />
              <div className="h-4 w-5/6 rounded-full bg-surface-container" />
              <div className="h-24 rounded-2xl bg-surface-container" />
            </div>
          </div>
        </Card>
      </div>
    );
  }

  if (error && !product) {
    return (
      <div className="mx-auto max-w-3xl px-gutter py-xl text-center">
        <Badge tone="error" className="mb-md">
          loading failed
        </Badge>
        <h1 className="mb-sm text-display-lg-mobile text-on-surface md:text-display-lg">
          Product details are unavailable.
        </h1>
        <p className="mb-lg text-body-lg text-on-surface-variant">
          {error}
        </p>
        <Link to="/products">
          <Button type="button" variant="primary" className="gap-2">
            <FiArrowLeft />
            Back to Products
          </Button>
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-gutter py-xl text-center">
        <Badge tone="neutral" className="mb-md">
          not found
        </Badge>
        <h1 className="mb-sm text-display-lg-mobile text-on-surface md:text-display-lg">
          We could not find that product.
        </h1>
        <p className="mb-lg text-body-lg text-on-surface-variant">
          The product may have been removed or the link is invalid.
        </p>
        <Link to="/products">
          <Button type="button" variant="primary" className="gap-2">
            <FiArrowLeft />
            Back to Products
          </Button>
        </Link>
      </div>
    );
  }

  const price = Number(product.price || 0).toFixed(2);
  const rating = product.rating?.rate ? Number(product.rating.rate).toFixed(1) : null;
  const reviewCount = product.rating?.count ?? null;

  return (
    <div className="mx-auto max-w-7xl px-gutter py-lg">
      <div className="mb-lg flex flex-wrap items-center justify-between gap-sm">
        <Link to="/products" className="inline-flex items-center gap-2 text-body-md font-semibold text-primary hover:underline">
          <FiArrowLeft />
          Back to catalog
        </Link>
        <div className="flex flex-wrap gap-sm">
          <Badge tone="primary">{product.category}</Badge>
          {rating ? (
            <Badge tone="neutral" className="gap-1">
              <FiStar />
              {rating} rating
            </Badge>
          ) : null}
        </div>
      </div>

      <section className="grid gap-lg lg:grid-cols-[1.1fr_0.9fr] ">
        <Card className="overflow-hidden p-0 shadow-level2">
          <div className="relative bg-linear-to-br from-surface-container-low via-surface-container-lowest to-surface-container p-lg sm:p-xl lg:sticky lg:top-24">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.14),transparent_40%)]" />
            <div className="relative flex min-h-140 items-center justify-center rounded-3xl bg-surface-container-lowest/70 p-lg sm:p-xl">
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full max-w-140 object-contain drop-shadow-2xl"
                loading="eager"
              />
            </div>
          </div>
        </Card>

        <div className="space-y-md">
          <Card className="p-md sm:p-lg">
            <Badge tone="primary" className="mb-md">
              product spotlight
            </Badge>
            <h1 className="mb-sm text-display-lg-mobile text-on-surface md:text-display-lg">
              {product.title}
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              {product.description}
            </p>

            <div className="mt-lg flex flex-wrap items-end gap-md border-t border-outline-variant pt-md">
              <div>
                <p className="text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Price
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-display-lg-mobile text-primary md:text-display-lg">
                    ${price}
                  </span>
                </div>
              </div>
              {reviewCount !== null ? (
                <div className="rounded-2xl bg-surface-container-low px-md py-sm text-on-surface-variant">
                  <p className="text-label-sm uppercase tracking-wider">Reviews</p>
                  <p className="text-body-md font-semibold text-on-surface">{reviewCount}</p>
                </div>
              ) : null}
            </div>

            <div className="mt-lg grid gap-sm sm:grid-cols-1">
              <Button 
                type="button" 
                variant="primary" 
                className={`w-full gap-2 py-4 text-body-lg transition-colors ${
                  added ? "bg-primary-container text-white" : ""
                }`}
                onClick={handleAddToCart}
              >
                {added ? <FiCheck /> : <FiShoppingCart />}
                {added
                  ? "Added!"
                  : isAuthenticated
                    ? "Add to Cart"
                    : "Sign in to Add to Cart"}
              </Button>
            </div>

            <div className="mt-lg grid gap-sm sm:grid-cols-3">
              <div className="rounded-2xl bg-surface-container-low p-md">
                <p className="text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Category
                </p>
                <p className="mt-1 text-body-md font-semibold text-on-surface">{product.category}</p>
              </div>
              <div className="rounded-2xl bg-surface-container-low p-md">
                <p className="text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Rating
                </p>
                <p className="mt-1 text-body-md font-semibold text-on-surface">
                  {rating ? `${rating}/5` : "No rating"}
                </p>
              </div>
              <div className="rounded-2xl bg-surface-container-low p-md">
                <p className="text-label-sm uppercase tracking-wider text-on-surface-variant">
                  Availability
                </p>
                <p className="mt-1 inline-flex items-center gap-2 text-body-md font-semibold text-on-surface">
                  <FiCheckCircle className="text-primary" />
                  In stock
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-md sm:p-lg">
            <h2 className="text-headline-md text-on-surface">Product Details</h2>
            <div className="mt-md space-y-md text-body-md leading-7 text-on-surface-variant">
              <p>
                This product page is powered directly from the global products store, so the title, image, category, description, and rating all come from the API response.
              </p>
              <p>
                The layout is optimized for a clean purchase decision: a large image preview, supporting context, and actionable controls placed in the right visual hierarchy.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {relatedProducts.length > 0 ? (
        <section className="mt-xl">
          <div className="mb-md flex items-end justify-between gap-sm">
            <div>
              <h2 className="text-headline-md text-on-surface">Related Products</h2>
              <p className="text-body-md text-on-surface-variant">
                More items from the same category.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                id={item.id}
                name={item.title}
                category={item.category}
                price={Number(item.price || 0).toFixed(2)}
                image={item.image}
                rating={item.rating}
                badge={item.rating?.rate >= 4.5 ? "TOP RATED" : undefined}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default ProductDetails;
