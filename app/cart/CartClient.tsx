"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatKes } from "@/lib/format";
import { getWhatsAppCheckoutUrl } from "@/lib/business";
import { buildWhatsAppOrderMessage } from "@/lib/whatsapp";
import { useCartStore } from "@/store/cart";
import { useOrdersStore } from "@/store/orders";
import { getAllProducts, useCatalogStore } from "@/store/catalog";
import type { OrderLine } from "@/types";

export function CartClient() {
  const lines = useCartStore((s) => s.lines);
  const remove = useCartStore((s) => s.remove);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const clear = useCartStore((s) => s.clear);
  const addOrder = useOrdersStore((s) => s.addOrder);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const customProducts = useCatalogStore((s) => s.customProducts);
  const overridesById = useCatalogStore((s) => s.overridesById);
  const deletedIds = useCatalogStore((s) => s.deletedIds);

  const products = useMemo(
    () => getAllProducts({ customProducts, overridesById, deletedIds }),
    [customProducts, overridesById, deletedIds],
  );
  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);

  const orderLines: OrderLine[] = useMemo(() => {
    return lines
      .map((l) => {
        const p = byId.get(l.productId);
        if (!p) return null;
        return { productId: p.id, name: p.name, priceKes: p.priceKes, quantity: l.quantity };
      })
      .filter((l): l is OrderLine => l !== null);
  }, [lines, byId]);

  const total = useMemo(() => {
    return orderLines.reduce((sum, l) => sum + l.priceKes * l.quantity, 0);
  }, [orderLines]);

  function handleCheckout() {
    if (!customerName.trim()) {
      alert("Please enter your name.");
      return;
    }
    if (!customerPhone.trim()) {
      alert("Please enter your phone number.");
      return;
    }
    const msg = buildWhatsAppOrderMessage({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      lines: orderLines,
      totalKes: total,
    });
    addOrder({
      id: `ord-${Date.now()}`,
      createdAtIso: new Date().toISOString(),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      lines: orderLines,
      totalKes: total,
    });
    clear();
    window.open(getWhatsAppCheckoutUrl(msg), "_blank", "noopener,noreferrer");
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">Add products from our catalog and return here to checkout.</p>
        <Link href="/products">
          <Button className="mt-6">Browse products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Cart</h1>
      <p className="mt-1 text-muted-foreground">Review items and checkout via WhatsApp.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {lines.map((l) => {
            const p = byId.get(l.productId);
            return (
              <div
                key={l.productId}
                className="flex gap-4 rounded-2xl border bg-card p-4"
              >
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-accent/60">
                  <Image
                    src={p?.imageUrl ?? "/images/products/microscope.svg"}
                    alt={p?.name ?? "Product"}
                    fill
                    className="object-contain p-2"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{p?.name ?? "Product"}</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {formatKes(p?.priceKes ?? 0)} each
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(l.productId, Math.max(1, l.quantity - 1))}
                    >
                      <Minus className="size-4" />
                    </Button>
                    <span className="w-8 text-center text-sm font-medium">{l.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(l.productId, l.quantity + 1)}
                    >
                      <Plus className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="ml-2 text-destructive hover:text-destructive"
                      onClick={() => remove(l.productId)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
                <div className="shrink-0 text-right font-semibold">
                  {formatKes((p?.priceKes ?? 0) * l.quantity)}
                </div>
              </div>
            );
          })}
        </div>

        <div id="checkout" className="space-y-6 rounded-2xl border bg-card p-6">
          <h2 className="text-lg font-semibold">Checkout</h2>
          <p className="text-sm text-muted-foreground">
            We&apos;ll process your order via WhatsApp. Please provide your details:
          </p>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Customer Name</Label>
              <Input
                id="name"
                placeholder="Your name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone (for WhatsApp)</Label>
              <Input
                id="phone"
                placeholder="e.g. 0703931346"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>
          <div className="flex items-center justify-between border-t pt-4">
            <span className="font-medium">Total</span>
            <span className="text-xl font-semibold">{formatKes(total)}</span>
          </div>
          <Button className="w-full" size="lg" onClick={handleCheckout}>
            Checkout via WhatsApp
          </Button>
        </div>
      </div>
    </div>
  );
}
