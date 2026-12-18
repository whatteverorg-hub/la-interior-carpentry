import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Img from "./Img";
import Reveal from "./Reveal";
import Label from "./Label";
import { srcs } from "../lib/images";

const WORK = [
  { slot: "facade", off: 0, cat: "Exterior & Facade Design", title: "A Façade With Presence", span: "md:col-span-7", aspect: "aspect-[16/10]", pos: "50% 30%" },
  { slot: "gate", off: 1, cat: "Custom Wooden Gates", title: "The Gateway, Considered", span: "md:col-span-5", aspect: "aspect-[3/4]", lift: "md:mt-24", pos: "50% 25%" },
  { slot: "pool", off: 2, cat: "Outdoor & Poolside Spaces", title: "Life at the Edge of Water", span: "md:col-span-5", aspect: "aspect-[4/3]", pos: "50% 60%" },
  { slot: "tv", off: 3, cat: "TV Units & Feature Walls", title: "A Wall Built Around Light", span: "md:col-span-7", aspect: "aspect-[16/9]", lift: "md:mt-20", pos: "50% 35%" },
  { slot: "decor", off: 4, cat: "Decorative Interior Elements", title: "Ornament, On Purpose", span: "md:col-span-4", aspect: "aspect-[3/4]", pos: "50% 40%" },
  { slot: "carpentry", off: 5, cat: "Carpentry Work", title: "Joinery You Can Feel", span: "md:col-span-8", aspect: "aspect-[16/10]", pos: "50% 45%" },
  { slot: "facade", off: 6, cat: "Exterior & Facade Design", title: "Form Meets Facade", span: "md:col-span-5", aspect: "aspect-[3/4]", lift: "md:mt-24", pos: "50% 30%" },
  { slot: "featureWall", off: 7, cat: "TV Units & Feature Walls", title: "Layered Texture, Warm Light", span: "md:col-span-7", aspect: "aspect-[16/10]", pos: "50% 35%" },
  { slot: "woodFinish", off: 8, cat: "Carpentry Work", title: "The Final Surface", span: "md:col-span-12", aspect: "aspect-[16/9] md:aspect-[21/9]", pos: "50% 40%" },
];

export default function Portfolio() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
      else if (e.key === "ArrowRight") setActive((v) => (v + 1) % WORK.length);
      else if (e.key === "ArrowLeft") setActive((v) => (v - 1 + WORK.length) % WORK.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section id="work" className="grain relative overflow-hidden bg-forest py-24 md:py-32 lg:py-40">
      <div className="relative z-[2] mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="mb-16 flex flex-col gap-8 md:mb-24 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <Label text="02 — Selected Work" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-serif text-5xl leading-[0.95] text-ivory md:text-7xl">
                Selected <span className="italic text-gold">Work</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm leading-relaxed text-ivory/60 md:text-right">
              A selection of projects across Tiruchirappalli — exteriors, gates, living spaces and
              the fine joinery in between. Select any piece to view it in full.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {WORK.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 0.08} className={`${w.span} ${w.lift || ""}`}>
              <figure className="group">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`View ${w.title}`}
                  className="relative block w-full cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                >
                  <div className={`relative ${w.aspect}`}>
                    <Img
                      srcs={srcs(w.slot, w.off)}
                      alt={`${w.title} — ${w.cat}`}
                      objectPos={w.pos}
                      className="absolute inset-0 h-full w-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-graphite/60 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                    <span className="absolute left-4 top-4 border border-ivory/30 bg-graphite/40 px-3 py-1.5 font-serif text-sm italic text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100">
                      0{i + 1}
                    </span>
                    <span className="absolute bottom-4 right-4 translate-y-2 bg-ivory px-4 py-2 font-sans text-[9px] uppercase tracking-[0.3em] text-graphite opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      View
                    </span>
                  </div>
                </button>
                <figcaption className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold">{w.cat}</p>
                    <h3 className="mt-2 font-serif text-xl text-ivory md:text-2xl">{w.title}</h3>
                  </div>
                  <span className="font-serif text-xl text-ivory/25 transition-colors duration-500 group-hover:text-gold">
                    ↗
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <Lightbox
            idx={active}
            onClose={() => setActive(null)}
            onPrev={() => setActive((v) => (v - 1 + WORK.length) % WORK.length)}
            onNext={() => setActive((v) => (v + 1) % WORK.length)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function Lightbox({ idx, onClose, onPrev, onNext }) {
  const w = WORK[idx];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={w.title}
      className="fixed inset-0 z-[90] flex flex-col bg-graphite/95 backdrop-blur-md"
    >
      <div
        className="flex items-center justify-between px-5 py-5 md:px-10"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-serif text-xl italic text-gold md:text-2xl">
          {String(idx + 1).padStart(2, "0")}
          <span className="ml-3 font-sans text-xs not-italic tracking-[0.3em] text-ivory/50">
            of {String(WORK.length).padStart(2, "0")}
          </span>
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-ivory/70 transition-colors hover:text-gold"
        >
          Close <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-14 md:px-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Img
              srcs={srcs(w.slot, w.off)}
              alt={w.title}
              eager
              fit="contain"
              objectPos={w.pos}
              className="max-h-[68vh] max-w-full"
            />
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 -translate-y-1/2 border border-ivory/20 p-3 text-ivory/70 transition-all hover:border-gold/60 hover:text-gold md:left-8 md:p-4"
        >
          <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Next image"
          className="absolute right-3 top-1/2 -translate-y-1/2 border border-ivory/20 p-3 text-ivory/70 transition-all hover:border-gold/60 hover:text-gold md:right-8 md:p-4"
        >
          <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
        </button>
      </div>

      <div
        className="flex flex-col gap-3 px-5 pb-7 md:flex-row md:items-end md:justify-between md:px-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-gold">{w.cat}</p>
          <h3 className="mt-1 font-serif text-xl text-ivory md:text-2xl">{w.title}</h3>
        </div>
        <p className="hidden text-[10px] uppercase tracking-[0.3em] text-ivory/40 md:block">
          Use arrow keys to browse · Esc to close
        </p>
      </div>
    </motion.div>
  );
}
