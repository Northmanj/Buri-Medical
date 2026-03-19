"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { business } from "@/lib/business";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <div className="text-base font-semibold">{business.name}</div>
            <p className="text-sm text-muted-foreground">
              Professional laboratory, stationery, and sports supplies for schools, labs, and institutions across Kenya.
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold">Quick links</div>
            <div className="grid gap-2 text-sm">
              <Link className="text-muted-foreground hover:text-foreground" href="/products">
                Products
              </Link>
              <Link className="text-muted-foreground hover:text-foreground" href="/about">
                About
              </Link>
              <Link className="text-muted-foreground hover:text-foreground" href="/testimonials">
                Testimonials
              </Link>
              <Link className="text-muted-foreground hover:text-foreground" href="/contact">
                Contact
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold">Business details</div>
            <div className="grid gap-2 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 text-primary" />
                <div>
                  {business.addressLines.map((l) => (
                    <div key={l}>{l}</div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="size-4 text-primary" />
                <a className="hover:text-foreground" href={`tel:${business.phoneDisplay}`}>
                  {business.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-4 text-primary" />
                <a className="hover:text-foreground" href={`mailto:${business.email}`}>
                  {business.email}
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold">Working hours</div>
            <div className="grid gap-2 text-sm text-muted-foreground">
              {business.workingHours.map((wh) => (
                <div key={wh.days} className="flex items-center justify-between gap-3">
                  <span>{wh.days}</span>
                  <span className="font-medium text-foreground">{wh.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-8" />
        <div className="flex flex-col items-start justify-between gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} {business.shortName}. All rights reserved.</div>
          <div className="flex gap-4">
            <Link href="/contact" className="hover:text-foreground">
              Support
            </Link>
            <Link href="/about" className="hover:text-foreground">
              Company
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

