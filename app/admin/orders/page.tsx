"use client";

import { useMemo } from "react";
import { useOrdersStore } from "@/store/orders";
import { formatKes } from "@/lib/format";

export default function AdminOrdersPage() {
  const orders = useOrdersStore((s) => s.orders);

  const sorted = useMemo(
    () => [...orders].sort((a, b) => new Date(b.createdAtIso).getTime() - new Date(a.createdAtIso).getTime()),
    [orders]
  );

  return (
    <div>
      <h1 className="text-2xl font-semibold">Orders</h1>
      <p className="mt-1 text-muted-foreground">WhatsApp checkout orders summary.</p>

      <div className="mt-6 space-y-4">
        {sorted.length === 0 ? (
          <div className="rounded-2xl border bg-card p-12 text-center text-muted-foreground">
            No orders yet. Orders will appear here when customers checkout via WhatsApp.
          </div>
        ) : (
          sorted.map((o) => (
            <div key={o.id} className="rounded-2xl border bg-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-medium">{o.customerName}</div>
                  <div className="text-sm text-muted-foreground">{o.customerPhone}</div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {new Date(o.createdAtIso).toLocaleString("en-KE")}
                  </div>
                </div>
                <div className="text-xl font-semibold">{formatKes(o.totalKes)}</div>
              </div>
              <ul className="mt-4 space-y-1 border-t pt-4 text-sm">
                {o.lines.map((l) => (
                  <li key={l.productId}>
                    {l.name} x{l.quantity} – {formatKes(l.priceKes * l.quantity)}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
