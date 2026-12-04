import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Download,
  FileText,
  Gauge,
  Volume2,
  Wind,
  Zap,
  Wrench,
  Shield,
  ChevronRight,
  RotateCw,
} from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES, type Product } from "@/data/products";
import { absUrl } from "@/lib/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";

export const Route = createFileRoute("/products/$category/$model")({
  head: ({ params }) => {
    const p = PRODUCTS.find((x) => x.slug === params.model && x.category === params.category);
    const title = p ? `${p.model} — ${p.series} | FLINT` : "Model — FLINT";
    const desc = p?.description ?? `FLINT ${p?.model ?? "industrial"} product.`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:image", content: p?.image ?? "" },
        { property: "og:url", content: absUrl(`/products/${params.category}/${params.model}`) },
        { property: "og:type", content: "product" },
      ],
      links: p
        ? [{ rel: "canonical", href: absUrl(`/products/${params.category}/${params.model}`) }]
        : [],
      scripts: p
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Product",
                name: `${p.model} ${p.series}`,
                description: p.description,
                image: p.image,
                sku: p.slug,
                mpn: p.model,
                category: p.category,
                brand: { "@type": "Brand", name: "FLINT" },
                manufacturer: { "@type": "Organization", name: "FLINT" },
                additionalProperty: [
                  p.pressureBar ? { "@type": "PropertyValue", name: "Working Pressure", value: `${p.pressureBar} bar` } : null,
                  p.airDeliveryCFM !== undefined ? { "@type": "PropertyValue", name: "Air Delivery", value: `${p.airDeliveryCFM} CFM` } : null,
                  p.motorHP ? { "@type": "PropertyValue", name: "Motor Rating", value: `${p.motorHP} HP` } : null,
                  p.capacityL ? { "@type": "PropertyValue", name: "Tank Capacity", value: `${p.capacityL} L` } : null,
                  p.noiseDb !== undefined ? { "@type": "PropertyValue", name: "Noise Level", value: `${p.noiseDb} dB(A)` } : null,
                  p.weightKg !== undefined ? { "@type": "PropertyValue", name: "Net Weight", value: `${p.weightKg} kg` } : null,
                  { "@type": "PropertyValue", name: "Type", value: p.type },
                  { "@type": "PropertyValue", name: "Series", value: p.series },
                ].filter(Boolean),
                offers: {
                  "@type": "Offer",
                  availability: "https://schema.org/InStock",
                  priceCurrency: "USD",
                  price: 0,
                  priceValidUntil: `${new Date().getFullYear() + 1}-12-31`,
                  url: absUrl(`/products/${params.category}/${params.model}`),
                  seller: { "@type": "Organization", name: "FLINT" },
                },
              }),
            },
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: FAQS.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              }),
            },
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
                  { "@type": "ListItem", position: 2, name: p.category, item: absUrl(`/products/${params.category}`) },
                  { "@type": "ListItem", position: 3, name: p.model, item: absUrl(`/products/${params.category}/${params.model}`) },
                ],
              }),
            },
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "ImageObject",
                "@id": absUrl(`/products/${params.category}/${params.model}#viewer-360`),
                name: `${p.model} — Interactive 360° Product Viewer`,
                description: `Interactive 360-degree viewer of the FLINT ${p.model} ${p.series}. Rotate to inspect from every angle.`,
                contentUrl: p.image,
                thumbnailUrl: p.image,
                representativeOfPage: true,
                encodingFormat: "image/jpeg",
                creditText: "FLINT Industrial",
                creator: { "@type": "Organization", name: "FLINT" },
                copyrightHolder: { "@type": "Organization", name: "FLINT" },
                license: absUrl(`/products/${params.category}/${params.model}`),
                acquireLicensePage: absUrl("/contact"),
                about: { "@type": "Product", name: `${p.model} ${p.series}` },
              }),
            },
          ]
        : [],
    };
  },
  loader: ({ params }) => {
    const product = PRODUCTS.find((p) => p.slug === params.model && p.category === params.category);
    if (!product) throw notFound();
    return product;
  },
  notFoundComponent: () => {
    return (
      <div className="pt-40 px-6 max-w-[1400px] mx-auto">
        <h1 className="font-display text-3xl">Model not found</h1>
        <Link
          to="/"
          className="text-flint mt-4 inline-block"
        >
          Back to Home
        </Link>
      </div>
    );
  },
  errorComponent: ({ error }) => (
    <div className="pt-40 px-6 max-w-[1400px] mx-auto">
      <h1 className="font-display text-3xl">Something went wrong</h1>
      <p className="text-muted-foreground mt-2">{error.message}</p>
    </div>
  ),
  component: ModelPage,
});

