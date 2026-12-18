import { MapPin, MessageCircle, Phone } from "lucide-react";
import Stars from "./Stars";
import { BUSINESS, mapsDirections, waLink, DEFAULT_WA_MESSAGE } from "../lib/site";

const NAV = [
  ["Studio", "#studio"],
  ["Selected Work", "#work"],
  ["Expertise", "#expertise"],
  ["The Craft", "#craft"],
  ["Reviews", "#reviews"],
  ["Contact", "#contact"],
];

const SERVICES = [
  "Interior Decoration",
  "Custom Carpentry",
  "TV Units & Wall Features",
  "Exterior Design Elements",
  "Wooden Gate Design",
  "Mosquito Net Installation",
];

function FootHeading({ children }) {
  return <p className="text-[10px] uppercase tracking-[0.35em] text-gold">{children}</p>;
}

export default function Footer() {
  return (
    <footer className="bg-forest">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col gap-6 border-b border-ivory/10 py-14 md:flex-row md:items-end md:justify-between md:py-16">
          <p className="font-serif text-4xl leading-tight text-ivory md:text-5xl">
            LA <span className="italic text-gold">Interior</span> &amp; Carpentry Works
          </p>
          <p className="text-[10px] uppercase tracking-[0.4em] text-ivory/50">
            Tiruchirappalli · Tamil Nadu, India
          </p>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-12 md:py-16">
          <div className="md:col-span-4">
            <p className="max-w-xs text-sm leading-relaxed text-ivory/60">
              An interior decoration and carpentry practice crafting distinctive homes, façades and
              the fine details in between.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Stars />
              <p className="text-[10px] uppercase tracking-[0.3em] text-ivory/60">
                {BUSINESS.rating} / 5 · {BUSINESS.reviewCount} Google Reviews
              </p>
            </div>
          </div>

          <div className="md:col-span-2">
            <FootHeading>Explore</FootHeading>
            <ul className="mt-5 space-y-3">
              {NAV.map(([t, h]) => (
                <li key={h}>
                  <a href={h} className="text-sm text-ivory/65 transition-colors hover:text-gold">
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <FootHeading>Services</FootHeading>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s}>
                  <a href="#expertise" className="text-sm text-ivory/65 transition-colors hover:text-gold">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <FootHeading>Contact</FootHeading>
            <ul className="mt-5 space-y-4 text-sm text-ivory/65">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {BUSINESS.address}
              </li>
              <li>
                <a href={`tel:${BUSINESS.phoneRaw}`} className="flex items-center gap-3 transition-colors hover:text-gold">
                  <Phone className="h-4 w-4 text-gold" /> {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={waLink(DEFAULT_WA_MESSAGE)} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition-colors hover:text-gold">
                  <MessageCircle className="h-4 w-4 text-gold" /> WhatsApp
                </a>
              </li>
              <li>
                <a href={mapsDirections} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition-colors hover:text-gold">
                  <MapPin className="h-4 w-4 text-gold" /> Directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-ivory/10 py-8 text-[10px] uppercase tracking-[0.3em] text-ivory/40 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} LA Interior &amp; Carpentry Works</p>
          <p>Interiors · Carpentry · Detail</p>
        </div>
      </div>
    </footer>
  );
}
