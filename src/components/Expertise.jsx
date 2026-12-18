import { ArrowRight, Bug, DoorOpen, Hammer, Landmark, Sofa, Tv } from "lucide-react";
import Reveal from "./Reveal";
import Label from "./Label";

const SERVICES = [
  {
    no: "01",
    icon: Sofa,
    title: "Interior Decoration",
    desc: "Complete interior styling for homes and commercial spaces — layouts, finishes and furnishings that feel considered from the first view.",
  },
  {
    no: "02",
    icon: Hammer,
    title: "Custom Carpentry",
    desc: "Built-to-measure woodwork: wardrobes, vanities, storage and joinery, crafted to tolerances a laser would envy.",
  },
  {
    no: "03",
    icon: Tv,
    title: "TV Units & Wall Features",
    desc: "Media walls and feature panels that anchor a room — layered wood, texture and concealed light.",
  },
  {
    no: "04",
    icon: Landmark,
    title: "Exterior Design Elements",
    desc: "Façade detailing and architectural features that give a building its first, lasting impression.",
  },
  {
    no: "05",
    icon: DoorOpen,
    title: "Wooden Gate Design",
    desc: "Gates and entry pieces designed and carved to become the character of the home itself.",
  },
  {
    no: "06",
    icon: Bug,
    title: "Mosquito Net Installation",
    desc: "Neat, discreet netting and mesh — a small detail, handled with the same care as the large ones.",
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="bg-ivory py-24 md:py-32 lg:py-40">
      <div className="mx-auto mb-16 flex max-w-[1400px] flex-col gap-8 px-5 md:mb-20 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <Reveal>
            <Label light text="03 — Our Expertise" />
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-serif text-5xl leading-[0.95] text-forest md:text-7xl">
              Six Disciplines.
              <br />
              <span className="italic text-bronze">One Standard.</span>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="max-w-sm leading-relaxed text-forest/60 md:text-right">
            From the grand gesture to the quiet detail — every service is delivered with the same
            eye and the same hands.
          </p>
        </Reveal>
      </div>

      <div>
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={0.04 * i}>
            <div
              className={`group grid grid-cols-12 items-center gap-x-4 gap-y-3 border-t border-forest/15 px-5 py-8 transition-colors duration-500 hover:bg-limestone/70 md:px-10 md:py-12 ${
                i % 2 ? "bg-limestone/40" : ""
              }`}
            >
              <span className="col-span-2 font-serif text-xl italic text-bronze/80 md:col-span-1">
                {s.no}
              </span>
              <div className="col-span-10 col-start-3 flex items-center gap-4 md:col-span-5 md:col-start-2 md:gap-5">
                <s.icon
                  className="h-5 w-5 shrink-0 text-bronze md:h-6 md:w-6"
                  strokeWidth={1.25}
                />
                <h3 className="font-serif text-2xl leading-tight text-forest transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                  {s.title}
                </h3>
              </div>
              <p className="col-span-10 col-start-3 max-w-md text-sm leading-relaxed text-forest/65 md:col-span-5 md:col-start-7 md:text-base">
                {s.desc}
              </p>
              <ArrowRight className="col-span-1 hidden h-5 w-5 justify-self-end text-forest/30 transition-all duration-500 group-hover:translate-x-1.5 group-hover:text-bronze md:block" />
            </div>
          </Reveal>
        ))}
        <div className="border-t border-forest/15" />
      </div>
    </section>
  );
}
