import Reveal from "./Reveal";
import Label from "./Label";
import Stars from "./Stars";
import { BUSINESS } from "../lib/site";

const QUOTES = [
  {
    q: "Our home is now a true reflection of our style and personality.",
    by: "Client · Google Review",
  },
  {
    q: "Good job done by you...thanks for good service.",
    by: "Client · Google Review",
  },
  {
    q: "I absolutely loved your work. Your work is very professional and made our entire house more beautiful with your unique interiors.",
    by: "Client · Google Review",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-limestone py-24 md:py-32 lg:py-40">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-8 top-1/2 hidden -translate-y-1/2 select-none font-serif text-[24rem] leading-none text-transparent lg:block"
        style={{ WebkitTextStroke: "1.5px rgba(25,37,31,0.07)" }}
      >
        LA
      </span>

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-10 border-b border-forest/20 pb-12 md:pb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <Label light text="05 — Client Voices" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-serif text-5xl leading-[0.95] text-forest md:text-6xl">
                Words from <span className="italic text-bronze">the Home</span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="flex items-end gap-6 md:items-center md:gap-8">
              <p className="font-serif text-7xl leading-none text-forest md:text-8xl">
                {BUSINESS.rating}
                <span className="align-baseline text-2xl text-forest/40 md:text-3xl"> / 5.0</span>
              </p>
              <div>
                <Stars className="h-5 w-5" />
                <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-forest/55">
                  Based on {BUSINESS.reviewCount} Google reviews
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-12 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <figure className="relative pl-7 md:pl-12">
              <span aria-hidden className="absolute -top-6 left-0 font-serif text-8xl leading-none text-gold/60 md:-top-8 md:text-9xl">
                "
              </span>
              <blockquote className="font-serif text-2xl italic leading-snug text-forest md:text-4xl lg:text-[2.75rem]">
                {QUOTES[0].q}
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-4">
                <span className="h-px w-10 bg-bronze/60" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-forest/55">
                  {QUOTES[0].by}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col gap-10 lg:col-span-5">
            {QUOTES.slice(1).map((t, i) => (
              <Reveal key={t.q} delay={0.08 + i * 0.08}>
                <figure className="border-l border-forest/25 pl-6">
                  <blockquote className="font-serif text-xl italic leading-relaxed text-forest/85 md:text-2xl">
                    "{t.q}"
                  </blockquote>
                  <figcaption className="mt-4 text-[10px] uppercase tracking-[0.3em] text-forest/50">
                    — {t.by}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
