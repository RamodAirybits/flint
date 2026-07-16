import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  Cpu,
  Activity,
  BatteryCharging,
  Layers,
  Wifi,
  BarChart3,
  Shield,
  Thermometer,
} from "lucide-react";
import categoryImg from "@/assets/category-industrial.jpg";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: [
      { title: "Technology — FLINT" },
      { name: "description", content: "FLINT Edge IIoT, precision engineering, and advanced materials. Discover the technology that powers FLINT industrial equipment." },
    ],
  }),
  component: TechnologyPage,
});

const FEATURES = [
  {
    id: "edge-controller",
    icon: Cpu,
    title: "FLINT Edge Controller",
    tagline: "Intelligent automation",
    desc: "The FLINT Edge is a purpose-built IIoT controller that monitors 28 machine parameters in real time, building a performance baseline and flagging anomalies before they become failures. Remote diagnostics, OTA firmware updates, and automated service scheduling reduce total cost of ownership by up to 23%.",
    specs: [
      { label: "Parameters Monitored", value: "28" },
      { label: "Update Protocol", value: "OTA" },
      { label: "Uptime Guarantee", value: "99.8%" },
    ],
  },
  {
    id: "airend-design",
    icon: Layers,
    title: "Precision Airend",
    tagline: "Core compression technology",
    desc: "Our airend rotors are machined to ±2 micron tolerances using 5-axis CNC centers, then dynamically balanced to eliminate vibration across the full RPM range. The result is a volumetric efficiency 6-8% above industry average, directly reducing your energy costs.",
    specs: [
      { label: "Rotor Tolerance", value: "±2 μm" },
      { label: "Efficiency Gain", value: "+6-8%" },
      { label: "Bearing Life", value: "60,000 hrs" },
    ],
  },
  {
    id: "energy-recovery",
    icon: BatteryCharging,
    title: "Energy Recovery System",
    tagline: "Heat-to-energy conversion",
    desc: "Up to 90% of the electrical energy consumed by a FLINT compressor is converted into heat during compression. Our optional ERS package recovers this heat for space heating or hot water, reducing total site energy costs by up to 30%.",
    specs: [
      { label: "Heat Recovery", value: "Up to 90%" },
      { label: "Energy Saving", value: "Up to 30%" },
      { label: "Payback Period", value: "< 2 years" },
    ],
  },
];

function TechnologyPage() {
  const [activeFeature, setActiveFeature] = useState(FEATURES[0].id);
  const active = FEATURES.find((f) => f.id === activeFeature)!;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-background text-foreground">
        <div className="absolute inset-0">
          <img src={categoryImg} alt="" className="h-full w-full object-cover opacity-10 grayscale" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
          <div className="absolute inset-0 industrial-grid opacity-10" />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-6 grid lg:grid-cols-2 gap-12 items-end">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ Technology</div>
            <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tighter leading-[0.92]">
              Engineering that earns trust.
            </h1>
            <p className="mt-8 text-lg text-muted-foreground max-w-xl leading-relaxed">
              From sub-micron rotor tolerances to AI-assisted predictive maintenance, every FLINT technology decision starts with one question: how does this benefit the operator?
            </p>
          </motion.div>
          <div className="hidden lg:grid grid-cols-2 gap-px bg-border">
            {[
              { icon: Wifi, label: "IIoT Connected" },
              { icon: Activity, label: "Predictive Maintenance" },
              { icon: BarChart3, label: "Energy Analytics" },
              { icon: Shield, label: "ISO 9001 Certified" },
            ].map((item) => (
              <div key={item.label} className="bg-surface p-8 flex flex-col gap-3">
                <item.icon className="h-7 w-7 text-flint" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Feature Navigator */}
      <section className="mx-auto max-w-[1400px] px-6 py-24">
        <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ Core Technologies</div>
        <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight max-w-3xl mb-16">
          Three pillars of FLINT performance.
        </h2>

        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-0 bg-border">
          {/* Feature Tabs */}
          <div className="space-y-px bg-border">
            {FEATURES.map((f) => (
              <button
                key={f.id}
                id={`tech-tab-${f.id}`}
                onClick={() => setActiveFeature(f.id)}
                className={`w-full p-8 text-left transition-colors flex items-start gap-5 ${
                  activeFeature === f.id ? "bg-surface" : "bg-background hover:bg-surface/60"
                }`}
              >
                <f.icon className={`h-6 w-6 shrink-0 mt-0.5 ${activeFeature === f.id ? "text-flint" : "text-muted-foreground"}`} />
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{f.tagline}</div>
                  <div className={`font-display font-bold text-xl mt-1 ${activeFeature === f.id ? "text-flint" : ""}`}>{f.title}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Feature Detail */}
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-surface p-10 lg:p-14 flex flex-col justify-between"
          >
            <div>
              <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ {active.tagline}</div>
              <h3 className="font-display font-bold text-3xl md:text-4xl tracking-tight mb-6">{active.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-base max-w-xl">{active.desc}</p>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-px bg-border">
              {active.specs.map((s) => (
                <div key={s.label} className="bg-background p-6">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.label}</div>
                  <div className="font-display font-bold text-2xl mt-2 text-flint">{s.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Material Science */}
      <section className="bg-surface border-y border-border py-24 relative overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-10" />
        <div className="relative mx-auto max-w-[1400px] px-6">
          <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ Materials & Processes</div>
          <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight mb-16 max-w-3xl">
            The metallurgy behind every component.
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {[
              { icon: Layers, title: "Cast Iron Cylinders", desc: "Honed to Ra 0.4 µm surface finish for minimal blow-by and maximum ring life." },
              { icon: Thermometer, title: "Thermal Management", desc: "Intercoolers and aftercoolers dimensioned for 55°C ambient — the harshest real-world conditions." },
              { icon: Shield, title: "Epoxy Primer Coating", desc: "7-stage zinc phosphate and epoxy prime ensures corrosion resistance in coastal and marine environments." },
              { icon: Activity, title: "Vibration Isolation", desc: "Anti-vibration mounts on all models reduce structure-borne noise and extend foundation life." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-background p-8 hover:bg-surface transition-colors"
              >
                <item.icon className="h-7 w-7 text-flint mb-5" />
                <h3 className="font-display font-bold text-lg mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ See It in Action</div>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight">
              Book a technical demonstration.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-lg">
              Our applications engineers can walk you through the full FLINT Edge dashboard, airend inspection, and energy analytics on a live machine — remotely or at a facility near you.
            </p>
          </div>
          <div className="flex gap-4 flex-wrap">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 h-14 px-8 bg-flint text-flint-foreground font-medium uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
            >
              Request Demo <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/products/$category"
              params={{ category: "air-compressors" }}
              className="inline-flex items-center gap-2 h-14 px-8 border border-border hover:border-flint hover:text-flint font-medium uppercase tracking-wider text-sm transition-colors"
            >
              View Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}