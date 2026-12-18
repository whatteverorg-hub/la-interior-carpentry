import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS, DEFAULT_WA_MESSAGE, waLink } from "../lib/site";

const EASE = [0.22, 1, 0.36, 1];

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Expertise", href: "#expertise" },
  { label: "Craft", href: "#craft" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled
          ? "border-b border-gold/15 bg-forest/90 py-3 backdrop-blur-md"
          : "bg-transparent py-5 md:py-7"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="flex items-baseline gap-3">
          <span className="font-serif text-2xl tracking-wide text-ivory md:text-3xl">LA</span>
          <span className="hidden text-[9px] uppercase leading-tight tracking-[0.3em] text-ivory/70 md:block">
            Interior &amp; Carpentry
            <br />
            Works · Trichy
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-[11px] uppercase tracking-[0.25em] text-ivory/75 transition-colors after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:text-gold hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={`tel:${BUSINESS.phoneRaw}`}
            className="hidden items-center gap-2 text-[11px] tracking-[0.15em] text-ivory/70 transition-colors hover:text-gold lg:flex"
          >
            <Phone className="h-3.5 w-3.5" />
            {BUSINESS.phoneDisplay}
          </a>
          <a
            href="#contact"
            className="hidden border border-gold/60 px-5 py-2.5 text-[10px] uppercase tracking-[0.3em] text-gold transition-all duration-500 hover:bg-gold hover:text-graphite md:inline-block"
          >
            Start a Project
          </a>
          <button onClick={() => setOpen(true)} aria-label="Open menu" className="text-ivory lg:hidden">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed inset-0 z-[60] flex flex-col bg-forest lg:hidden"
          >
            <div className="flex items-center justify-between px-5 py-6">
              <span className="font-serif text-2xl text-ivory">
                LA{" "}
                <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-ivory/60">
                  Interior &amp; Carpentry
                </span>
              </span>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-ivory transition-colors hover:text-gold">
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="mt-6 flex flex-1 flex-col px-6 md:px-10">
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: EASE }}
                  className="group flex items-center justify-between border-b border-ivory/10 py-5 font-serif text-4xl text-ivory transition-colors hover:text-gold"
                >
                  {l.label}
                  <span className="font-sans text-xs tracking-[0.3em] text-gold/50 transition-colors group-hover:text-gold">
                    0{i + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-4 px-6 pb-10 md:px-10">
              <div className="flex gap-3">
                <a
                  href={`tel:${BUSINESS.phoneRaw}`}
                  className="flex flex-1 items-center justify-center gap-2 border border-gold/50 py-3 text-[10px] uppercase tracking-[0.3em] text-gold"
                >
                  <Phone className="h-4 w-4" /> Call
                </a>
                <a
                  href={waLink(DEFAULT_WA_MESSAGE)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 bg-gold py-3 text-[10px] uppercase tracking-[0.3em] text-graphite"
                >
                  <MessageCircleSmall /> WhatsApp
                </a>
              </div>
              <p className="text-xs leading-relaxed text-ivory/50">{BUSINESS.address}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function MessageCircleSmall() {
  // kept inline to avoid another import line
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}
