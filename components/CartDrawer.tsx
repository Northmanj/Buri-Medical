"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { formatKes } from "@/lib/format";
import { useCartStore } from "@/store/cart";
import { getAllProducts, useCatalogStore } from "@/store/catalog";

export function CartDrawer({ trigger }: { trigger: React.ReactNode }) {
  const lines = useCartStore((s) => s.lines);
  const remove = useCartStore((s) => s.remove);
  const setQuantity = useCartStore((s) => s.setQuantity);

  const customProducts = useCatalogStore((s) => s.customProducts);
  const overridesById = useCatalogStore((s) => s.overridesById);
  const deletedIds = useCatalogStore((s) => s.deletedIds);

  const products = useMemo(
    () => getAllProducts({ customProducts, overridesById, deletedIds }),
    [customProducts, overridesById, deletedIds],
  );
  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);

  const total = useMemo(() => {
    return lines.reduce((sum, l) => {
      const p = byId.get(l.productId);
      return sum + (p?.priceKes ?? 0) * l.quantity;
    }, 0);
  }, [lines, byId]);

  return (
    <Sheet>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Your Cart</SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-4">
          {lines.length === 0 ? (
            <div className="rounded-xl border bg-card p-6 text-center">
              <div className="text-sm font-medium">Your cart is empty</div>
              <p className="mt-1 text-sm text-muted-foreground">Browse products and add items to your cart.</p>
              <Link href="/products">
                <Button className="mt-4 w-full">Shop Products</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {lines.map((l) => {
                const p = byId.get(l.productId);
                return (
                  <div key={l.productId} className="rounded-xl border bg-card p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold">{p?.name ?? "Product"}</div>
                        <div className="mt-1 text-sm text-muted-foreground">
                          {formatKes((p?.priceKes ?? 0) * l.quantity)}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => remove(l.productId)}
                        aria-label="Remove from cart"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="text-xs text-muted-foreground">{p ? formatKes(p.priceKes) : ""}</div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setQuantity(l.productId, Math.max(1, l.quantity - 1))}
                        >
                          <Minus className="size-4" />
                        </Button>
                        <div className="w-10 text-center text-sm font-medium">{l.quantity}</div>
                        <Button variant="outline" size="icon" onClick={() => setQuantity(l.productId, l.quantity + 1)}>
                          <Plus className="size-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <Separator />

              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">Total</div>
                <div className="text-sm font-semibold">{formatKes(total)}</div>
              </div>

              <div className="grid gap-2">
                <Link href="/cart">
                  <Button variant="outline" className="w-full">
                    View Cart
                  </Button>
                </Link>
                <Link href="/cart#checkout">
                  <Button className="w-full">Checkout via WhatsApp</Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

