import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Globe, ShieldCheck, Factory, Users, Zap, Wrench } from "lucide-react";
import categoryImg from "@/assets/category-industrial.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — FLINT" },
      { name: "description", content: "Four decades of industrial engineering. FLINT builds equipment trusted by operators in all around Sri-Lanka since 2007." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden bg-background text-foreground">
        <div className="absolute inset-0">
          <img src={categoryImg} alt="FLINT Facility" className="h-full w-full object-cover opacity-10 grayscale" />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
          <div className="absolute inset-0 industrial-grid opacity-10" />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ About FLINT</div>
            <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.92] max-w-5xl">
              Engineered to outlast <br className="hidden md:block" /> the elements.
            </h1>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Since 2007, FLINT has been building industrial equipment trusted by operators in All around the Sri-Lanka.
              Our mission hasn't changed: build it stronger, run it longer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
            {[
              { label: "Founded", value: "2007" },
              { label: "Countries Served", value: "1+" },
              { label: "Active Installations", value: "1.2M" },
              { label: "Manufacturing Facilities", value: "4" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-background p-8 lg:p-12"
              >
                <div className="font-display font-bold text-4xl lg:text-5xl tracking-tight text-foreground">
                  {stat.value}
                </div>
                <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-surface">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ Core Principles</div>
          <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight max-w-3xl mb-16">
            We don't compromise on the fundamentals.
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Uncompromising Durability",
                desc: "We use oversized bearings, reinforced chassis, and premium alloys. Our equipment is over-engineered because industrial environments demand it.",
              },
              {
                icon: Factory,
                title: "Precision Manufacturing",
                desc: "Every component is machined to exacting tolerances. Tighter clearances mean higher efficiency, less vibration, and longer operational life.",
              },
              {
                icon: Zap,
                title: "Intelligent Innovation",
                desc: "We integrate IIoT capabilities not as a gimmick, but as a critical tool for predictive maintenance and energy optimization.",
              },
            ].map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-background border border-border p-8 hover:border-flint transition-colors duration-300"
              >
                <value.icon className="h-8 w-8 text-flint mb-6" />
                <h3 className="font-display font-bold text-2xl mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-24 bg-background border-t border-border overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ Global Network</div>
            <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight mb-6">
              Local support, worldwide.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              With 4 primary manufacturing facilities and a network of over 300 authorized dealers,
              FLINT ensures that parts, service, and technical support are never far away.
              Downtime is expensive; our network is built to minimize it.
            </p>

            <ul className="space-y-4">
              {[
                { icon: Globe, text: "Operating in all around SriLanka" },
                { icon: Users, text: "300+ Authorized service partners" },
                { icon: Wrench, text: "24-hour critical parts dispatch" },
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-foreground font-medium">
                  <div className="flex h-10 w-10 items-center justify-center bg-surface border border-border rounded-full">
                    <item.icon className="h-5 w-5 text-flint" />
                  </div>
                  {item.text}
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="relative">
            <div className="absolute inset-0 industrial-grid opacity-30" />
            <div className="aspect-square bg-surface border border-border flex items-center justify-center p-12">
              {/* Minimalist globe representation */}
              <div className="relative w-full h-full rounded-full border border-flint/20 animate-spin-slow">
                <div className="absolute top-1/2 left-0 right-0 h-px bg-flint/20" />
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-flint/20" />
                <div className="absolute inset-4 rounded-full border border-flint/20" />
                <div className="absolute inset-12 rounded-full border border-flint/20" />
                {/* Data points */}
                {[
                  { top: '20%', left: '30%' },
                  { top: '40%', left: '70%' },
                  { top: '60%', left: '20%' },
                  { top: '80%', left: '60%' },
                  { top: '30%', left: '80%' },
                ].map((pos, i) => (
                  <div key={i} className="absolute h-3 w-3 bg-flint rounded-full shadow-[0_0_15px_rgba(255,102,0,0.8)]" style={pos} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background border-t border-border text-center relative overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-10" />
        <div className="relative mx-auto max-w-[800px] px-6">
          <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-8">
            Ready to upgrade your operation?
          </h2>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 h-14 px-8 bg-flint text-flint-foreground font-medium uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
          >
            Contact Sales <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}