import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Search, MapPin, Phone, Globe, CheckCircle2, Truck } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/dealers")({
  head: () => ({
    meta: [
      { title: "Authorized Dealers — FLINT" },
      { name: "description", content: "Find an authorized FLINT dealer or service partner near you. 300+ certified partners across 85 countries." },
    ],
  }),
  component: DealersPage,
});

const DEALERS = [
  { name: "Allied Industrial Solutions", region: "North America", country: "United States", city: "Chicago, IL", phone: "+1 312 555 0100", specialties: ["Air Compressors", "Pressure Washers"] },
  { name: "ProServ Equipment Inc.", region: "North America", country: "Canada", city: "Toronto, ON", phone: "+1 416 555 0190", specialties: ["Hoists", "Welding Plants"] },
  { name: "Technik Industrie GmbH", region: "Europe", country: "Germany", city: "Munich", phone: "+49 89 555 0111", specialties: ["Air Compressors", "Vacuum Cleaners"] },
  { name: "Euro Heavy Tools Ltd.", region: "Europe", country: "United Kingdom", city: "Birmingham", phone: "+44 121 555 0120", specialties: ["Material Handling", "Hoists"] },
  { name: "Mitsuflex Asia Co.", region: "Asia Pacific", country: "Japan", city: "Osaka", phone: "+81 6 5550 1001", specialties: ["Air Compressors", "Welding Plants"] },
  { name: "SGX Industrial Pte. Ltd.", region: "Asia Pacific", country: "Singapore", city: "Singapore", phone: "+65 6555 0188", specialties: ["Pressure Washers", "Chain Saws"] },
  { name: "Gulf Heavy Machinery LLC", region: "Middle East", country: "UAE", city: "Dubai", phone: "+971 4 555 0100", specialties: ["Air Compressors", "Hoists"] },
  { name: "Sahara Equipment Group", region: "Africa", country: "South Africa", city: "Johannesburg", phone: "+27 11 555 0142", specialties: ["Air Compressors", "Material Handling"] },
];

const REGIONS = ["All Regions", "North America", "Europe", "Asia Pacific", "Middle East", "Africa"];

function DealersPage() {
  const [activeRegion, setActiveRegion] = useState("All Regions");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = DEALERS.filter((d) => {
    const regionMatch = activeRegion === "All Regions" || d.region === activeRegion;
    const searchMatch =
      searchQuery === "" ||
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.city.toLowerCase().includes(searchQuery.toLowerCase());
    return regionMatch && searchMatch;
  });

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        <div className="relative mx-auto max-w-[1400px] px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-6">/ Authorized Dealers</div>
            <h1 className="font-display font-bold text-5xl md:text-8xl tracking-tighter leading-[0.92] max-w-4xl">
              Your nearest <br className="hidden md:block" /> FLINT partner.
            </h1>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              300+ authorized service partners across 85 countries. Certified FLINT technicians for installation, service, and spare parts dispatch.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Dealer Directory */}
      <section className="mx-auto max-w-[1400px] px-6 pb-24">
        {/* Search & Filters */}
        <div className="mb-10 flex flex-wrap gap-4 items-center">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              id="dealer-search"
              placeholder="Search by country or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 bg-surface border border-border pl-11 pr-4 text-sm focus:outline-none focus:border-flint transition-colors"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {REGIONS.map((region) => (
              <button
                key={region}
                id={`filter-${region.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setActiveRegion(region)}
                className={`h-10 px-4 text-xs uppercase tracking-wider border transition-colors ${
                  activeRegion === region
                    ? "bg-flint text-flint-foreground border-flint"
                    : "border-border hover:border-flint hover:text-flint"
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-border">
          {filtered.map((dealer, i) => (
            <motion.div
              key={dealer.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              className="bg-background p-8 hover:bg-surface transition-colors group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-xs text-flint uppercase tracking-widest">{dealer.region} · {dealer.country}</div>
                  <h3 className="font-display font-bold text-xl mt-1 group-hover:text-flint transition-colors">{dealer.name}</h3>
                </div>
                <Globe className="h-5 w-5 text-muted-foreground shrink-0 mt-1" />
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <MapPin className="h-4 w-4 text-flint" />
                {dealer.city}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
                <Phone className="h-4 w-4 text-flint" />
                {dealer.phone}
              </div>
              <div className="flex flex-wrap gap-2">
                {dealer.specialties.map((s) => (
                  <span key={s} className="px-3 py-1 text-[10px] uppercase tracking-wider border border-border text-muted-foreground">
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-muted-foreground">
            <p className="text-lg font-display">No dealers found in this region.</p>
            <p className="text-sm mt-2">Try a different filter or contact us directly.</p>
          </div>
        )}
      </section>

      {/* Logistics Strip */}
      <section className="bg-surface border-y border-border py-16">
        <div className="mx-auto max-w-[1400px] px-6 grid md:grid-cols-3 gap-px bg-border">
          {[
            { icon: Truck, title: "24-Hour Dispatch", desc: "Critical spare parts dispatched within 24 hours from regional hubs to minimize your downtime." },
            { icon: CheckCircle2, title: "Certified Technicians", desc: "Every authorized dealer employs FLINT-certified engineers trained in factory service procedures." },
            { icon: Globe, title: "Global Stock Network", desc: "Parts stocked strategically across hubs in Detroit, Stuttgart, Singapore, and Dubai." },
          ].map((item) => (
            <div key={item.title} className="bg-surface p-10">
              <item.icon className="h-7 w-7 text-flint mb-5" />
              <h3 className="font-display font-bold text-xl mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Become a Dealer CTA */}
      <section className="py-24 bg-foreground text-background relative overflow-hidden">
        <div className="absolute inset-0 industrial-grid opacity-10" />
        <div className="relative mx-auto max-w-[1400px] px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs text-flint uppercase tracking-[0.3em] mb-4">/ Partner Program</div>
            <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-tight">
              Become an authorized FLINT dealer.
            </h2>
            <p className="mt-6 text-background/70 leading-relaxed max-w-lg">
              Join our global network and gain access to exclusive pricing, marketing support, factory training, and dedicated account management. FLINT partners are the backbone of our service promise.
            </p>
          </div>
          <div>
            <ul className="space-y-4 mb-8">
              {[
                "Exclusive territory rights",
                "Factory-direct pricing",
                "Certified training programs",
                "Co-marketing support",
                "Priority spare parts allocation",
              ].map((b) => (
                <li key={b} className="flex items-center gap-3 text-background/80">
                  <CheckCircle2 className="h-5 w-5 text-flint shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 h-14 px-8 bg-flint text-flint-foreground font-medium uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
            >
              Apply to Partner <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}