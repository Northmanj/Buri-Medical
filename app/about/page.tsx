import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "About Buri Medical Supplies. Mission, vision, industries served.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">About Us</h1>
      <p className="mt-4 text-muted-foreground">
        Buri Medical and Laboratory Supplies provides laboratory equipment, school stationery,
        and sports equipment across Kenya.
      </p>
      <section className="mt-10 space-y-8">
        <div>
          <h2 className="text-xl font-semibold">Company</h2>
          <p className="mt-2 text-muted-foreground">
            Based in Nairobi. We supply schools, labs, and institutions with microscopes,
            test tubes, beakers, lab coats, exercise books, pens, sports equipment, and more.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold">Mission</h2>
          <p className="mt-2 text-muted-foreground">
            Provide accessible, high-quality laboratory and school supplies across Kenya.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold">Industries Served</h2>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            <li>Schools</li>
            <li>Laboratories</li>
            <li>Institutions</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
