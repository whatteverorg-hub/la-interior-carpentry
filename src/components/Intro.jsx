import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Img from "./Img";
import Reveal from "./Reveal";
import Label from "./Label";
import { srcs } from "../lib/images";

const HIGHLIGHTS = [
  "Interior Decoration",
  "Custom Carpentry",
  "Decorative Wall Features",
  "Architectural Exterior Elements",
  "Personalized Space Improvements",
];

const IMG = srcs("interior", 3);

export default function Intro() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="studio" className="relative overflow-hidden bg-ivory py-24 md:py-36">
      <div ref={ref} className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-8">
        <div className="relative order-2 lg:order-1 lg:col-span-7">
          <motion.div style={{ y }} className="relative">
            <div aria-hidden className="absolute -left-4 -top-4 hidden h-full w-full border border-gold/40 md:block" />
            <div className="relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">
              <Img
                srcs={IMG}
                alt="Interior detail crafted by LA Interior & Carpentry Works"
                objectPos="50% 40%"
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </motion.div>
          <p className="mt-4 pl-1 text-[10px] uppercase tracking-[0.3em] text-forest/45">
            In-situ work · Tiruchirappalli
          </p>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5">
          <Reveal>
            <Label light text="01 — The Studio" />
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-serif text-[2.6rem] leading-[1.02] text-forest md:text-6xl">
              Beyond Interiors.
              <br />
              <span className="italic text-bronze">Into Experiences.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-md leading-relaxed text-forest/70">
              LA Interior &amp; Carpentry Works is an interior decoration and carpentry practice in
              Tiruchirappalli — creating spaces that are functional first and visually distinctive
              always. From a single feature wall to a complete transformation, each project is
              shaped around the people who will live with it.
            </p>
          </Reveal>

          <div className="mt-10 border-b border-forest/15">
            {HIGHLIGHTS.map((h, i) => (
              <Reveal key={h} delay={0.05 * i}>
                <div className="group flex items-center gap-5 border-t border-forest/15 py-4">
                  <span className="w-8 font-serif text-sm italic text-bronze">0{i + 1}</span>
                  <span className="text-[12px] uppercase tracking-[0.22em] text-forest/80 transition-transform duration-500 group-hover:translate-x-2 md:text-sm">
                    {h}
                  </span>
                  <span className="ml-auto h-px w-8 bg-forest/20 transition-colors duration-500 group-hover:bg-bronze" />
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <a
              href="#work"
              className="group mt-10 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-forest transition-colors hover:text-bronze"
            >
              See Selected Work
              <ArrowDown className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
