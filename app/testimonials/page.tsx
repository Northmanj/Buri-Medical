import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Feedback from schools and labs about Buri Medical Supplies.",
};

const testimonials = [
  { quote: "Reliable lab equipment. Quality and delivery are excellent.", author: "School Admin" },
  { quote: "The microscopes and test tubes are exactly what we needed.", author: "Lab Technician" },
  { quote: "Easy ordering via WhatsApp. Highly recommend.", author: "Procurement Officer" },
];

export default function TestimonialsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Testimonials</h1>
      <p className="mt-4 text-muted-foreground">Feedback from schools and institutions.</p>
      <div className="mt-10 space-y-6">
        {testimonials.map((t, i) => (
          <div key={i} className="rounded-2xl border bg-card p-6">
            <p className="text-muted-foreground">"{t.quote}"</p>
            <div className="mt-4 font-semibold">{t.author}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
