import type { Metadata } from "next";
import Link from "next/link";
import { LayoutDashboard, Package, ShoppingBag } from "lucide-react";
import { AdminLogoutButton } from "./logout-button";

export const metadata: Metadata = {
  title: "Admin",
  description: "Admin dashboard",
};

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100dvh-56px)]">
      <aside className="w-56 shrink-0 border-r bg-card p-4">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="text-sm font-semibold text-muted-foreground">Admin</div>
          <AdminLogoutButton />
        </div>
        {links.map((l) => {
          const Icon = l.icon;
          return (
            <Link
              key={l.href}
              href={l.href}
              className="mb-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <Icon className="size-4" />
              {l.label}
            </Link>
          );
        })}
      </aside>
      <div className="flex-1 overflow-auto p-6">{children}</div>
    </div>
  );
}
