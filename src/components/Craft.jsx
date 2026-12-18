import Img from "./Img";
import Reveal from "./Reveal";
import Label from "./Label";
import { srcs } from "../lib/images";

const DETAILS = [
  { slot: "woodFinish", off: 0, label: "Wooden Finishes", num: "I", span: "md:col-span-5", aspect: "aspect-[4/5]", pos: "35% 45%" },
  { slot: "wallPanel", off: 2, label: "Decorative Wall Panels", num: "II", span: "md:col-span-7", aspect: "aspect-[16/10]", lift: "md:mt-20", pos: "60% 45%" },
  { slot: "carpentry", off: 4, label: "Custom Carpentry", num: "III", span: "md:col-span-4", aspect: "aspect-[3/4]", pos: "50% 50%" },
  { slot: "lighting", off: 1, label: "Lighting Details", num: "IV", span: "md:col-span-4", aspect: "aspect-[3/4]", lift: "md:mt-24", pos: "50% 30%" },
  { slot: "exteriorWood", off: 3, label: "Exterior Wooden Elements", num: "V", span: "md:col-span-4", aspect: "aspect-[3/4]", lift: "md:mt-10", pos: "50% 40%" },
];

export default function Craft() {
  return (
    <section id="craft" className="grain relative overflow-hidden bg-forest py-24 md:py-32 lg:py-40">
      <div className="relative z-[2] mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <Label text="04 — The Craft" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-2xl font-serif text-5xl leading-[0.95] text-ivory md:text-7xl">
                Every Detail Has <span className="italic text-gold">a Purpose.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm leading-relaxed text-ivory/60 md:text-right">
              Proportion, grain, joint and light — the quiet decisions that make a space feel
              made, not assembled.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 md:mt-24 md:grid-cols-12">
          {DETAILS.map((d, i) => (
            <Reveal key={d.label} delay={(i % 3) * 0.08} className={`${d.span} ${d.lift || ""}`}>
              <figure className="group">
                <div className={`relative overflow-hidden ${d.aspect}`}>
                  <Img
                    srcs={srcs(d.slot, d.off)}
                    alt={d.label}
                    objectPos={d.pos}
                    className="absolute inset-0 h-full w-full transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 border border-ivory/0 transition-colors duration-700 group-hover:border-gold/50" />
                </div>
                <figcaption className="mt-5 flex items-center gap-4">
                  <span className="font-serif text-lg italic text-gold">{d.num}</span>
                  <span className="h-px w-7 bg-gold/40" />
                  <span className="text-[10px] uppercase tracking-[0.32em] text-ivory/60 transition-colors duration-500 group-hover:text-ivory">
                    {d.label}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
