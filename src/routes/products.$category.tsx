import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS, type SubCategory, type Category } from "@/data/products";
import { absUrl } from "@/lib/site";

export const Route = createFileRoute("/products/$category")({
  head: ({ params }) => {
    const cat = PRODUCT_CATEGORIES.find((c) => c.slug === params.category);
    const pageUrl = absUrl(`/products/${params.category}`);
    return {
      meta: [
        { title: `${cat?.name ?? "Products"} — FLINT` },
        { name: "description", content: cat?.description ?? "FLINT industrial products." },
        { property: "og:title", content: `${cat?.name ?? "Products"} — FLINT` },
        { property: "og:description", content: cat?.description ?? "FLINT industrial products." },
        { property: "og:url", content: pageUrl },
        { property: "og:type", content: "website" },
      ],
      links: cat
        ? [{ rel: "canonical", href: pageUrl }]
        : [],
      scripts: cat
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: absUrl("/"),
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: cat.name,
                    item: pageUrl,
                  },
                ],
              }),
            },
          ]
        : [],
    };
  },
  loader: ({ params }) => {
    const cat = PRODUCT_CATEGORIES.find((c) => c.slug === params.category);
    if (!cat) throw notFound();
    return cat;
  },
  errorComponent: ({ error }) => (
    <div className="pt-40 px-6 max-w-[1400px] mx-auto">
      <h1 className="font-display text-3xl">Something went wrong</h1>
      <p className="text-muted-foreground mt-2">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="pt-40 px-6 max-w-[1400px] mx-auto">
      <h1 className="font-display text-3xl">Category not found</h1>
      <Link to="/" className="text-flint mt-4 inline-block">Back home</Link>
    </div>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const cat = Route.useLoaderData() as Category;
  const categoryProducts = PRODUCTS.filter(p => p.category === cat.slug);
  return (
    <>
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={cat.image} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
          <div className="absolute inset-0 industrial-grid opacity-20" />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-6">
          <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">
            / Products · {cat.tagline}
          </div>
          <h1 className="font-display font-bold text-5xl md:text-8xl tracking-tighter leading-[0.92] max-w-4xl">
            {cat.name}
          </h1>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            {cat.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-20">
        <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">
          / Categories — {cat.subcategories.length}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {cat.subcategories.map((sub: SubCategory) => (
            <div key={sub.slug} className="bg-background p-8 hover:bg-surface transition-colors group">
              <div className="text-xs text-muted-foreground uppercase tracking-widest mb-3">
                {sub.modelCount} models
              </div>
              <div className="font-display font-bold text-2xl mb-4 group-hover:text-flint transition-colors">
                {sub.name}
              </div>
              <Link to="/contact" className="inline-flex items-center gap-2 text-sm uppercase tracking-wider hover:text-flint">
                View range <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        {categoryProducts.length > 0 && (
          <div className="mt-24">
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">
              / Flagship Lineup — {categoryProducts.length} models
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
              {categoryProducts.map((p) => (
                <Link
                  key={p.slug}
                  to="/products/$category/$model"
                  params={{ category: cat.slug, model: p.slug }}
                  className="group relative bg-background p-6 hover:bg-surface transition flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-surface">
                    <img
                      src={p.image}
                      alt={p.model}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-700"
                    />
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-flint mt-5">
                    {p.series} · {p.type}
                  </div>
                  <div className="font-display font-bold text-2xl mt-2 group-hover:text-flint transition">
                    {p.model}
                  </div>
                  <p className="text-sm text-muted-foreground mt-2 flex-1 leading-relaxed">
                    {p.description}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-between border-t border-border pt-4 gap-2">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">
                      {(p.motorHP ?? 0) > 0 ? `${p.motorHP} HP · ` : ""}{(p.airDeliveryCFM ?? 0) > 0 ? `${p.airDeliveryCFM} CFM` : ((p.capacityL ?? 0) > 0 ? `${p.capacityL} L` : (p.weightKg !== undefined ? `${p.weightKg} KG` : ""))}
                    </div>
                    <ArrowRight className="h-4 w-4 group-hover:text-flint group-hover:translate-x-1 transition" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 p-10 md:p-16 bg-foreground text-background relative overflow-hidden">
          <div className="absolute inset-0 industrial-grid opacity-10" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight leading-tight">
              Full model lineup &<br /> deep-dive specs ship next.
            </h2>
            <div>
              <p className="text-background/70 mb-6 leading-relaxed">
                We're engineering the complete listing, filters, comparison tool, and individual
                model pages for {cat.name.toLowerCase()} in the next phase.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 h-14 px-7 bg-flint text-flint-foreground font-medium uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
              >
                Request Quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}