"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { ShoppingCart, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CartDrawer } from "@/components/CartDrawer";
import { cn } from "@/lib/utils";
import { useIsClient } from "@/hooks/useIsClient";
import { getCartCount, useCartStore } from "@/store/cart";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const isClient = useIsClient();
  const lines = useCartStore((s) => s.lines);
  const cartCount = useMemo(() => getCartCount(lines), [lines]);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Buri Medical & School Laboratory Supplies"
            width={120}
            height={40}
            className="h-10 w-auto object-contain"
            priority
          />
          <div className="hidden leading-tight sm:block">
            <div className="text-sm font-semibold">Buri Medical</div>
            <div className="text-xs text-muted-foreground">Laboratory & School Supplies</div>
          </div>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-1 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link href="/admin">
            <Button variant="outline" className="hidden gap-2 sm:inline-flex">
              <ShieldCheck className="size-4" />
              Admin
            </Button>
          </Link>

          <CartDrawer
            trigger={
              <Button variant="outline" className="relative gap-2">
                <ShoppingCart className="size-4" />
                <span className="hidden sm:inline">Cart</span>
                {isClient && cartCount > 0 ? (
                  <Badge className="absolute -right-2 -top-2 px-1.5 py-0 text-[10px]">{cartCount}</Badge>
                ) : null}
              </Button>
            }
          />
        </div>
      </div>
      <div className="border-t md:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 overflow-x-auto px-4 py-2">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="whitespace-nowrap rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-foreground"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/admin" className="whitespace-nowrap rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">
            Admin
          </Link>
        </div>
      </div>
    </header>
  );
}