const FAQS = [
  {
    q: "What warranty coverage is included?",
    a: "Every FLINT product ships with a comprehensive 24-month manufacturer warranty covering main assemblies. Optional extended coverage up to 5 years is available through your authorized FLINT dealer.",
  },
  {
    q: "How often does this unit require servicing?",
    a: "Standard service intervals are based on operating hours or 12 months — whichever comes first. Our predictive maintenance dashboard alerts you before service is due.",
  },
  {
    q: "Is on-site installation provided?",
    a: "Yes. FLINT's authorized service network handles site survey, foundation requirements, electrical commissioning, and operator training as part of every commercial delivery.",
  },
  {
    q: "Can this model be retrofitted with an intelligent controller?",
    a: "Most current FLINT products are IIoT-ready and support the FLINT Edge controller, providing real-time monitoring, energy analytics, and remote diagnostics out of the box.",
  },
  {
    q: "What spare parts are kept in regional inventory?",
    a: "Filters, lubricants, belts, valves, and consumables are stocked across our 85-country dealer network with 24-hour dispatch on critical items.",
  },
];

const DOWNLOADS = [
  { label: "Product Brochure", size: "3.2 MB", type: "PDF" },
  { label: "Technical Datasheet", size: "1.1 MB", type: "PDF" },
  { label: "Installation Manual", size: "5.7 MB", type: "PDF" },
  { label: "Service & Maintenance Guide", size: "4.4 MB", type: "PDF" },
  { label: "CAD Drawings", size: "12 MB", type: "DWG" },
];

