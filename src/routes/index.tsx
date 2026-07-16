import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Gauge, Shield, Wrench, Zap } from "lucide-react";
import heroImg from "@/assets/hero-industrial.jpg";
import { PRODUCT_CATEGORIES } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FLINT — Powering Industry. Driving Performance." },
      {
        name: "description",
        content:
          "Premium industrial equipment — air compressors, pressure washers, hoists, welding plants — engineered for reliability and uncompromising performance.",
      },
      { property: "og:title", content: "FLINT — Powering Industry. Driving Performance." },
      {
        property: "og:description",
        content:
          "Premium industrial equipment engineered for reliability, efficiency, and performance.",
      },
    ],
  }),
  component: Index,
});

const STATS = [
  { value: "40+", label: "Years engineering" },
  { value: "120K", label: "Units in operation" },
  { value: "85", label: "Countries served" },
  { value: "24/7", label: "Service network" },
];

const PILLARS = [
  { icon: Gauge, title: "Engineered Performance", body: "Continuous-duty cycles validated under the most demanding industrial conditions." },
  { icon: Shield, title: "Built to Endure", body: "Heavy-gauge materials and precision tolerances for decades of reliable operation." },
  { icon: Zap, title: "Energy Efficient", body: "Optimized drivetrains and intelligent controls cut energy consumption without compromise." },
  { icon: Wrench, title: "Field Serviceable", body: "Modular architecture and a global parts network keep your operation running." },
];

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Industrial air compressor in a manufacturing facility"
            className="h-full w-full object-cover"
            width={1920}
            height={1080}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] w-full px-6 pt-32 pb-40">

        </div>

        {/* Stats strip */}
        <div className="absolute bottom-0 inset-x-0 z-10 border-t border-border bg-background/70">
          <div className="mx-auto max-w-[1400px] px-6 grid grid-cols-2 md:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`py-6 px-4 ${i > 0 ? "md:border-l border-border" : ""}`}
              >
                <div className="font-display text-3xl md:text-4xl font-bold">{s.value}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION LABEL */}
      <section className="mx-auto max-w-[1400px] px-6 pt-32 pb-10">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-3">/ 01 — Equipment</div>
            <h2 className="font-display font-bold text-4xl md:text-6xl leading-none tracking-tight">
              Built for every<br />industrial demand.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground">
            Seven categories of precision-engineered equipment, each refined for the operations that
            depend on it.
          </p>
        </div>
      </section>

      {/* CATEGORY CARDS */}
      <section className="mx-auto max-w-[1400px] px-6 space-y-6">
        {PRODUCT_CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/products/$category"
              params={{ category: cat.slug }}
              className="group relative grid md:grid-cols-2 bg-surface border border-border overflow-hidden tilt-card"
            >
              <div className={`relative aspect-[16/10] md:aspect-auto overflow-hidden ${i % 2 ? "md:order-2" : ""}`}>
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-6 left-6 text-xs uppercase tracking-[0.3em] text-white/80">
                  /{String(i + 1).padStart(2, "0")}
                </div>
              </div>
              <div className="p-8 md:p-14 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">
                    {cat.tagline}
                  </div>
                  <h3 className="font-display font-bold text-3xl md:text-5xl tracking-tight leading-[0.95] mb-5">
                    {cat.name}
                  </h3>
                  <p className="text-muted-foreground max-w-md leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-10 flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {cat.subcategories.slice(0, 3).map((s) => (
                      <span
                        key={s.slug}
                        className="text-xs uppercase tracking-widest px-3 py-1.5 border border-border text-muted-foreground"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-foreground group-hover:text-flint transition-colors">
                    Explore <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </section>

      {/* PILLARS */}
      <section className="mx-auto max-w-[1400px] px-6 pt-32">
        <div className="grid md:grid-cols-2 gap-10 mb-14">
          <div>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-3">/ 02 — Engineering</div>
            <h2 className="font-display font-bold text-4xl md:text-6xl leading-none tracking-tight">
              Four principles.<br />Zero compromise.
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
          {PILLARS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="p-8 border-r border-b border-border bg-surface hover:bg-background transition-colors group"
            >
              <Icon className="h-8 w-8 text-flint mb-6 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
              <h3 className="font-display font-bold text-xl mb-3">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1400px] px-6 pt-32">
        <div className="relative overflow-hidden bg-foreground text-background">
          <div className="absolute inset-0 industrial-grid opacity-10" />
          <div className="relative grid md:grid-cols-2 gap-10 p-12 md:p-20 items-center">
            <div>
              <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ Get started</div>
              <h2 className="font-display font-bold text-4xl md:text-6xl leading-none tracking-tight">
                Engineer your<br />next operation.
              </h2>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-background/70 text-lg leading-relaxed">
                Talk to our industrial specialists. Configure equipment to your exact specifications.
                Find your nearest authorized dealer.
              </p>
              <div className="flex flex-wrap gap-3 mt-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 h-14 px-7 bg-flint text-flint-foreground font-medium uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
                >
                  Request Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/dealers"
                  className="inline-flex items-center gap-2 h-14 px-7 border border-background/30 hover:border-background transition-colors uppercase tracking-wider text-sm"
                >
                  Find a Dealer
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
