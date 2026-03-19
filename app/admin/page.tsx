"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Package, ShoppingBag } from "lucide-react";
import { getAllProducts, useCatalogStore } from "@/store/catalog";
import { useOrdersStore } from "@/store/orders";

export default function AdminDashboardPage() {
  const customProducts = useCatalogStore((s) => s.customProducts);
  const overridesById = useCatalogStore((s) => s.overridesById);
  const deletedIds = useCatalogStore((s) => s.deletedIds);
  const products = useMemo(
    () => getAllProducts({ customProducts, overridesById, deletedIds }),
    [customProducts, overridesById, deletedIds],
  );
  const orders = useOrdersStore((s) => s.orders);
  const totalRevenue = useMemo(() => orders.reduce((s, o) => s + o.totalKes, 0), [orders]);

  return (
    <div>
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="mt-1 text-muted-foreground">Overview.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link href="/admin/products" className="rounded-2xl border bg-card p-6 hover:shadow-sm">
          <Package className="size-8 text-primary" />
          <div className="mt-4 text-2xl font-semibold">{products.length}</div>
          <div className="text-sm text-muted-foreground">Products</div>
        </Link>
        <Link href="/admin/orders" className="rounded-2xl border bg-card p-6 hover:shadow-sm">
          <ShoppingBag className="size-8 text-primary" />
          <div className="mt-4 text-2xl font-semibold">{orders.length}</div>
          <div className="text-sm text-muted-foreground">Orders</div>
        </Link>
        <div className="rounded-2xl border bg-card p-6">
          <div className="mt-4 text-2xl font-semibold">KES {totalRevenue.toLocaleString("en-KE")}</div>
          <div className="text-sm text-muted-foreground">Total order value</div>
        </div>
      </div>
    </div>
  );
}
