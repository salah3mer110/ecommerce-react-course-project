// Category names arrive from the API as free text ("Men's Clothing"), but the
// router uses them as URL segments. Both directions live here so the links on
// Home, Categories, and CategoryDetails always agree on the same slug.
export function slugify(value) {
  return String(value ?? "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");
}

// There is no reverse transform for a slug — "men's-clothing" cannot be turned
// back into the original casing. Instead we re-slugify every known category and
// look for the one that matches.
export function findCategoryBySlug(categories, slug) {
  const target = slugify(decodeURIComponent(slug ?? ""));
  return categories.find((category) => slugify(category) === target) ?? null;
}
