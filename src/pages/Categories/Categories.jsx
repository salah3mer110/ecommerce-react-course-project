import { useMemo } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FiArrowRight, FiGrid } from "react-icons/fi";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import { slugify } from "../../utils/slugify";
import electronicsImage from "../../assets/images/electronics.jpg";
import fashionImage from "../../assets/images/fashion.jpg";
import homeImage from "../../assets/images/home.jpg";

// Curated artwork for the categories we ship images for. Anything else falls
// back to the first product photo in that category.
const curatedImages = {
  electronics: electronicsImage,
  fashion: fashionImage,
  home: homeImage,
};

function formatCurrency(price) {
  return Number(price || 0).toFixed(2);
}

function Categories() {
  const { data, loading, error } = useSelector((state) => state.productsR);

  const categories = useMemo(() => {
    const grouped = new Map();

    data.forEach((product) => {
      const name = product.category;
      if (!name) return;

      const entry = grouped.get(name) ?? {
        name,
        slug: slugify(name),
        count: 0,
        lowestPrice: null,
        image: null,
      };

      entry.count += 1;

      const price = Number(product.price);
      if (Number.isFinite(price)) {
        entry.lowestPrice =
          entry.lowestPrice === null ? price : Math.min(entry.lowestPrice, price);
      }

      entry.image = entry.image ?? product.image ?? null;

      grouped.set(name, entry);
    });

    return [...grouped.values()]
      .map((entry) => ({
        ...entry,
        image: curatedImages[entry.slug] ?? entry.image,
      }))
      .sort((left, right) => right.count - left.count);
  }, [data]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-gutter py-lg">
        <div className="h-10 w-64 animate-pulse rounded-full bg-surface-container" />
        <div className="mt-xl grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Card key={index} className="animate-pulse overflow-hidden p-0">
              <div className="h-56 bg-surface-container" />
              <div className="space-y-3 p-md">
                <div className="h-4 w-2/3 rounded-full bg-surface-container" />
                <div className="h-3 w-1/2 rounded-full bg-surface-container" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-gutter py-lg">
        <Card className="mx-auto max-w-2xl p-xl text-center">
          <Badge tone="error" className="mb-md">
            loading failed
          </Badge>
          <h2 className="mb-sm text-headline-md text-on-surface">
            We could not load the categories.
          </h2>
          <p className="mb-lg text-body-md text-on-surface-variant">
            {typeof error === "string"
              ? error
              : "Something went wrong while fetching products."}
          </p>
          <Link to="/products">
            <Button type="button" variant="primary">
              Browse All Products
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-gutter py-lg">
      <section className="flex flex-wrap items-end justify-between gap-md">
        <div>
          <h1 className="text-display-lg-mobile text-on-surface md:text-display-lg">
            Shop by Category
          </h1>
          <p className="mt-xs text-body-lg text-on-surface-variant">
            {categories.length} categories across {data.length} products.
          </p>
        </div>
        <Link to="/products">
          <Button variant="secondary" className="gap-2">
            View All Products
            <FiArrowRight />
          </Button>
        </Link>
      </section>

      {categories.length > 0 ? (
        <section className="mt-xl grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/categories/${category.slug}`}
              className="group block"
            >
              <Card className="h-full overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-level3">
                <div className="relative h-56 overflow-hidden bg-surface-container-low">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <FiGrid className="text-4xl text-outline-variant" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-on-background/75 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h2 className="text-headline-md capitalize">{category.name}</h2>
                    <p className="text-body-md text-white/80">
                      {category.count} {category.count === 1 ? "product" : "products"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-md">
                  <span className="text-body-md text-on-surface-variant">
                    {category.lowestPrice === null
                      ? "Browse the range"
                      : `From $${formatCurrency(category.lowestPrice)}`}
                  </span>
                  <span className="flex items-center gap-1 text-body-md font-semibold text-primary">
                    Explore
                    <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </section>
      ) : (
        <Card className="mx-auto mt-xl max-w-2xl p-xl text-center">
          <Badge tone="neutral" className="mb-md">
            nothing here yet
          </Badge>
          <h2 className="mb-sm text-headline-md text-on-surface">
            No categories to show.
          </h2>
          <p className="mb-lg text-body-md text-on-surface-variant">
            Once products are added to the catalog their categories will appear here.
          </p>
          <Link to="/products">
            <Button type="button" variant="primary">
              Browse All Products
            </Button>
          </Link>
        </Card>
      )}
    </div>
  );
}

export default Categories;
