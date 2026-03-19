"use client";

import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatKes } from "@/lib/format";
import { useCartStore } from "@/store/cart";

export function ProductCard({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add);

  return (
    <Card className="group overflow-hidden rounded-2xl transition hover:-translate-y-0.5 hover:shadow-sm">
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-accent/60">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-contain p-6 transition-transform duration-300 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={false}
          />
        </div>
      </Link>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/product/${product.id}`} className="line-clamp-1 text-sm font-semibold hover:underline">
              {product.name}
            </Link>
            <div className="mt-1 text-sm text-muted-foreground">{formatKes(product.priceKes)}</div>
          </div>
          <Button
            onClick={() => {
              add(product.id, 1);
              toast.success("Added to cart", { description: product.name });
            }}
            className="shrink-0 rounded-xl"
            size="sm"
          >
            Add to cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

