import { useState } from "react";
import { ChevronDown, MapPin, MessageCircle, Send } from "lucide-react";
import Reveal from "./Reveal";
import Label from "./Label";
import { BUSINESS, mapsDirections, mapsEmbed, waLink, DEFAULT_WA_MESSAGE } from "../lib/site";

const SERVICES = [
  "Interior Decoration",
  "Custom Carpentry",
  "TV Units & Wall Features",
  "Exterior Design Elements",
  "Wooden Gate Design",
  "Mosquito Net Installation",
  "Something Else",
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", desc: "" });
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const lines = [
      `Hello ${BUSINESS.owner}, I'm enquiring about a project with LA Interior & Carpentry Works.`,
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Service Required: ${form.service || "To be discussed"}`,
      "",
      "Project Description:",
      form.desc || "—",
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.open(waLink(lines), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section id="contact" className="grain relative overflow-hidden bg-graphite py-24 md:py-32 lg:py-40">
      <div className="relative z-[2] mx-auto grid max-w-[1400px] gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <Label text="06 — Project Enquiry" />
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 font-serif text-5xl leading-[0.98] text-ivory md:text-6xl">
              Have a Space
              <br />
              <span className="italic text-gold">in Mind?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md leading-relaxed text-ivory/65">
              Let's turn your ideas into something extraordinary. Share a few details and we'll
              respond with next steps — by call, WhatsApp, or a visit to the studio in
              Tiruchirappalli.
            </p>
          </Reveal>

          <div className="mt-10 space-y-8">
            <Reveal delay={0.12}>
              <p className="text-[10px] uppercase tracking-[0.35em] text-gold">Call</p>
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="mt-2 inline-block font-serif text-3xl text-ivory transition-colors hover:text-gold md:text-4xl"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-[10px] uppercase tracking-[0.35em] text-gold">Visit</p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-ivory/70">{BUSINESS.address}</p>
              <a
                href={mapsDirections}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-ivory/80 transition-colors hover:text-gold"
              >
                <MapPin className="h-4 w-4" /> Get Directions
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.16} className="mt-10">
            <a
              href={waLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 bg-gold px-7 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-graphite transition-colors duration-500 hover:bg-ivory"
            >
              <MessageCircle className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5" />
              WhatsApp Enquiry
            </a>
          </Reveal>

          <Reveal delay={0.18} className="mt-12">
            <div className="overflow-hidden border border-ivory/15">
              <iframe
                title="LA Interior & Carpentry Works — Google Maps"
                src={mapsEmbed}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full md:h-72"
                style={{ filter: "grayscale(0.25) contrast(1.05)", border: 0 }}
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.1} className="h-full">
            <form onSubmit={onSubmit} className="h-full border border-gold/25 bg-ivory p-7 text-forest md:p-12">
              <div className="flex items-baseline justify-between gap-4 border-b border-forest/15 pb-6">
                <h3 className="font-serif text-3xl md:text-4xl">
                  Project <span className="italic text-bronze">Enquiry</span>
                </h3>
                <span className="hidden text-[10px] uppercase tracking-[0.3em] text-forest/40 sm:block">
                  Delivered via WhatsApp
                </span>
              </div>

              <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-forest/50">Name *</span>
                  <input required value={form.name} onChange={set("name")} placeholder="Your name" className="field" />
                </label>
                <label className="block">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-forest/50">Phone *</span>
                  <input required type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 ..." className="field" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-forest/50">Email</span>
                  <input type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className="field" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-forest/50">Service Required</span>
                  <div className="relative">
                    <select value={form.service} onChange={set("service")} className="field cursor-pointer pr-10">
                      <option value="">Select a service</option>
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/40" />
                  </div>
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-forest/50">Project Description</span>
                  <textarea rows={4} value={form.desc} onChange={set("desc")} placeholder="Tell us about your space, timeline and ideas…" className="field resize-none" />
                </label>
              </div>

              <button
                type="submit"
                className="group relative mt-10 w-full overflow-hidden bg-forest py-4 text-[11px] font-medium uppercase tracking-[0.35em] text-ivory"
              >
                <span className="absolute inset-0 -translate-x-[102%] bg-gold transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative flex items-center justify-center gap-3">
                  <Send className="h-4 w-4" /> Send via WhatsApp
                </span>
              </button>
              {sent && (
                <p className="mt-4 text-center text-[10px] uppercase tracking-[0.3em] text-bronze">
                  Thank you — WhatsApp is opening with your enquiry.
                </p>
              )}
              <p className="mt-5 text-center text-[10px] tracking-[0.15em] text-forest/40">
                * Your details go directly to us on WhatsApp — nothing is stored.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
