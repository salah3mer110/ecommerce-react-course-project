import { Link } from "react-router-dom";
import { FiArrowRight, FiChevronRight, FiClock } from "react-icons/fi";
import Button from "../../components/common/Button";
import ProductCard from "../../components/ecommerce/ProductCard";
import heroImage from "../../assets/images/hero.jpg";
import electronicsImage from "../../assets/images/electronics.jpg";
import fashionImage from "../../assets/images/fashion.jpg";
import homeImage from "../../assets/images/home.jpg";
import discountImage from "../../assets/images/discount.jpg";

const slugify = (name) => name.toLowerCase().replace(/\s+/g, "-");

const categories = [
  {
    name: "Electronics",
    tagline: "Future-forward tech for your workstation.",
    image: electronicsImage,
  },
  {
    name: "Fashion",
    tagline: "",
    image: fashionImage,
  },
  {
    name: "Home",
    tagline: "",
    image: homeImage,
  },
];

const products = [
  {
    id: "apex-smart-watch",
    name: "Apex Smart Watch",
    category: "Wearable Tech",
    price: "199.00",
    badge: "NEW",
  },
  {
    id: "sonic-pro-headphones",
    name: "Sonic Pro Headphones",
    category: "Audio",
    price: "349.00",
  },
  {
    id: "brewmaster-elite",
    name: "BrewMaster Elite",
    category: "Kitchen",
    price: "129.00",
    compareAtPrice: "159.00",
    badge: "SALE",
  },
  {
    id: "zenith-desk-chair",
    name: "Zenith Desk Chair",
    category: "Office",
    price: "499.00",
  },
];

function Home() {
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

        <div className="grid h-auto grid-cols-1 gap-md md:h-[500px] md:grid-cols-12">
          <Link
            to={`/categories/${slugify(categories[0].name)}`}
            className="relative block h-64 cursor-pointer overflow-hidden rounded-xl border border-outline-variant md:col-span-8 md:h-auto"
          >
            <img
              src={categories[0].image}
              alt={categories[0].name}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-headline-md">{categories[0].name}</h3>
              <p className="text-white/80">{categories[0].tagline}</p>
            </div>
          </Link>
          <div className="grid grid-rows-2 gap-md md:col-span-4">
            {categories.slice(1).map((category) => (
              <Link
                key={category.name}
                to={`/categories/${slugify(category.name)}`}
                className="relative block h-64 cursor-pointer overflow-hidden rounded-xl border border-outline-variant md:h-auto"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-background/70 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-headline-md">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface-container-low py-xl">
        <div className="mx-auto max-w-7xl px-gutter">
          <div className="mb-xl text-center">
            <h2 className="mb-xs text-headline-md text-on-surface">
              Featured Products
            </h2>
            <div className="mx-auto h-1 w-16 rounded-full bg-primary-container" />
          </div>
          <div className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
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
