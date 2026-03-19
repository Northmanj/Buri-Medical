"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import type { ProductCategory } from "@/types";
import { ProductCard } from "@/components/ProductCard";
import { categoryLabels } from "@/data/products";
import { additionalPriceList } from "@/data/products";
import { getAllProducts, useCatalogStore } from "@/store/catalog";
import { formatKes } from "@/lib/format";

const categories: ProductCategory[] = ["lab", "stationery", "sports"];

export function ProductsClient() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") as ProductCategory | null;

  const customProducts = useCatalogStore((s) => s.customProducts);
  const overridesById = useCatalogStore((s) => s.overridesById);
  const deletedIds = useCatalogStore((s) => s.deletedIds);

  const products = useMemo(
    () => getAllProducts({ customProducts, overridesById, deletedIds }),
    [customProducts, overridesById, deletedIds],
  );
  const filtered =
    categoryParam && categories.includes(categoryParam)
      ? products.filter((p) => p.category === categoryParam)
      : products;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Products</h1>
        <p className="mt-2 text-muted-foreground">
          Laboratory equipment, school stationery, and playfield & sports supplies.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <a
          href="/products"
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            !categoryParam
              ? "bg-primary text-primary-foreground"
              : "bg-accent text-foreground hover:bg-accent/80"
          }`}
        >
          All
        </a>
        {categories.map((cat) => (
          <a
            key={cat}
            href={`/products?category=${cat}`}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              categoryParam === cat
                ? "bg-primary text-primary-foreground"
                : "bg-accent text-foreground hover:bg-accent/80"
            }`}
          >
            {categoryLabels[cat]}
          </a>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <section className="mt-16 rounded-2xl border bg-card p-8">
        <h2 className="text-xl font-semibold">Additional products & price list</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Contact us for availability and bulk pricing.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[320px] text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-3 text-left font-medium">Product</th>
                <th className="py-3 text-right font-medium">Price (KES)</th>
              </tr>
            </thead>
            <tbody>
              {additionalPriceList.map((item) => (
                <tr key={item.name} className="border-b last:border-0">
                  <td className="py-3">{item.name}</td>
                  <td className="py-3 text-right font-medium">{formatKes(item.priceKes)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
