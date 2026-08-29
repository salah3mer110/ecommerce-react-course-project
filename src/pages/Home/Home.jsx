import { useMemo } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FiArrowRight, FiChevronRight, FiClock, FiGrid } from "react-icons/fi";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import ProductCard from "../../components/ecommerce/ProductCard";
import heroImage from "../../assets/images/hero.jpg";
import discountImage from "../../assets/images/discount.jpg";
import { buildCategories } from "../../utils/categories";

const featuredCount = 4;
const categoryCount = 3;

function formatCurrency(price) {
  return Number(price || 0).toFixed(2);
}

function CategoryTile({ category, large = false, className = "" }) {
  return (
    <Link
      to={`/categories/${category.slug}`}
      className={`group/tile relative block h-64 cursor-pointer overflow-hidden rounded-xl border border-outline-variant md:h-auto ${className}`}
    >
      {category.image ? (
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover/tile:scale-110"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-container">
          <FiGrid className="text-4xl text-outline-variant" />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 to-transparent" />
      <div className={`absolute text-white ${large ? "bottom-6 left-6" : "bottom-4 left-4"}`}>
        <h3 className="text-headline-md capitalize">{category.name}</h3>
        <p className="text-white/80">
          {category.count} {category.count === 1 ? "product" : "products"}
        </p>
      </div>
    </Link>
  );
}

function Home() {
  const { data, loading, error } = useSelector((state) => state.productsR);

  // "Featured" = the best-rated products the catalog has to offer.
  const featuredProducts = useMemo(() => {
    return [...data]
      .sort((left, right) => (right.rating?.rate ?? 0) - (left.rating?.rate ?? 0))
      .slice(0, featuredCount);
  }, [data]);

  // The showcase below fits one large tile plus two stacked ones, so take the
  // categories carrying the most products.
  const [primaryCategory, ...secondaryCategories] = useMemo(
    () => buildCategories(data).slice(0, categoryCount),
    [data],
  );

  return (
    <>
      <section className="mx-auto max-w-7xl px-gutter py-lg">
        <div className="group relative h-[600px] w-full overflow-hidden rounded-xl shadow-level2">
          <img
            src={heroImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-on-background/30 to-transparent" />
          <div className="absolute inset-0 z-20 flex flex-col justify-center px-lg md:px-xl">
            <span className="mb-md inline-block w-fit rounded-full bg-primary-container/90 px-4 py-1 text-label-sm uppercase tracking-widest text-on-primary-container">
              New Arrival 2026
            </span>
            <h1 className="mb-sm text-display-lg-mobile text-white md:text-display-lg">
              Elevate Your Everyday Style
            </h1>
            <p className="mb-lg text-body-lg text-white/90">
              Discover a curated collection of premium products designed for
              the modern lifestyle. Quality meets sophisticated design.
            </p>
            <div>
              <Link to="/products">
                <Button variant="primary" className="group/btn gap-2">
                  Shop Now
                  <FiArrowRight className="transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-gutter py-xl">
        <div className="mb-lg flex items-end justify-between">
          <div>
            <h2 className="text-headline-md text-on-surface">
              Browse by Category
            </h2>
            <p className="text-body-md text-on-surface-variant">
              Handpicked selections for every corner of your life.
            </p>
          </div>
          <Link
            to="/categories"
            className="flex items-center gap-1 font-bold text-primary hover:underline"
          >
            View All <FiChevronRight />
          </Link>
        </div>

        {loading ? (
          <div className="grid h-auto grid-cols-1 gap-md md:h-[500px] md:grid-cols-12">
            <div className="h-64 animate-pulse rounded-xl bg-surface-container md:col-span-8 md:h-auto" />
            <div className="grid grid-rows-2 gap-md md:col-span-4">
              <div className="h-64 animate-pulse rounded-xl bg-surface-container md:h-auto" />
              <div className="h-64 animate-pulse rounded-xl bg-surface-container md:h-auto" />
            </div>
          </div>
        ) : primaryCategory ? (
          <div className="grid h-auto grid-cols-1 gap-md md:h-[500px] md:grid-cols-12">
            <CategoryTile
              category={primaryCategory}
              large
              className={
                secondaryCategories.length > 0 ? "md:col-span-8" : "md:col-span-12"
              }
            />
            {secondaryCategories.length > 0 && (
              <div
                className={`grid gap-md md:col-span-4 ${
                  secondaryCategories.length > 1 ? "grid-rows-2" : "grid-rows-1"
                }`}
              >
                {secondaryCategories.map((category) => (
                  <CategoryTile key={category.name} category={category} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <Card className="mx-auto max-w-2xl p-xl text-center">
            <h3 className="mb-sm text-headline-md text-on-surface">
              {error ? "We could not load the categories." : "No categories yet."}
            </h3>
            <p className="mb-lg text-body-md text-on-surface-variant">
              {typeof error === "string"
                ? error
                : "Categories appear here once products are added to the catalog."}
            </p>
            <Link to="/products">
              <Button variant="primary">Browse All Products</Button>
            </Link>
          </Card>
        )}
      </section>

      <section className="bg-surface-container-low py-xl">
        <div className="mx-auto max-w-7xl px-gutter">
          <div className="mb-xl text-center">
            <h2 className="mb-xs text-headline-md text-on-surface">
              Featured Products
            </h2>
            <div className="mx-auto h-1 w-16 rounded-full bg-primary-container" />
          </div>
          {loading ? (
            <div className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: featuredCount }).map((_, index) => (
                <Card key={index} className="animate-pulse overflow-hidden p-0">
                  <div className="h-64 bg-surface-container" />
                  <div className="space-y-3 p-md">
                    <div className="h-4 w-2/3 rounded-full bg-surface-container" />
                    <div className="h-3 w-1/2 rounded-full bg-surface-container" />
                    <div className="h-10 rounded-xl bg-surface-container" />
                  </div>
                </Card>
              ))}
            </div>
          ) : error || featuredProducts.length === 0 ? (
            <Card className="mx-auto max-w-2xl p-xl text-center">
              <h3 className="mb-sm text-headline-md text-on-surface">
                {error ? "We could not load the catalog." : "No products yet."}
              </h3>
              <p className="mb-lg text-body-md text-on-surface-variant">
                {typeof error === "string"
                  ? error
                  : "Check back soon — new arrivals are on the way."}
              </p>
              <Link to="/products">
                <Button variant="primary">Browse All Products</Button>
              </Link>
            </Card>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-4">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.title}
                    category={product.category}
                    price={formatCurrency(product.price)}
                    image={product.image}
                    rating={product.rating}
                    badge={product.rating?.rate >= 4.5 ? "TOP RATED" : undefined}
                  />
                ))}
              </div>

              <div className="mt-lg flex justify-center">
                <Link to="/products">
                  <Button variant="secondary" className="gap-2">
                    View All Products
                    <FiArrowRight />
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-gutter py-xl">
        <div className="relative flex flex-col items-center justify-between gap-lg overflow-hidden rounded-xl bg-inverse-surface p-xl text-inverse-on-surface md:flex-row">
          <div className="w-full text-center md:text-left">
            <h2 className="mb-sm text-display-lg-mobile md:text-display-lg">
              End of Season Sale
            </h2>
            <p className="mb-lg text-body-lg text-surface-variant">
              Get up to 60% off on selected items. Limited time offer while
              stocks last.
            </p>
            <div className="flex flex-wrap justify-center gap-md md:justify-start">
              <button
                type="button"
                className="rounded-full bg-primary-fixed px-xl py-md font-bold text-on-primary-fixed transition-all hover:bg-primary-fixed-dim"
              >
                Shop the Sale
              </button>
              <div className="flex items-center gap-sm rounded-full border border-white/20 bg-white/10 px-md py-2 backdrop-blur-md">
                <FiClock className="text-primary-fixed" />
                <span className="text-label-sm uppercase tracking-wider">
                  Limited time offer
                </span>
              </div>
            </div>
          </div>
          <div className="relative aspect-square w-full max-w-[300px] md:w-1/3">
            <div className="absolute inset-0 animate-pulse rounded-full bg-primary-container/20" />
            <img
              src={discountImage}
              alt="Seasonal sale"
              className="relative z-10 h-full w-full scale-110 object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
