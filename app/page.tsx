export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.18),transparent_50%),radial-gradient(ellipse_at_bottom,rgba(2,132,199,0.12),transparent_45%)]" />
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
                Professional supplies for schools, labs & institutions
              </div>
              <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Laboratory, Stationery & Sports Supplies — delivered across Kenya
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
                Buri Medical and Laboratory Supplies offers reliable lab equipment and consumables, school stationery,
                and playfield/sports equipment. Order easily via WhatsApp checkout.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="/products"
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-95"
                >
                  Shop products
                </a>
                <a
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-xl border bg-background px-5 text-sm font-semibold transition hover:bg-accent"
                >
                  Talk to us
                </a>
              </div>

              <div className="mt-7 grid max-w-xl gap-3 sm:grid-cols-3">
                <div className="rounded-xl border bg-background/60 p-4">
                  <div className="text-sm font-semibold">Fast ordering</div>
                  <div className="mt-1 text-sm text-muted-foreground">Checkout via WhatsApp in seconds.</div>
                </div>
                <div className="rounded-xl border bg-background/60 p-4">
                  <div className="text-sm font-semibold">Trusted quality</div>
                  <div className="mt-1 text-sm text-muted-foreground">Products chosen for durability.</div>
                </div>
                <div className="rounded-xl border bg-background/60 p-4">
                  <div className="text-sm font-semibold">Kenya-wide</div>
                  <div className="mt-1 text-sm text-muted-foreground">Serve Nairobi and beyond.</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl border bg-card p-6 shadow-sm">
                <div className="grid gap-4 sm:grid-cols-2">
                  <a href="/products?category=lab" className="group rounded-2xl border bg-background p-5 transition hover:-translate-y-0.5 hover:shadow-sm">
                    <div className="text-sm font-semibold">Laboratory Equipment</div>
                    <div className="mt-1 text-sm text-muted-foreground">Microscopes, glassware, consumables</div>
                    <div className="mt-4 text-sm font-medium text-primary group-hover:underline">Browse lab items</div>
                  </a>
                  <a href="/products?category=stationery" className="group rounded-2xl border bg-background p-5 transition hover:-translate-y-0.5 hover:shadow-sm">
                    <div className="text-sm font-semibold">School Stationery</div>
                    <div className="mt-1 text-sm text-muted-foreground">Exercise books, pens, classroom essentials</div>
                    <div className="mt-4 text-sm font-medium text-primary group-hover:underline">Browse stationery</div>
                  </a>
                  <a href="/products?category=sports" className="group rounded-2xl border bg-background p-5 transition hover:-translate-y-0.5 hover:shadow-sm sm:col-span-2">
                    <div className="text-sm font-semibold">Playfield & Sports</div>
                    <div className="mt-1 text-sm text-muted-foreground">Balls, whistles, cones, and more</div>
                    <div className="mt-4 text-sm font-medium text-primary group-hover:underline">Browse sports items</div>
                  </a>
                </div>
              </div>
              <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-primary/10 blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">Featured products</h2>
            <p className="mt-1 text-sm text-muted-foreground">Quick picks across our most popular categories.</p>
          </div>
          <a href="/products" className="text-sm font-semibold text-primary hover:underline">
            View all
          </a>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { id: "microscope", name: "Microscope", price: "KES 12,000", href: "/product/microscope" },
            { id: "test-tubes-pack", name: "Test Tubes Pack", price: "KES 2,000", href: "/product/test-tubes-pack" },
            { id: "lab-coats", name: "Lab Coats", price: "KES 1,500", href: "/product/lab-coats" },
            { id: "exercise-books", name: "Exercise Books", price: "KES 120", href: "/product/exercise-books" },
            { id: "football", name: "Football", price: "KES 2,000", href: "/product/football" },
            { id: "measuring-cylinder", name: "Measuring Cylinder", price: "KES 1,200", href: "/product/measuring-cylinder" },
          ].map((p) => (
            <a
              key={p.id}
              href={p.href}
              className="group rounded-2xl border bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{p.name}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{p.price}</div>
                </div>
                <div className="rounded-xl bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">Featured</div>
              </div>
              <div className="mt-4 text-sm font-medium text-primary group-hover:underline">View details</div>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-accent/40">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-semibold tracking-tight">Why choose us</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                We help schools and labs run smoothly with dependable supplies, fair pricing, and quick support.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
              {[
                { title: "Curated catalog", body: "Popular lab and school essentials with clear pricing." },
                { title: "Responsive support", body: "Fast replies and order confirmations on WhatsApp." },
                { title: "Professional look & feel", body: "Modern ecommerce layout built for trust and clarity." },
                { title: "Easy procurement", body: "Ideal for schools, technicians, and institutions." },
              ].map((f) => (
                <div key={f.title} className="rounded-2xl border bg-background p-5">
                  <div className="text-sm font-semibold">{f.title}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{f.body}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded-3xl border bg-card p-8 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Ready to place an order?</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Add items to your cart and checkout via WhatsApp. We’ll confirm pricing and delivery options.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <a
                href="/products"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-95"
              >
                Browse products
              </a>
              <a
                href="/cart#checkout"
                className="inline-flex h-11 items-center justify-center rounded-xl border bg-background px-5 text-sm font-semibold transition hover:bg-accent"
              >
                Go to checkout
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
