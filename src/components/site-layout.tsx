import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navItems, profile } from "@/lib/profile";
import logoAsset from "@/assets/logo.png";

function Loader() {
  const reduceMotion = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (window.sessionStorage.getItem("portfolio-intro-seen") === "true") {
      setDone(true);
      return;
    }
    const t = setTimeout(
      () => {
        window.sessionStorage.setItem("portfolio-intro-seen", "true");
        setDone(true);
      },
      reduceMotion ? 100 : 1400,
    );
    return () => clearTimeout(t);
  }, [done, reduceMotion]);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink text-cream"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="w-full max-w-md px-8">
            <div className="mb-6 flex items-baseline justify-between font-mono-meta text-cream/60">
              <span className="flex items-center gap-3">
                <img src={logoAsset} alt="" className="h-7 w-7 rounded-full object-contain" />
                Alvi Hossain
              </span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                Portfolio
              </motion.span>
            </div>
            <div className="h-px w-full bg-cream/15 overflow-hidden">
              <motion.div
                className="h-full bg-gold"
                initial={{ scaleX: 0, transformOrigin: "left" }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                style={{ transformOrigin: "left" }}
              />
            </div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 font-display text-4xl leading-none"
            >
              Turning conversations
              <br />
              into partnerships.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const desktopNavItems = navItems.filter((item) => item.to !== "/" && item.to !== "/contact");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 16);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`mx-auto flex max-w-[1540px] items-center justify-between rounded-2xl border px-3 py-2.5 transition-[background-color,border-color,box-shadow] duration-300 sm:px-4 ${
            scrolled
              ? "border-navy/10 bg-cream/90 shadow-[0_12px_40px_rgba(14,25,46,0.12)] backdrop-blur-xl"
              : "border-transparent bg-cream/45 backdrop-blur-md"
          }`}
        >
          <Link
            to="/"
            aria-label="Alvi Hossain — Home"
            className="group flex min-h-11 items-center gap-3 rounded-xl pr-2"
          >
            <img
              src={logoAsset}
              alt="Alvi Hossain monogram logo"
              width={96}
              height={96}
              className="h-10 w-10 rounded-xl object-contain shadow-sm ring-1 ring-navy/10 transition-transform duration-300 group-hover:scale-105"
            />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-[1.15rem] text-navy">Alvi Hossain</span>
              <span className="mt-1 text-[0.58rem] font-medium uppercase tracking-[0.18em] text-navy/50">
                Software Sales
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-xl bg-navy/[0.045] p-1 xl:flex"
          >
            {desktopNavItems.map((n) => {
              const active = pathname === n.to;
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-lg px-3 py-2 text-[0.78rem] font-medium transition-colors duration-200 ${
                    active ? "text-cream" : "text-navy/65 hover:bg-cream/70 hover:text-navy"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg bg-navy shadow-sm"
                      transition={{ type: "spring", stiffness: 400, damping: 40 }}
                    />
                  )}
                  <span className="relative">{n.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="group hidden min-h-11 items-center gap-2 rounded-xl bg-navy px-4 text-sm font-medium text-cream shadow-sm transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-forest sm:inline-flex"
            >
              Let's talk
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/15 bg-cream/70 text-navy transition-colors hover:bg-navy hover:text-cream xl:hidden"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            className="fixed inset-0 z-40 overflow-y-auto bg-ink text-cream xl:hidden"
            initial={reduceMotion ? { opacity: 0 } : { clipPath: "circle(0% at 90% 5%)" }}
            animate={{ clipPath: "circle(150% at 90% 5%)" }}
            exit={reduceMotion ? { opacity: 0 } : { clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: reduceMotion ? 0.15 : 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex min-h-full flex-col justify-between px-6 pb-8 pt-24 sm:px-10 sm:pt-28">
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {navItems.map((n, i) => (
                  <motion.div
                    key={n.to}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <Link
                      to={n.to}
                      aria-current={pathname === n.to ? "page" : undefined}
                      className={`group flex min-h-14 items-center justify-between border-b border-cream/10 py-3 transition-colors ${
                        pathname === n.to ? "text-gold" : "text-cream hover:text-gold"
                      }`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono-meta text-cream/40">{n.index}</span>
                        <span className="font-display text-2xl sm:text-3xl">{n.label}</span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 opacity-50 transition-[opacity,transform] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="font-mono-meta text-cream/50">
                {profile.location} · {profile.email}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Footer() {
  return (
    <footer className="relative mt-32 border-t border-navy/10 bg-cream">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-mono-meta text-navy/50">Ready when you are</p>
            <h2 className="mt-4 font-display text-5xl leading-[0.95] text-navy md:text-7xl">
              Let's build the
              <br />
              <em className="text-forest">next chapter.</em>
            </h2>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-cream transition-transform hover:-translate-y-0.5"
            >
              Start a conversation <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="md:col-span-3">
            <p className="font-mono-meta text-navy/50">Contact</p>
            <ul className="mt-4 space-y-2 text-navy">
              <li>{profile.email}</li>
              <li>{profile.phone}</li>
              <li>{profile.location}</li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="font-mono-meta text-navy/50">Elsewhere</p>
            <ul className="mt-4 space-y-2 text-navy">
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-forest"
                >
                  LinkedIn ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-navy/10 pt-6 font-mono-meta text-navy/50 md:flex-row">
          <span>© {new Date().getFullYear()} Alvi Hossain</span>
          <span>Designed & crafted with care · Dhaka</span>
        </div>
      </div>
    </footer>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduceMotion = useReducedMotion();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
        transition={{ duration: reduceMotion ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grain relative min-h-screen bg-cream text-navy">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-navy px-4 py-2 text-cream transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>
      <Loader />
      <Header />
      <main id="main-content" className="pt-24">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}
