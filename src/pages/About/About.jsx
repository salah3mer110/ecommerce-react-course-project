import { useMemo } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiAward,
  FiGrid,
  FiHeart,
  FiPackage,
  FiRefreshCw,
  FiShield,
  FiStar,
  FiTruck,
} from "react-icons/fi";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import { buildCategories } from "../../utils/categories";
import heroImage from "../../assets/images/hero.jpg";

const values = [
  {
    icon: FiAward,
    title: "Curated, not crowded",
    body: "Every product earns its place on the shelf. We would rather carry a short list we believe in than an endless catalog nobody can navigate.",
  },
  {
    icon: FiHeart,
    title: "Built for the browse",
    body: "Shopping should feel calm. Clear photography, honest descriptions, and a checkout that gets out of your way.",
  },
  {
    icon: FiShield,
    title: "Straight answers",
    body: "Real stock levels, real prices, and no dark patterns nudging you toward something you did not come for.",
  },
];

const promises = [
  {
    icon: FiTruck,
    title: "Fast delivery",
    body: "Orders leave the warehouse within one business day.",
  },
  {
    icon: FiRefreshCw,
    title: "Easy returns",
    body: "Changed your mind? Send it back within 30 days.",
  },
  {
    icon: FiShield,
    title: "Secure checkout",
    body: "Payment details are encrypted end to end, every time.",
  },
];

function About() {
  const { data } = useSelector((state) => state.productsR);

  const stats = useMemo(() => {
    const ratings = data
      .map((product) => Number(product.rating?.rate))
      .filter((rate) => Number.isFinite(rate));

    const averageRating = ratings.length
      ? ratings.reduce((total, rate) => total + rate, 0) / ratings.length
      : null;

    return {
      products: data.length,
      categories: buildCategories(data).length,
      averageRating,
    };
  }, [data]);

  const statTiles = [
    {
      icon: FiPackage,
      value: stats.products > 0 ? stats.products : "—",
      label: stats.products === 1 ? "Product in stock" : "Products in stock",
    },
    {
      icon: FiGrid,
      value: stats.categories > 0 ? stats.categories : "—",
      label: stats.categories === 1 ? "Category" : "Categories",
    },
    {
      icon: FiStar,
      value:
        stats.averageRating === null ? "—" : stats.averageRating.toFixed(1),
      label: "Average rating",
    },
  ];

  return (
    <>
      <section className="mx-auto max-w-7xl px-gutter py-lg">
        <div className="relative h-[420px] w-full overflow-hidden rounded-xl shadow-level2">
          <img
            src={heroImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-on-background/85 via-on-background/50 to-on-background/20" />
          <div className="absolute inset-0 z-10 flex flex-col justify-center px-lg md:px-xl">
            <span className="mb-md inline-block w-fit rounded-full bg-primary-container/90 px-4 py-1 text-label-sm uppercase tracking-widest text-on-primary-container">
              About ShopEase
            </span>
            <h1 className="mb-sm max-w-3xl text-display-lg-mobile text-white md:text-display-lg">
              A smaller catalog, chosen with more care
            </h1>
            <p className="max-w-2xl text-body-lg text-white/90">
              ShopEase exists because shopping online got exhausting. We keep
              the catalog tight, the descriptions honest, and the checkout
              short.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-gutter">
        <div className="grid grid-cols-1 gap-md sm:grid-cols-3">
          {statTiles.map((tile) => (
            <Card
              key={tile.label}
              className="flex items-center gap-md p-md lg:p-lg"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface-container-low text-xl text-primary">
                <tile.icon aria-hidden="true" />
              </span>
              <div>
                <p className="text-headline-md text-on-surface">{tile.value}</p>
                <p className="text-body-md text-on-surface-variant">
                  {tile.label}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-gutter py-xl">
        <div className="grid gap-lg lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <h2 className="text-headline-md text-on-surface">Our story</h2>
            <div className="mx-0 mt-xs h-1 w-16 rounded-full bg-primary-container" />
            <div className="mt-md space-y-md text-body-md text-on-surface-variant">
              <p>
                We started ShopEase after one too many evenings lost to
                twelve-page product listings, contradictory reviews, and filters
                that never quite filtered. The problem was never choice. It was
                the absence of judgment.
              </p>
              <p>
                So we built the opposite. A team picks what goes on the shelf,
                writes the description themselves, and takes it down when it
                stops being the best option. If something is not good enough to
                recommend to a friend, it does not get listed.
              </p>
              <p>
                That is the whole idea. Fewer products, described properly, sold
                without theatrics.
              </p>
            </div>
          </div>

          <div className="space-y-md">
            {values.map((value) => (
              <Card key={value.title} className="p-md lg:p-lg">
                <div className="flex items-start gap-md">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-container/20 text-lg text-primary">
                    <value.icon aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-body-lg font-semibold text-on-surface">
                      {value.title}
                    </h3>
                    <p className="mt-1 text-body-md text-on-surface-variant">
                      {value.body}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low py-xl">
        <div className="mx-auto max-w-7xl px-gutter">
          <div className="mb-xl text-center">
            <h2 className="mb-xs text-headline-md text-on-surface">
              What you can count on
            </h2>
            <div className="mx-auto h-1 w-16 rounded-full bg-primary-container" />
          </div>

          <div className="grid grid-cols-1 gap-md md:grid-cols-3">
            {promises.map((promise) => (
              <Card key={promise.title} className="p-lg text-center">
                <span className="mx-auto mb-md flex h-14 w-14 items-center justify-center rounded-full bg-surface-container-lowest text-2xl text-primary shadow-level2">
                  <promise.icon aria-hidden="true" />
                </span>
                <h3 className="mb-xs text-body-lg font-semibold text-on-surface">
                  {promise.title}
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  {promise.body}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-gutter py-xl">
        <div className="flex flex-col items-center justify-between gap-lg rounded-xl bg-inverse-surface p-xl text-inverse-on-surface md:flex-row">
          <div className="text-center md:text-left">
            <h2 className="mb-sm text-display-lg-mobile">Have a look around</h2>
            <p className=" text-body-lg text-surface-variant">
              {stats.products > 0
                ? `${stats.products} products across ${stats.categories} categories, each one picked by hand.`
                : "The catalog is being restocked — check back shortly."}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-md">
            <Link to="/products">
              <Button variant="primary" className="gap-2">
                Shop Now
                <FiArrowRight />
              </Button>
            </Link>
            <Link to="/categories">
              <Button
                variant="secondary"
                className="border-white/30 text-surface"
              >
                Browse Categories
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
