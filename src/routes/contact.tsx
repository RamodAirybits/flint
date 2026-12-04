import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  FileText,
  Headphones,
} from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Quote — FLINT" },
      { name: "description", content: "Request a quote or contact FLINT. Connect with industrial specialists across our global network." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        <div className="relative mx-auto max-w-[1400px] px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ Contact & Quote</div>
            <h1 className="font-display font-bold text-5xl md:text-8xl tracking-tighter leading-[0.92] max-w-4xl">
              Talk to a specialist.
            </h1>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Configure equipment, request pricing, and get connected with your nearest authorized FLINT partner.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-[1400px] px-6 pb-24 grid lg:grid-cols-[1.3fr_1fr] gap-16">
        {/* Quote Form */}
        <div>
          <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ Request a Quote</div>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">First Name *</label>
                <input
                  type="text"
                  id="first-name"
                  required
                  placeholder="John"
                  className="w-full h-12 bg-surface border border-border px-4 text-sm focus:outline-none focus:border-flint transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Last Name *</label>
                <input
                  type="text"
                  id="last-name"
                  required
                  placeholder="Smith"
                  className="w-full h-12 bg-surface border border-border px-4 text-sm focus:outline-none focus:border-flint transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Company</label>
              <input
                type="text"
                id="company"
                placeholder="Acme Industrial Ltd."
                className="w-full h-12 bg-surface border border-border px-4 text-sm focus:outline-none focus:border-flint transition-colors"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Email *</label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="john@company.com"
                  className="w-full h-12 bg-surface border border-border px-4 text-sm focus:outline-none focus:border-flint transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="+1 555 000 0000"
                  className="w-full h-12 bg-surface border border-border px-4 text-sm focus:outline-none focus:border-flint transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Product Interest</label>
              <select
                id="product-interest"
                className="w-full h-12 bg-surface border border-border px-4 text-sm focus:outline-none focus:border-flint transition-colors appearance-none"
              >
                <option value="">Select a category...</option>
                <option value="air-compressors">Air Compressors</option>
                <option value="pressure-washers">Pressure Washers</option>
                <option value="vacuum-cleaners">Vacuum Cleaners</option>
                <option value="hoists">Hoists</option>
                <option value="welding-plants">Welding Plants</option>
                <option value="chain-blocks">Chain Blocks</option>
                <option value="hand-pallet-truck-tile-cutter">Hand Pallet Truck & Tile Cutter</option>
                <option value="other">Other / Custom Solution</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Message *</label>
              <textarea
                id="message"
                required
                rows={5}
                placeholder="Describe your requirements, operating environment, and any specific technical needs..."
                className="w-full bg-surface border border-border p-4 text-sm focus:outline-none focus:border-flint transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              id="submit-quote"
              className="inline-flex items-center gap-2 h-14 px-8 bg-flint text-flint-foreground font-medium uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
            >
              Send Request <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Contact Sidebar */}
        <div className="space-y-12">
          {/* Support Channels */}
          <div>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ Support Channels</div>
            <div className="space-y-px bg-border">
              {[
                { icon: Headphones, label: "24/7 Technical Support", value: "+94 11 295 1800 / +94 11 296 0595", sub: "Critical operations" },
                { icon: Mail, label: "General Inquiries", value: "info@flint.com", sub: "Response within 24 hours" },
                { icon: FileText, label: "Parts & Service", value: "info@flint.com", sub: "Parts orders & field service" },
                { icon: MessageSquare, label: "Dealer Network", value: "info@flint.com", sub: "Partner inquiries" },
              ].map((ch) => (
                <div key={ch.label} className="bg-background p-6 flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-surface">
                    <ch.icon className="h-5 w-5 text-flint" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{ch.label}</div>
                    <div className="font-medium mt-1 text-sm">{ch.value}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{ch.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Global Offices */}
          <div>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ Global Offices</div>
            <div className="space-y-px bg-border">
              {[
                { region: "Sri Lanka", city: "Ragama", address: "No:210,Thewatte Road,Ragama", hours: "Mon–Fri, 9AM–5PM " },
                //{ region: "Europe", city: "Stuttgart, Germany", address: "Industriestrasse 88, 70173 Stuttgart", hours: "Mon–Fri, 9AM–5PM CET" },
                //{ region: "Asia Pacific", city: "Singapore", address: "12 Tuas View Crescent, S638586", hours: "Mon–Fri, 9AM–6PM SGT" },
                //{ region: "Middle East", city: "Dubai, UAE", address: "Jebel Ali Free Zone, Dubai", hours: "Sun–Thu, 9AM–6PM GST" },
              ].map((office) => (
                <div key={office.region} className="bg-background p-6">
                  <div className="text-xs uppercase tracking-widest text-flint">{office.region}</div>
                  <div className="font-display font-bold text-lg mt-1">{office.city}</div>
                  <div className="flex items-start gap-2 text-xs text-muted-foreground mt-2">
                    <MapPin className="h-3 w-3 shrink-0 mt-0.5 text-flint" />
                    {office.address}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                    <Clock className="h-3 w-3 text-flint" />
                    {office.hours}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}