export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function makeProductId(name: string) {
  const base = slugify(name) || "product";
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${base}-${suffix}`;
}

