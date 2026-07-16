import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Search, X, ChevronRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { ThemeToggle } from "./theme-toggle";
import flintLogo from "@/assets/FLINT.png";

const NAV = [
  { label: "Products", to: "/products/$category", params: { category: "air-compressors" }, mega: true },
  { label: "Industries", to: "/industries", params: undefined, mega: false },
  { label: "Solutions", to: "/solutions", params: undefined, mega: false },
  { label: "Technology", to: "/technology", params: undefined, mega: false },
  { label: "About", to: "/about", params: undefined, mega: false },
  { label: "Projects", to: "/projects", params: undefined, mega: false },
  { label: "Support", to: "/support", params: undefined, mega: false },
  { label: "Dealers", to: "/dealers", params: undefined, mega: false },
  { label: "Contact", to: "/contact", params: undefined, mega: false },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mega
          ? "bg-background/85 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
      onMouseLeave={() => setMega(false)}
    >
      <div className="mx-auto max-w-[1400px] px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group" onMouseEnter={() => setMega(false)}>
          <img src={flintLogo} alt="FLINT Logo" className="h-10 w-auto object-contain" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) =>
            item.mega ? (
              <button
                key={item.label}
                onMouseEnter={() => setMega(true)}
                className={`px-3 h-16 text-sm font-medium tracking-wide uppercase flex items-center hover:text-flint transition-colors ${
                  mega ? "text-flint" : ""
                }`}
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.label}
                to={item.to as any}
                params={(item as any).params}
                onMouseEnter={() => setMega(false)}
                className="px-3 h-16 text-sm font-medium tracking-wide uppercase flex items-center hover:text-flint transition-colors"
                activeProps={{ className: "text-flint" }}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Search"
            className="h-10 w-10 rounded-full border border-border bg-surface flex items-center justify-center hover:border-flint transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>
          <ThemeToggle />
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 h-10 px-5 bg-flint text-flint-foreground font-medium text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
          >
            Request Quote
            <ChevronRight className="h-4 w-4" />
          </Link>
          <button
            onClick={() => setMobile(true)}
            className="lg:hidden h-10 w-10 flex items-center justify-center"
            aria-label="Menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mega menu */}
      <AnimatePresence>
        {mega && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 right-0 top-16 bg-background border-b border-border shadow-2xl"
          >
            <div className="mx-auto max-w-[1400px] px-6 py-10 grid grid-cols-12 gap-8">
              <div className="col-span-3">
                <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
                  Featured
                </div>
                <Link
                  to="/products/$category"
                  params={{ category: "air-compressors" }}
                  onClick={() => setMega(false)}
                  className="block group"
                >
                  <div className="aspect-[4/5] bg-surface overflow-hidden mb-3 relative">
                    <img
                      src={PRODUCT_CATEGORIES[0].image}
                      alt=""
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-xs text-flint uppercase tracking-widest mb-1">
                        Flagship
                      </div>
                      <div className="font-display font-bold text-xl">Air Compressors</div>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground group-hover:text-flint transition-colors flex items-center gap-1">
                    Explore range <ChevronRight className="h-3 w-3" />
                  </div>
                </Link>
              </div>

              <div className="col-span-9 grid grid-cols-3 gap-x-8 gap-y-6">
                {PRODUCT_CATEGORIES.map((cat) => (
                  <div key={cat.slug}>
                    <Link
                      to="/products/$category"
                      params={{ category: cat.slug }}
                      onClick={() => setMega(false)}
                      className="group"
                    >
                      <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-1">
                        {cat.subcategories.reduce((s, x) => s + x.modelCount, 0)} models
                      </div>
                      <div className="font-display font-bold text-base mb-2 group-hover:text-flint transition-colors flex items-center gap-1">
                        {cat.name}
                      </div>
                    </Link>
                    <ul className="space-y-1.5">
                      {cat.subcategories.map((sub) => (
                        <li key={sub.slug}>
                          <Link
                            to="/products/$category"
                            params={{ category: cat.slug }}
                            onClick={() => setMega(false)}
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center justify-between group"
                          >
                            <span>{sub.name}</span>
                            <span className="text-[10px] tabular-nums">{sub.modelCount}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 bg-background z-50 lg:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between p-6 border-b border-border">
              <img src={flintLogo} alt="FLINT Logo" className="h-8 w-auto object-contain" />
              <button onClick={() => setMobile(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="p-6 space-y-4">
              {NAV.map((item) => (
                <Link
                  key={item.label}
                  to={item.to as any}
                  params={(item as any).params}
                  onClick={() => setMobile(false)}
                  className="block font-display text-2xl font-bold hover:text-flint"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}