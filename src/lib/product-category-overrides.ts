import type { ProductCategory } from "./types";

// Apply the same category to catalog and CMS data without changing product URLs.
export const PRODUCT_CATEGORY_OVERRIDES: Readonly<Record<string, ProductCategory>> = {
  "sodium-dimethyldithiocarbamate": "industrial",
};
