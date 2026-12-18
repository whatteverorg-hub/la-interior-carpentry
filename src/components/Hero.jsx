import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Img from "./Img";
import Stars from "./Stars";
import { srcs } from "../lib/images";
import { BUSINESS } from "../lib/site";

const EASE = [0.22, 1, 0.36, 1];
const HERO = srcs("hero");

function Line({ children, delay }) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const yImg = useTransform(scrollY, [0, 900], [0, 140]);
  const yText = useTransform(scrollY, [0, 500], [0, 90]);
  const oText = useTransform(scrollY, [0, 420], [1, 0]);

  return (
    <section id="top" className="relative flex h-[100svh] min-h-[640px] items-end overflow-hidden bg-graphite">
      <motion.div style={{ y: yImg }} className="absolute inset-x-0 -bottom-32 top-0">
        <Img
          srcs={HERO}
          alt="Wooden gate and exterior work by LA Interior & Carpentry Works"
          eager
          objectPos="50% 35%"
          className="h-full w-full animate-kenburns"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-graphite/80 via-graphite/10 to-graphite/95" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_100%,rgba(23,26,24,0.55),transparent_60%)]" />

      <motion.div
        style={{ y: yText, opacity: oText }}
        className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-24 md:px-10 md:pb-28"
      >
        <div className="mb-7 flex items-center gap-4 md:mb-9">
          <span className="h-px w-10 bg-gold md:w-16" />
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: EASE }}
            className="text-[10px] uppercase tracking-[0.42em] text-gold md:text-xs"
          >
            Interior Design &amp; Carpentry · Tiruchirappalli
          </motion.p>
        </div>

        <h1 className="font-serif text-[clamp(2.6rem,12vw,8.5rem)] leading-[0.95] text-ivory">
          <Line delay={0.15}>Crafting Spaces.</Line>
          <Line delay={0.3}>
            <span className="italic text-gold">Defining Living.</span>
          </Line>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.9, ease: EASE }}
          className="mt-6 max-w-xl text-sm leading-relaxed text-ivory/75 md:text-base"
        >
          Thoughtfully designed interiors and distinctive carpentry that bring character, comfort
          and craftsmanship into every space.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.9, ease: EASE }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-3 bg-ivory px-7 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-graphite transition-colors duration-500 hover:bg-gold"
          >
            Explore Our Work
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 border border-ivory/40 px-7 py-4 text-[11px] uppercase tracking-[0.28em] text-ivory transition-all duration-500 hover:border-gold hover:text-gold"
          >
            Start Your Project
          </a>
        </motion.div>

        <motion.a
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.35, duration: 0.8 }}
          href="#reviews"
          className="mt-10 inline-flex items-center gap-3 border-l border-gold/50 py-1 pl-4 text-ivory/70 transition-colors hover:text-gold"
        >
          <Stars />
          <span className="text-[10px] uppercase tracking-[0.25em]">
            {BUSINESS.rating} / 5 · {BUSINESS.reviewCount} Google Reviews
          </span>
        </motion.a>
      </motion.div>

      <div className="absolute bottom-8 right-6 z-10 hidden items-end md:flex">
        <div className="flex flex-col items-center gap-4">
          <span className="text-[9px] uppercase tracking-[0.45em] text-ivory/50 [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="relative block h-16 w-px overflow-hidden bg-ivory/20">
            <span className="animate-scrolldot absolute left-0 top-0 h-1/2 w-full bg-gold" />
          </span>
        </div>
      </div>
    </section>
  );
}
