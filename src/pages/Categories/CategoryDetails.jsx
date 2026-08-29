import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { FiChevronRight, FiSearch, FiSliders } from "react-icons/fi";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import ProductCard from "../../components/ecommerce/ProductCard";
import { findCategoryBySlug } from "../../utils/slugify";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "title-asc", label: "Name: A to Z" },
];

const itemsPerPage = 12;

function formatCurrency(price) {
  return Number(price || 0).toFixed(2);
}

function CategoryDetails() {
  const { category: categorySlug } = useParams();
  const { data, loading, error } = useSelector((state) => state.productsR);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);

  // Resolve the slug back to the real category name by re-slugifying whatever
  // the catalog actually contains.
  const categoryName = useMemo(() => {
    const names = [...new Set(data.map((product) => product.category))].filter(Boolean);
    return findCategoryBySlug(names, categorySlug);
  }, [data, categorySlug]);

  const categoryProducts = useMemo(
    () => (categoryName ? data.filter((product) => product.category === categoryName) : []),
    [data, categoryName],
  );

  const visibleProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const matched = categoryProducts.filter((product) => {
      if (!normalizedSearch) return true;

      return [product.title, product.description]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);
    });

    const sorted = [...matched];

    switch (sortBy) {
      case "price-asc":
        sorted.sort((left, right) => left.price - right.price);
        break;
      case "price-desc":
        sorted.sort((left, right) => right.price - left.price);
        break;
      case "title-asc":
        sorted.sort((left, right) => left.title.localeCompare(right.title));
        break;
      default:
        break;
    }

    return sorted;
  }, [categoryProducts, searchTerm, sortBy]);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, sortBy, categorySlug]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * itemsPerPage;
  const paginatedProducts = visibleProducts.slice(startIndex, startIndex + itemsPerPage);

  const lowestPrice = useMemo(() => {
    const prices = categoryProducts
      .map((product) => Number(product.price))
      .filter((price) => Number.isFinite(price));
    return prices.length ? Math.min(...prices) : null;
  }, [categoryProducts]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-gutter py-lg">
        <div className="h-10 w-64 animate-pulse rounded-full bg-surface-container" />
        <div className="mt-xl grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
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
            We could not load this category.
          </h2>
          <p className="mb-lg text-body-md text-on-surface-variant">
            {typeof error === "string"
              ? error
              : "Something went wrong while fetching products."}
          </p>
          <Link to="/categories">
            <Button type="button" variant="primary">
              Back to Categories
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  if (!categoryName) {
    return (
      <div className="mx-auto max-w-7xl px-gutter py-lg">
        <Card className="mx-auto max-w-2xl p-xl text-center">
          <Badge tone="neutral" className="mb-md">
            not found
          </Badge>
          <h2 className="mb-sm text-headline-md text-on-surface">
            No category called &ldquo;{decodeURIComponent(categorySlug ?? "")}&rdquo;.
          </h2>
          <p className="mb-lg text-body-md text-on-surface-variant">
            It may have been renamed or removed from the catalog.
          </p>
          <Link to="/categories">
            <Button type="button" variant="primary">
              Back to Categories
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-gutter py-lg">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1 text-body-md text-on-surface-variant"
      >
        <Link to="/" className="hover:text-primary hover:underline">
          Home
        </Link>
        <FiChevronRight aria-hidden="true" />
        <Link to="/categories" className="hover:text-primary hover:underline">
          Categories
        </Link>
        <FiChevronRight aria-hidden="true" />
        <span className="font-semibold capitalize text-on-surface">{categoryName}</span>
      </nav>

      <section className="mt-md flex flex-wrap items-end justify-between gap-md">
        <div>
          <h1 className="text-display-lg-mobile capitalize text-on-surface md:text-display-lg">
            {categoryName}
          </h1>
          <p className="mt-xs text-body-lg text-on-surface-variant">
            {categoryProducts.length}{" "}
            {categoryProducts.length === 1 ? "product" : "products"}
            {lowestPrice === null ? "" : ` · from $${formatCurrency(lowestPrice)}`}
          </p>
        </div>
        <Link to="/categories">
          <Button variant="secondary">All Categories</Button>
        </Link>
      </section>

      <Card className="mt-lg p-md lg:p-lg">
        <div className="grid gap-md md:grid-cols-[minmax(0,1fr)_220px]">
          <Input
            label="Search in this category"
            id="category-search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by title or description"
            rightIcon={<FiSearch />}
          />

          <div className="flex flex-col gap-xs">
            <label
              htmlFor="sort-category-products"
              className="text-label-sm uppercase text-on-surface-variant"
            >
              Sort
            </label>
            <div className="relative">
              <select
                id="sort-category-products"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="w-full appearance-none rounded-lg border border-transparent bg-surface-container-low px-md py-3 text-body-md text-on-surface outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/15"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <FiSliders className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant" />
            </div>
          </div>
        </div>
      </Card>

      <section className="mt-xl">
        {visibleProducts.length > 0 ? (
          <>
            <p className="mb-md text-body-md text-on-surface-variant">
              Showing {startIndex + 1}-
              {Math.min(startIndex + itemsPerPage, visibleProducts.length)} of{" "}
              {visibleProducts.length} products
            </p>

            <div className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-4">
              {paginatedProducts.map((product) => (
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

            {totalPages > 1 && (
              <div className="mt-lg flex items-center justify-center gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
                  disabled={safeCurrentPage === 1}
                >
                  Previous
                </Button>
                <span className="rounded-full bg-surface-container-low px-md py-2 text-body-md font-semibold text-on-surface">
                  Page {safeCurrentPage} of {totalPages}
                </span>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
                  disabled={safeCurrentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        ) : (
          <Card className="mx-auto max-w-2xl p-xl text-center">
            <Badge tone="neutral" className="mb-md">
              no matches
            </Badge>
            <h2 className="mb-sm text-headline-md text-on-surface">
              Nothing matches your search.
            </h2>
            <p className="mb-lg text-body-md text-on-surface-variant">
              Clear the search box to see every product in {categoryName}.
            </p>
            <Button type="button" variant="primary" onClick={() => setSearchTerm("")}>
              Clear Search
            </Button>
          </Card>
        )}
      </section>
    </div>
  );
}

export default CategoryDetails;
