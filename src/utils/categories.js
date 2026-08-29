import { slugify } from "./slugify";
import electronicsImage from "../assets/images/electronics.jpg";
import fashionImage from "../assets/images/fashion.jpg";
import homeImage from "../assets/images/home.jpg";

// Curated artwork for the categories we ship images for. Anything else falls
// back to the first product photo in that category.
const curatedImages = {
  electronics: electronicsImage,
  fashion: fashionImage,
  home: homeImage,
};

// Collapses the flat product list into one entry per category, richest first.
// Home shows the top few of these; the Categories page shows all of them.
export function buildCategories(products) {
  const grouped = new Map();

  products.forEach((product) => {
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
    .map((entry) => ({ ...entry, image: curatedImages[entry.slug] ?? entry.image }))
    .sort((left, right) => right.count - left.count);
}
