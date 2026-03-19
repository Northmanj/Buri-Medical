"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { getProductById, useCatalogStore } from "@/store/catalog";
import { useCartStore } from "@/store/cart";
import { formatKes } from "@/lib/format";

export function ProductDetailClient({ productId }: { productId: string }) {
  const customProducts = useCatalogStore((s) => s.customProducts);
  const overridesById = useCatalogStore((s) => s.overridesById);
  const deletedIds = useCatalogStore((s) => s.deletedIds);
  const product = useMemo(
    () => getProductById({ customProducts, overridesById, deletedIds }, productId),
    [customProducts, overridesById, deletedIds, productId],
  );
  const add = useCartStore((s) => s.add);
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Product not found</h1>
        <p className="mt-2 text-muted-foreground">The product may have been removed.</p>
        <Link href="/products">
          <Button className="mt-6">Browse products</Button>
        </Link>
      </div>
    );
  }

  const updateQty = (v: number) => setQty(Math.max(1, Math.min(999, v)));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Link href="/products" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Back to products
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl border bg-accent/40">
          <Image src={product.imageUrl} alt={product.name} fill className="object-contain p-8" sizes="(max-width: 1024px) 100vw, 50vw" priority />
        </div>

        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{product.name}</h1>
          <p className="mt-4 text-2xl font-semibold text-primary">{formatKes(product.priceKes)}</p>
          <p className="mt-6 text-muted-foreground">{product.description}</p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Quantity:</span>
              <div className="flex items-center rounded-xl border">
                <Button variant="outline" size="icon" className="rounded-r-none border-0" onClick={() => updateQty(qty - 1)}>-</Button>
                <input type="number" min={1} max={999} value={qty} onChange={(e) => updateQty(parseInt(e.target.value, 10) || 1)} className="h-10 w-16 border-0 bg-transparent text-center text-sm font-medium" />
                <Button variant="outline" size="icon" className="rounded-l-none border-0" onClick={() => updateQty(qty + 1)}>+</Button>
              </div>
            </div>
            <Button className="min-w-[180px]" onClick={() => { add(product.id, qty); toast.success("Added to cart", { description: product.name }); }}>
              Add to cart
            </Button>
          </div>

          {product.inStock === false && <p className="mt-4 text-sm font-medium text-destructive">Out of stock</p>}
        </div>
      </div>
    </div>
  );
}
