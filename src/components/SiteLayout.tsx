import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { Instagram, Phone, MapPin, Menu, X, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";

const INSTAGRAM_URL = "https://www.instagram.com/athiraacademy?igsh=MTIyenFtYm9za3R6eg==";
const PHONE = "096292 95532";
const ADDRESS = "53, Vanchiyathiyan, Puthu Theru, Vadasery, Nagercoil, Kanyakumari, Tamil Nadu 629001";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/classes", label: "Classes" },
  { to: "/tuition", label: "Tuition" },
  { to: "/nursery", label: "Nursery" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative">
      {/* Ambient blobs */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[42rem] h-[42rem] rounded-full bg-gold/10 blur-3xl animate-blob" />
        <div className="absolute top-1/3 -right-40 w-[36rem] h-[36rem] rounded-full bg-olive/15 blur-3xl animate-blob" style={{ animationDelay: "-6s" }} />
        <div className="absolute bottom-0 left-1/3 w-[30rem] h-[30rem] rounded-full bg-gold-deep/10 blur-3xl animate-blob" style={{ animationDelay: "-12s" }} />
      </div>

      {/* Sticky glass navbar */}
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-2"
            : "py-4"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className={`glass rounded-2xl px-5 py-3 flex items-center justify-between gap-4 transition-all duration-500 ${scrolled ? "shadow-elegant" : ""}`}>
            <Link to="/" className="flex items-center gap-2.5 group">
              <span
                className="w-10 h-10 rounded-full overflow-hidden grid place-items-center bg-background ring-1 ring-gold/40 shadow-[0_0_24px_-6px_oklch(0.82_0.16_88/0.6)] group-hover:scale-105 transition-transform"
              >
                <img src={logo} alt="Athira Academy" className="w-full h-full object-cover" />
              </span>
              <span className="font-display text-lg tracking-tight">
                Athira <span className="text-gradient-gold">Academy</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1 text-sm">
              {navItems.map((n) => {
                const active = n.to === "/" ? location.pathname === "/" : location.pathname.startsWith(n.to);
                return (
                  <Link
                    key={n.to}
                    to={n.to}
                    className={`relative px-3.5 py-2 rounded-lg transition-colors ${
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-lg bg-white/5 ring-1 ring-gold/30"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{n.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Athira Academy on Instagram"
                className="hidden sm:grid w-9 h-9 place-items-center rounded-lg hover:bg-white/5 text-gold-deep hover:text-gold transition"
              >
                <Instagram className="w-[18px] h-[18px]" />
              </a>
              <Link
                to="/contact"
                className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg text-gold-foreground shadow-[0_0_24px_-8px_oklch(0.82_0.16_88/0.7)] hover:-translate-y-0.5 transition-transform"
                style={{ backgroundImage: "var(--gradient-gold)" }}
              >
                <Sparkles className="w-3.5 h-3.5" /> Enroll
              </Link>
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle menu"
                className="md:hidden w-9 h-9 grid place-items-center rounded-lg hover:bg-white/5"
              >
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="md:hidden max-w-6xl mx-auto px-4 mt-2"
            >
              <div className="glass rounded-2xl p-2 flex flex-col">
                {navItems.map((n) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    className="px-4 py-3 rounded-xl text-sm text-foreground/90 hover:bg-white/5"
                    activeProps={{ className: "text-gold-deep" }}
                  >
                    {n.label}
                  </Link>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      <main className="flex-1 relative z-10">
        <Outlet />
      </main>

      {/* Premium footer */}
      <footer className="relative mt-24 border-t border-border/60">
        <div className="absolute inset-x-0 -top-px h-px" style={{ backgroundImage: "var(--gradient-gold)" }} />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-60"
          style={{
            background:
              "radial-gradient(800px 200px at 50% 0%, oklch(0.82 0.16 88 / 0.18), transparent 70%)",
          }}
        />
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                className="w-11 h-11 rounded-full overflow-hidden grid place-items-center bg-background ring-1 ring-gold/40"
              >
                <img src={logo} alt="Athira Academy" className="w-full h-full object-cover" />
              </span>
              <span className="font-display text-xl">Athira <span className="text-gradient-gold">Academy</span></span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-xs">
              Nurturing talent, building character. Arts, academics & early years — all under one luminous roof.
            </p>
          </div>
          <div className="space-y-3 text-sm">
            <h4 className="font-display text-base text-foreground/90 mb-3">Visit & connect</h4>
            <div className="flex items-start gap-3 text-muted-foreground">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-gold-deep" />
              <span>{ADDRESS}</span>
            </div>
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-3 text-muted-foreground hover:text-gold transition">
              <Phone className="w-4 h-4 text-gold-deep" /> {PHONE}
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-gold transition">
              <Instagram className="w-4 h-4 text-gold-deep" /> @athiraacademy
            </a>
          </div>
          <div className="text-sm">
            <h4 className="font-display text-base text-foreground/90 mb-3">Explore</h4>
            <ul className="space-y-2 text-muted-foreground">
              {navItems.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="hover:text-gold transition">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-border/60">
          <div className="max-w-6xl mx-auto px-6 py-5 text-xs text-muted-foreground flex flex-wrap justify-between gap-2">
            <p>© {new Date().getFullYear()} Athira Academy. Crafted with care in Nagercoil.</p>
            <p>All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export { INSTAGRAM_URL, PHONE, ADDRESS };
