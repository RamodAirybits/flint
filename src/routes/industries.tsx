import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import airCompressorImg from "@/assets/cat-compressor.jpg";
import pressureWasherImg from "@/assets/cat-pressure-washer.jpg";
import hoistsImg from "@/assets/cat-accessories.jpg";
import weldingPlantImg from "@/assets/welding plant.png";
import categoryImg from "@/assets/category-industrial.jpg";
import vacuumImg from "@/assets/cleaning machine.png";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries — FLINT" },
      { name: "description", content: "FLINT industrial equipment serving Automotive, Aerospace, Food & Beverage, Pharma, Construction, and more." },
    ],
  }),
  component: IndustriesPage,
});

const INDUSTRIES = [
  {
    slug: "automotive",
    name: "Automotive",
    tagline: "Assembly & Paint Lines",
    desc: "FLINT screw compressors and oil-free systems are deployed across major OEM assembly plants and body paint shops globally. We meet the uptime and air quality demands of high-throughput production.",
    requirements: ["Continuous duty ratings", "ISO 8573-1 Class 1-4 air quality", "Centralized monitoring", "Rapid service response"],
    image: airCompressorImg,
    product: "air-compressors",
  },
  {
    slug: "food-beverage",
    name: "Food & Beverage",
    tagline: "Hygienic Processing",
    desc: "Oil-free compressed air and high-pressure cleaning systems built for hygienic processing environments. Our equipment meets EHEDG and FDA guidelines for direct and indirect food contact applications.",
    requirements: ["100% oil-free air", "Stainless contact surfaces", "Hot water cleaning systems", "ATEX rated options"],
    image: pressureWasherImg,
    product: "pressure-washers",
  },
  {
    slug: "pharmaceutical",
    name: "Pharmaceutical",
    tagline: "Clean Air Systems",
    desc: "ISO 8573-1 Class 0 oil-free air for critical pharmaceutical manufacturing processes. FLINT's FO-series compressors are validated for GMP environments with full audit trail documentation.",
    requirements: ["ISO Class 0 oil-free air", "GMP documentation", "Validated equipment", "Redundant N+1 configuration"],
    image: vacuumImg,
    product: "vacuum-cleaners",
  },
  {
    slug: "construction",
    name: "Construction",
    tagline: "Portable Power",
    desc: "Robust portable compressors and chain blocks for demanding construction and civil engineering sites. Engineered for harsh environments, difficult access, and continuous outdoor operation.",
    requirements: ["High ambient temperature rating", "Portable configurations", "Diesel / generator compatible", "IP65 rated controls"],
    image: categoryImg,
    product: "chain-blocks",
  },
  {
    slug: "manufacturing",
    name: "Heavy Manufacturing",
    tagline: "Continuous Duty",
    desc: "Hoists, welding plants, and industrial compressors for steel fabrication, heavy engineering, and large-scale manufacturing operations. Equipment that runs 24/7 without compromise.",
    requirements: ["24/7 continuous ratings", "Heavy duty lifting equipment", "High amperage welding", "Industrial wash-down rating"],
    image: hoistsImg,
    product: "hoists",
  },
  {
    slug: "aerospace",
    name: "Aerospace & Defence",
    tagline: "Mission-Critical Reliability",
    desc: "Precision compressed air and material handling solutions for aerospace component manufacturing and MRO facilities. Traceable, certified, and built to exceed aerospace quality management standards.",
    requirements: ["Full material traceability", "AS9100 compatible", "Ultra-low vibration", "Cleanroom compatible"],
    image: weldingPlantImg,
    product: "welding-plants",
  },
];

function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        <div className="relative mx-auto max-w-[1400px] px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ Industries</div>
            <h1 className="font-display font-bold text-5xl md:text-8xl tracking-tighter leading-[0.92] max-w-4xl">
              Built for the world's hardest jobs.
            </h1>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              FLINT equipment operates in industries where failure is never an option. Every sector has specific demands — we meet every one of them.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industry Sectors */}
      <section className="mx-auto max-w-[1400px] px-6 pb-24 space-y-px bg-border">
        {INDUSTRIES.map((industry, i) => (
          <motion.div
            key={industry.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="bg-background grid lg:grid-cols-[1.2fr_1fr] gap-0"
          >
            {/* Image */}
            <div className={`relative overflow-hidden h-72 lg:h-auto ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <img
                src={industry.image}
                alt={industry.name}
                className="h-full w-full object-cover opacity-60 hover:opacity-80 transition-opacity duration-500 hover:scale-105 transform"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/70 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <div className="text-xs uppercase tracking-widest text-flint mb-1">{industry.tagline}</div>
                <h2 className="font-display font-bold text-3xl">{industry.name}</h2>
              </div>
            </div>

            {/* Content */}
            <div className={`p-10 lg:p-14 flex flex-col justify-between ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              <div>
                <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ {industry.tagline}</div>
                <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight mb-5">{industry.name}</h3>
                <p className="text-muted-foreground leading-relaxed mb-8">{industry.desc}</p>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Key Requirements</div>
                  <ul className="space-y-2">
                    {industry.requirements.map((req) => (
                      <li key={req} className="flex items-center gap-3 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-flint shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-8 flex gap-4 flex-wrap">
                <Link
                  to="/products/$category"
                  params={{ category: industry.product }}
                  className="inline-flex items-center gap-2 h-12 px-6 bg-flint text-flint-foreground font-medium uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
                >
                  View Products <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 h-12 px-6 border border-border hover:border-flint hover:text-flint font-medium uppercase tracking-wider text-sm transition-colors"
                >
                  Get Advice
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Stats Banner */}
      <section className="bg-foreground text-background py-16 border-t border-background/10 relative overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-10" />
        <div className="relative mx-auto max-w-[1400px] px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-background/10">
            {[
              { value: "85+", label: "Countries" },
              { value: "6", label: "Core Industries" },
              { value: "1.2M", label: "Units in Service" },
              { value: "40 yrs", label: "Industry Experience" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-foreground p-8 text-center"
              >
                <div className="font-display font-bold text-4xl text-flint">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-background/60 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 mx-auto max-w-[1400px] px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ Speak to a Specialist</div>
          <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
            Not sure what you need?
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed max-w-lg">
            Our applications engineers work with you to understand your process, assess your site, and recommend the right solution. No pressure, just expertise.
          </p>
        </div>
        <div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 h-14 px-8 bg-flint text-flint-foreground font-medium uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
          >
            Talk to Engineering <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}