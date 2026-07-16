import { Link } from "@tanstack/react-router";
import { PRODUCT_CATEGORIES } from "@/data/products";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-24">
      <div className="mx-auto max-w-[1400px] px-6 py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-7 w-7 bg-flint flex items-center justify-center text-flint-foreground font-display font-bold text-sm">
              F
            </div>
            <span className="font-display font-bold text-lg">FLINT</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
            Premium industrial equipment engineered for reliability, efficiency, and uncompromising
            performance across every operation.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-flint">
            <span className="h-px w-8 bg-flint" />
            Engineered for Industry
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Products
          </div>
          <ul className="space-y-2">
            {PRODUCT_CATEGORIES.slice(0, 5).map((c) => (
              <li key={c.slug}>
                <Link
                  to="/products/$category"
                  params={{ category: c.slug }}
                  className="text-sm hover:text-flint transition-colors"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Company
          </div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-flint">About</Link></li>
            <li><Link to="/projects" className="hover:text-flint">Projects</Link></li>
            <li><Link to="/technology" className="hover:text-flint">Technology</Link></li>
            <li><Link to="/industries" className="hover:text-flint">Industries</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">
            Support
          </div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/support" className="hover:text-flint">Manuals & Brochures</Link></li>
            <li><Link to="/dealers" className="hover:text-flint">Find a Dealer</Link></li>
            <li><Link to="/contact" className="hover:text-flint">Request Quote</Link></li>
            <li><Link to="/support" className="hover:text-flint">Service Request</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-6 flex flex-col md:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} FLINT Industrial Equipment. All rights reserved.</span>
          <span className="tracking-widest uppercase">Powering Industry · Driving Performance</span>
        </div>
      </div>
    </footer>
  );
}