function ModelPage() {
  const product = Route.useLoaderData() as Product;
  const { category } = Route.useParams();
  const [angle, setAngle] = useState(0);

  const categoryProducts = PRODUCTS.filter(p => p.category === category);
  const currentIndex = categoryProducts.findIndex((p) => p.slug === product.slug);
  const next = categoryProducts[(currentIndex + 1) % categoryProducts.length];
  const catInfo = PRODUCT_CATEGORIES.find(c => c.slug === category);
  const categoryName = catInfo?.name ?? "Category";

  return (
    <>
      {/* Breadcrumb */}
      <div className="pt-28 pb-6 mx-auto max-w-[1400px] px-6">
        <nav className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
          <Link to="/" className="hover:text-flint">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/products/$category" params={{ category }} className="hover:text-flint">
            {categoryName}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground">{product.model}</span>
        </nav>
      </div>

      {/* Hero — 360° viewer */}
      <section className="relative overflow-hidden border-y border-border bg-surface">
        <div className="absolute inset-0 industrial-grid opacity-30 pointer-events-none" />
        <div className="relative mx-auto max-w-[1400px] px-6 py-16 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          {/* 360° stage */}
          <div className="relative">
            <div className="absolute -top-2 left-0 text-xs uppercase tracking-[0.3em] text-flint flex items-center gap-2">
              <RotateCw className="h-3 w-3" /> 360° Viewer
            </div>
            <motion.div
              className="relative aspect-square w-full rounded-sm overflow-hidden bg-background border border-border"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.img
                src={product.image}
                alt={`${product.model} — angle ${angle}°`}
                className="h-full w-full object-cover select-none"
                style={{ rotate: `${angle * 0.05}deg` }}
                draggable={false}
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-background/95 to-transparent">
                <input
                  type="range"
                  min={0}
                  max={360}
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                  className="w-full accent-flint cursor-grab"
                  aria-label="Rotate product"
                />
                <div className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
                  <span>Drag to rotate</span>
                  <span className="tabular-nums text-flint">{angle}°</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Title block */}
          <div>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-5">
              / {product.series} Series · {product.type}
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="font-display font-bold text-5xl md:text-7xl tracking-tighter leading-[0.95]"
            >
              {product.model}
            </motion.h1>
            {product.description && (
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
                {product.description}
              </p>
            )}

            {/* Key stats */}
            <div className="mt-10 grid grid-cols-3 gap-px bg-border">
              {[
                { label: "Pressure", value: `${product.pressureBar}`, unit: "bar", show: (product.pressureBar ?? 0) > 0 },
                { label: "Output", value: `${product.airDeliveryCFM}`, unit: "CFM", show: (product.airDeliveryCFM ?? 0) > 0 },
                { label: "Motor", value: `${product.motorHP}`, unit: "HP", show: (product.motorHP ?? 0) > 0 },
                { label: "Capacity", value: `${product.capacityL}`, unit: "L", show: (product.capacityL ?? 0) > 0 && (product.pressureBar ?? 0) === 0 },
                { label: "Weight", value: `${product.weightKg}`, unit: "kg", show: (product.weightKg ?? 0) > 0 && (product.airDeliveryCFM ?? 0) === 0 && (product.capacityL ?? 0) === 0 },
              ].filter(s => s.show).slice(0, 3).map((s) => (
                <div key={s.label} className="bg-surface p-5">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    {s.label}
                  </div>
                  <div className="mt-2 font-display text-3xl font-bold tabular-nums">
                    {s.value}
                    <span className="text-sm text-flint ml-1 font-medium">{s.unit}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#quote"
                className="inline-flex items-center gap-2 h-12 px-6 bg-flint text-flint-foreground font-medium uppercase tracking-wider text-sm hover:opacity-90 transition"
              >
                Request Quote <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#downloads"
                className="inline-flex items-center gap-2 h-12 px-6 border border-border hover:border-flint hover:text-flint font-medium uppercase tracking-wider text-sm transition"
              >
                <Download className="h-4 w-4" /> Brochure
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="mx-auto max-w-[1400px] px-6 py-24">
        <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ Engineering Highlights</div>
        <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight max-w-3xl">
          Built around a few uncompromising ideas.
        </h2>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {[
            { icon: Gauge, t: "Precision Built", b: "Engineered for higher efficiency across the full duty cycle." },
            { icon: Shield, t: "Heavy-Duty Frame", b: "Reinforced chassis dampens vibration and extends lifespan under continuous operation." },
            { icon: Zap, t: "Smart Integration", b: "Advanced monitoring capabilities to predict maintenance and optimize performance." },
            { icon: Wrench, t: "Service-First Layout", b: "Easy-access panels mean common maintenance can be performed quickly." },
          ].map((f, i) => (
            <motion.div
              key={f.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-background p-8 hover:bg-surface transition"
            >
              <f.icon className="h-7 w-7 text-flint" />
              <div className="font-display font-bold text-xl mt-5">{f.t}</div>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{f.b}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Specifications */}
      <section className="bg-foreground text-background py-24 relative overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-10" />
        <div className="relative mx-auto max-w-[1400px] px-6 grid lg:grid-cols-[1fr_1.4fr] gap-12">
          <div>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ Specifications</div>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-tight">
              Numbers that hold up in the field.
            </h2>
            <p className="mt-6 text-background/70 leading-relaxed max-w-md">
              Independently validated across continuous load testing. Performance figures reflect
              standard reference conditions.
            </p>
          </div>
          <div className="border border-background/15">
            <Table>
              <TableBody>
                {[
                  ["Model", product.model],
                  ["Series", product.series],
                  ["Type", product.type],
                  ...(product.capacityL ? [["Capacity", `${product.capacityL} L`]] : []),
                  ...(product.pressureBar ? [["Working Pressure", `${product.pressureBar} bar`]] : []),
                  ...(product.motorHP ? [["Motor Rating", `${product.motorHP} HP`]] : []),
                  ...(product.airDeliveryCFM !== undefined ? [["Output Delivery", `${product.airDeliveryCFM} CFM`]] : []),
                  ...(product.noiseDb !== undefined ? [["Noise Level", `${product.noiseDb} dB(A)`]] : []),
                  ...(product.weightKg !== undefined ? [["Net Weight", `${product.weightKg} kg`]] : []),
                  ...(product.powerSupply ? [["Power Supply", product.powerSupply]] : [["Power Supply", "415 V / 50 Hz / 3-Phase"]]),
                  ...(product.piston !== undefined ? [["Piston", `${product.piston}`]] : []),
                  ...(product.warranty ? [["Warranty", product.warranty]] : [["Warranty", "24 months standard"]]),
                ].map(([k, v]) => (
                  <TableRow key={k} className="border-background/15 hover:bg-background/5">
                    <TableCell className="text-background/60 uppercase tracking-wider text-xs py-4">
                      {k}
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums py-4">{v}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* Applications */}
      {product.applications && product.applications.length > 0 && (
        <section className="mx-auto max-w-[1400px] px-6 py-24">
          <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ Applications</div>
          <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight max-w-3xl">
            Where the {product.model} earns its keep.
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.applications.map((a, i) => (
              <motion.div
                key={a}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group relative p-8 border border-border hover:border-flint transition overflow-hidden"
              >
                <div className="text-flint text-xs uppercase tracking-widest">0{i + 1}</div>
                <div className="font-display font-bold text-2xl mt-3">{a}</div>
                <ArrowUp className="absolute top-6 right-6 h-5 w-5 text-muted-foreground group-hover:text-flint transition" />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Exploded View Technology */}
      <section className="relative bg-surface border-y border-border py-24 overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-30 pointer-events-none" />
        <div className="relative mx-auto max-w-[1400px] px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">
              / Exploded View · Technology
            </div>
            <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tighter leading-[0.95]">
              Every component, deliberately engineered.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-lg">
              Hover the callouts to inspect the primary components. A real-time WebGL exploded view ships with the dedicated technology page.
            </p>
            <Link
              to="/technology"
              className="mt-8 inline-flex items-center gap-2 h-12 px-6 border border-flint text-flint hover:bg-flint hover:text-flint-foreground font-medium uppercase tracking-wider text-sm transition"
            >
              Open 3D Technology Scene <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative aspect-square">
            <motion.img
              src={product.image}
              alt="Exploded view"
              className="absolute inset-0 h-full w-full object-cover opacity-90"
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            {[
              { top: "12%", left: "20%", n: "01", label: "Core Assembly" },
              { top: "38%", left: "72%", n: "02", label: "Main Housing" },
              { top: "62%", left: "18%", n: "03", label: "Power Unit" },
              { top: "82%", left: "60%", n: "04", label: "Control System" },
            ].map((c) => (
              <div
                key={c.n}
                className="absolute flex items-center gap-2 group"
                style={{ top: c.top, left: c.left }}
              >
                <div className="h-8 w-8 rounded-full bg-flint text-flint-foreground text-xs font-bold flex items-center justify-center shadow-lg">
                  {c.n}
                </div>
                <div className="px-3 py-1 bg-background/90 backdrop-blur text-xs uppercase tracking-widest border border-border opacity-0 group-hover:opacity-100 transition">
                  {c.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section id="downloads" className="mx-auto max-w-[1400px] px-6 py-24">
        <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ Downloads</div>
        <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight">Documentation</h2>
        <div className="mt-12 grid md:grid-cols-2 gap-px bg-border">
          {DOWNLOADS.map((d) => (
            <a
              key={d.label}
              href="#"
              className="bg-background p-6 flex items-center justify-between gap-6 hover:bg-surface transition group"
            >
              <div className="flex items-center gap-4">
                <FileText className="h-6 w-6 text-flint" />
                <div>
                  <div className="font-medium">{d.label}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {d.type} · {d.size}
                  </div>
                </div>
              </div>
              <Download className="h-5 w-5 text-muted-foreground group-hover:text-flint transition" />
            </a>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-surface border-y border-border py-24">
        <div className="mx-auto max-w-[1100px] px-6">
          <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ FAQs</div>
          <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
            Frequently asked.
          </h2>
          <Accordion type="single" collapsible className="mt-12">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left font-display text-lg md:text-xl py-6 hover:no-underline hover:text-flint">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6 text-base">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Next model + back link */}
      <section className="mx-auto max-w-[1400px] px-6 py-16 flex flex-wrap items-center justify-between gap-6">
        <Link
          to="/products/$category"
          params={{ category }}
          className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted-foreground hover:text-flint"
        >
          <ArrowLeft className="h-4 w-4" /> All {categoryName}
        </Link>
        {next && (
          <Link
            to="/products/$category/$model"
            params={{ category, model: next.slug }}
            className="group inline-flex items-center gap-4"
          >
            <div className="text-right">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Next model</div>
              <div className="font-display font-bold text-2xl group-hover:text-flint transition">
                {next.model}
              </div>
            </div>
            <ArrowRight className="h-6 w-6 group-hover:text-flint transition" />
          </Link>
        )}
      </section>

      {/* Sticky Quote CTA */}
      <div
        id="quote"
        className="sticky bottom-0 left-0 right-0 z-40 border-t border-border bg-background/95 backdrop-blur-md"
      >
        <div className="mx-auto max-w-[1400px] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex h-10 w-10 items-center justify-center bg-flint/10 text-flint">
              <Wind className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                {product.series} · {product.type}
              </div>
              <div className="font-display font-bold text-lg leading-tight">
                {product.model} — Ready to spec?
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 h-11 px-4 border border-border hover:border-flint hover:text-flint text-sm uppercase tracking-wider transition"
            >
              <Volume2 className="h-4 w-4" /> Talk to Sales
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 h-11 px-5 bg-flint text-flint-foreground text-sm font-medium uppercase tracking-wider hover:opacity-90 transition"
            >
              Request Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function ArrowUp(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      {...props}
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}
