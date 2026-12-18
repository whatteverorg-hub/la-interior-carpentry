const ITEMS = [
  "Interior Decoration",
  "Custom Carpentry",
  "TV Units & Feature Walls",
  "Wooden Gate Design",
  "Exterior & Facade",
  "Poolside Spaces",
  "Decorative Interiors",
  "Mosquito Net Installation",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {ITEMS.map((it) => (
        <span key={it} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-serif text-2xl italic text-ivory/80 md:px-10 md:text-3xl">
            {it}
          </span>
          <span className="text-xs text-gold">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee relative overflow-hidden border-y border-gold/15 bg-forest py-5 md:py-6">
      <div className="animate-marquee flex w-max">
        <Row />
        <Row />
      </div>
    </div>
  );
}
