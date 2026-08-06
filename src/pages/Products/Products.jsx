import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { FiSearch, FiSliders, FiTag } from "react-icons/fi";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import Input from "../../components/common/Input";
import ProductCard from "../../components/ecommerce/ProductCard";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "title-asc", label: "Name: A to Z" },
];

function formatCurrency(price) {
  return Number(price || 0).toFixed(2);
}

function Products() {
  const { data, loading, error } = useSelector((state) => state.productsR);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(data.map((product) => product.category))].filter(Boolean);
    return ["all", ...uniqueCategories];
  }, [data]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const visibleProducts = data.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      const searchableText = [product.title, product.category, product.description]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = !normalizedSearch || searchableText.includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });

    const sortedProducts = [...visibleProducts];

    switch (sortBy) {
      case "price-asc":
        sortedProducts.sort((left, right) => left.price - right.price);
        break;
      case "price-desc":
        sortedProducts.sort((left, right) => right.price - left.price);
        break;
      case "title-asc":
        sortedProducts.sort((left, right) => left.title.localeCompare(right.title));
        break;
      default:
        break;
    }

    return sortedProducts;
  }, [data, searchTerm, selectedCategory, sortBy]);

  const totalProducts = data.length;
  const activeProducts = filteredProducts.length;
  const averagePrice =
    totalProducts > 0
      ? (data.reduce((sum, product) => sum + Number(product.price || 0), 0) / totalProducts).toFixed(0)
      : "0.00";

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSortBy("featured");
    setCurrentPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-gutter py-lg">

      <section className="mt-xl grid gap-md lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.6fr)]">
        <Card className="p-md lg:p-lg">
          <div className="grid gap-md md:grid-cols-[minmax(0,1fr)_220px]">
            <Input
              label="Search"
              id="product-search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by title, category, or description"
              rightIcon={<FiSearch />}
            />

            <div className="flex flex-col gap-xs">
              <label
                htmlFor="sort-products"
                className="text-label-sm uppercase text-on-surface-variant"
              >
                Sort
              </label>
              <div className="relative">
                <select
                  id="sort-products"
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

            <div className="md:col-span-2 flex justify-end">
                   <div className="mt-lg flex flex-wrap gap-sm">
              <Button type="button" variant="primary" className="gap-2" onClick={clearFilters}>
                Reset Filters
              </Button>
            </div>
            </div>
          </div>

          <div className="mt-md flex flex-wrap gap-sm">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              const label = category === "all" ? "All Products" : category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-md py-2 text-label-sm uppercase tracking-wider transition-all ${
                    isActive
                      ? "border-primary bg-primary text-on-primary"
                      : "border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-primary hover:text-on-surface"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="mt-md flex flex-wrap items-center justify-between gap-sm border-t border-outline-variant pt-md">
            <div>
              <p className="text-body-md font-semibold text-on-surface">
                {activeProducts} results
              </p>
              <p className="text-body-md text-on-surface-variant">
                Showing products from the current search and filter settings.
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-md lg:p-lg">
          <div className="flex items-center gap-3 border-b border-outline-variant pb-md">
            <FiTag className="text-xl text-primary" />
            <div>
              <h2 className="text-headline-md text-on-surface">Catalog Overview</h2>
              <p className="text-body-md text-on-surface-variant">
                Search tips and product stats at a glance.
              </p>
            </div>
          </div>
          <ul className="mt-md space-y-md text-body-md text-on-surface-variant">
            <li>Use the search box to find products by title or category.</li>
            <li>Switch between categories to compare similar items quickly.</li>
            <li>Sort the list to prioritize lower prices or alphabetical browsing.</li>
          </ul>
        </Card>
      </section>

      <section className="mt-xl">
        {loading ? (
          <div className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-4">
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
        ) : error ? (
          <Card className="mx-auto max-w-2xl p-xl text-center">
            <Badge tone="error" className="mb-md">
              loading failed
            </Badge>
            <h2 className="mb-sm text-headline-md text-on-surface">
              We could not load the catalog.
            </h2>
            <p className="mb-lg text-body-md text-on-surface-variant">
              {typeof error === "string" ? error : "Something went wrong while fetching products."}
            </p>
            <Button type="button" variant="primary" onClick={clearFilters}>
              Try Again
            </Button>
          </Card>
        ) : activeProducts > 0 ? (
          <>
            <div className="mb-md flex flex-wrap items-center justify-between gap-sm">
              <p className="text-body-md text-on-surface-variant">
                Showing {startIndex + 1}-{Math.min(endIndex, activeProducts)} of {activeProducts} products
              </p>
              <div className="flex items-center gap-2">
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
            </div>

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

            <div className="mt-md flex items-center justify-center gap-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
                disabled={safeCurrentPage === 1}
              >
                Previous
              </Button>
              {Array.from({ length: totalPages }).map((_, index) => {
                const pageNumber = index + 1;
                return (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setCurrentPage(pageNumber)}
                    className={`h-10 min-w-10 rounded-full px-3 text-body-md font-semibold transition-colors ${
                      pageNumber === safeCurrentPage
                        ? "bg-primary text-on-primary"
                        : "bg-surface-container-low text-on-surface hover:bg-surface-container"
                    }`}
                  >
                    {pageNumber}
                  </button>
                );
              })}
              <Button
                type="button"
                variant="secondary"
                onClick={() => setCurrentPage((page) => Math.min(page + 1, totalPages))}
                disabled={safeCurrentPage === totalPages}
              >
                Next
              </Button>
            </div>
          </>
        ) : (
          <Card className="mx-auto max-w-2xl p-xl text-center">
            <Badge tone="neutral" className="mb-md">
              no matches
            </Badge>
            <h2 className="mb-sm text-headline-md text-on-surface">
              No products match your filters.
            </h2>
            <p className="mb-lg text-body-md text-on-surface-variant">
              Clear the current search or category to see the full catalog again.
            </p>
            <Button type="button" variant="primary" onClick={clearFilters}>
              Reset Filters
            </Button>
          </Card>
        )}
      </section>
    </div>
  );
}

export default Products;
