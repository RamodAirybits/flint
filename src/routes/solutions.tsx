import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Wrench,
  Settings2,
  TrendingUp,
  CheckCircle2,
  Headphones,
  LayoutGrid,
  Repeat2,
} from "lucide-react";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Solutions — FLINT" },
      { name: "description", content: "Turnkey industrial systems, service contracts, and customised solutions from FLINT. Engineered for your operation." },
    ],
  }),
  component: SolutionsPage,
});

const CASE_STUDIES = [
  {
    sector: "Automotive Manufacturing",
    result: "34% energy reduction",
    desc: "Deployed 6× FLINT FS-100 screw compressors with centralized FLINT Edge monitoring across a major OEM production line in Mexico, reducing compressed air energy spend by 34% and eliminating unplanned downtime.",
  },
  {
    sector: "Pharmaceutical",
    result: "Zero contamination incidents",
    desc: "Designed a fully oil-free, ISO 8573-1 Class 0 compressed air system for a European pharmaceutical plant. 18 months of operation with zero air quality deviations.",
  },
  {
    sector: "Food & Beverage",
    result: "99.7% system uptime",
    desc: "Deployed a redundant N+1 compressor system with predictive maintenance contracts for a large-scale bottling facility. 99.7% uptime across 3 years of operation.",
  },
];

function SolutionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        <div className="relative mx-auto max-w-[1400px] px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ Solutions</div>
            <h1 className="font-display font-bold text-5xl md:text-8xl tracking-tighter leading-[0.92] max-w-5xl">
              End-to-end industrial systems.
            </h1>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              From individual machines to fully integrated compressed air and power systems — FLINT engineers solve complex industrial challenges at every scale.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="mx-auto max-w-[1400px] px-6 pb-24">
        <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ What We Offer</div>
        <div className="grid md:grid-cols-3 gap-px bg-border">
          {[
            {
              icon: LayoutGrid,
              title: "Turnkey System Design",
              desc: "Full compressed air and power system engineering from site audit to commissioning. Our applications engineers design the system around your load profile, environment, and future capacity needs.",
              points: ["Energy audit & load analysis", "Pipe network design", "Electrical and civil scope", "Equipment procurement & installation"],
            },
            {
              icon: Repeat2,
              title: "Service & Maintenance",
              desc: "Proactive maintenance contracts covering all FLINT equipment. From scheduled oil and filter changes to predictive maintenance powered by the FLINT Edge controller.",
              points: ["Scheduled preventive maintenance", "Predictive fault alerting", "Emergency call-out within 4 hours", "Spare parts included"],
            },
            {
              icon: Settings2,
              title: "Retrofit & Upgrades",
              desc: "Bring legacy systems up to modern efficiency and compliance standards. We retrofit older machines with FLINT Edge controllers, variable frequency drives, and heat recovery systems.",
              points: ["IIoT controller retrofit", "VFD drive upgrades", "Heat recovery integration", "Energy performance guarantee"],
            },
          ].map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-background p-10 flex flex-col"
            >
              <service.icon className="h-8 w-8 text-flint mb-6" />
              <h3 className="font-display font-bold text-2xl mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6 flex-1">{service.desc}</p>
              <ul className="space-y-2">
                {service.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-flint shrink-0 mt-0.5" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How We Work */}
      <section className="bg-surface border-y border-border py-24">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ Our Process</div>
          <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-16 max-w-3xl">
            From brief to running system in 4 steps.
          </h2>
          <div className="grid md:grid-cols-4 gap-px bg-border">
            {[
              { step: "01", title: "Site Audit", desc: "We survey your facility, analyze existing energy data, and define the compressed air demand profile." },
              { step: "02", title: "System Design", desc: "Our engineers produce a full system schematic, pressure drop analysis, and energy cost model for your approval." },
              { step: "03", title: "Installation", desc: "Certified FLINT technicians handle mechanical and electrical installation to factory standards." },
              { step: "04", title: "Commissioning & Training", desc: "We commission every system with a full parameter set and train your team on operation and daily checks." },
            ].map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-surface p-8"
              >
                <div className="font-display font-bold text-5xl text-flint/20 mb-4">{s.step}</div>
                <h3 className="font-display font-bold text-xl mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 mx-auto max-w-[1400px] px-6">
        <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ Case Studies</div>
        <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-16 max-w-3xl">
          Measured results, real operations.
        </h2>
        <div className="grid lg:grid-cols-3 gap-px bg-border">
          {CASE_STUDIES.map((cs, i) => (
            <motion.div
              key={cs.sector}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-background p-8 hover:bg-surface transition-colors border-l-2 border-flint"
            >
              <div className="text-xs uppercase tracking-widest text-flint mb-2">{cs.sector}</div>
              <div className="font-display font-bold text-3xl text-foreground mb-4">{cs.result}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">{cs.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Service CTA */}
      <section className="py-24 bg-foreground text-background relative overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-10" />
        <div className="relative mx-auto max-w-[1400px] px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ Start Today</div>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-tight">
              Tell us about your operation.
            </h2>
            <p className="mt-6 text-background/70 leading-relaxed max-w-lg">
              Our team responds within one business day with an initial assessment and proposal. No obligation, no pressure — just experienced engineers who understand industrial operations.
            </p>
          </div>
          <div className="flex gap-4 flex-wrap">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 h-14 px-8 bg-flint text-flint-foreground font-medium uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
            >
              Request Assessment <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="flex items-center gap-3 text-background/60 text-sm">
              <Headphones className="h-5 w-5 text-flint" />
              24/7 Emergency: +1 800 FLINT 00
            </div>
          </div>
        </div>
      </section>
    </>
  );
}