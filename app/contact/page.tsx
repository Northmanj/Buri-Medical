import type { Metadata } from "next";
import { business } from "@/lib/business";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Buri Medical Supplies. Form, location, hours.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Contact Us</h1>
      <p className="mt-4 text-muted-foreground">Reach out via form, WhatsApp, or visit us.</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-8">
          <div>
            <h2 className="text-lg font-semibold">Business details</h2>
            <ul className="mt-4 space-y-3 text-muted-foreground">
              <li><strong className="text-foreground">Location:</strong><br />{business.addressLines.join(", ")}</li>
              <li><strong className="text-foreground">Phone / WhatsApp:</strong><br /><a href={`https://wa.me/${business.phoneE164Kenya}`} className="text-primary hover:underline">{business.phoneDisplay}</a></li>
              <li><strong className="text-foreground">Email:</strong><br /><a href={`mailto:${business.email}`} className="text-primary hover:underline">{business.email}</a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold">Working hours</h2>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              {business.workingHours.map((wh) => <li key={wh.days}>{wh.days}: {wh.hours}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border bg-muted/30 p-6">
            <h2 className="text-lg font-semibold">Map</h2>
            <div className="mt-4 flex h-48 items-center justify-center rounded-xl border bg-muted/50 text-muted-foreground text-sm">Google Maps placeholder - Charles Rubia St, Nairobi</div>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
