"use client";

import { useMemo } from "react";
import { categoryLabels } from "@/data/products";
import { useCatalogStore, getAllProducts } from "@/store/catalog";
import { formatKes } from "@/lib/format";
import { AdminProductForm } from "./AdminProductForm";

export default function AdminProductsPage() {
  const customProducts = useCatalogStore((s) => s.customProducts);
  const overridesById = useCatalogStore((s) => s.overridesById);
  const deletedIds = useCatalogStore((s) => s.deletedIds);
  const products = useMemo(
    () => getAllProducts({ customProducts, overridesById, deletedIds }),
    [customProducts, overridesById, deletedIds],
  );
  const deleteProduct = useCatalogStore((s) => s.deleteProduct);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Products</h1>
        <AdminProductForm />
      </div>
      <div className="mt-6 space-y-4">
        {products.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-xl border p-4">
            <div>
              <div className="font-medium">{p.name}</div>
              <div className="text-sm text-muted-foreground">{categoryLabels[p.category]} – {formatKes(p.priceKes)}</div>
            </div>
            <div className="flex gap-2">
              <AdminProductForm product={p} />
              <button className="text-sm text-destructive hover:underline" onClick={() => deleteProduct(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
