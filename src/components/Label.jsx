export default function Label({ text, light = false }) {
  return (
    <p
      className={`flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.4em] md:text-[11px] ${
        light ? "text-bronze" : "text-gold"
      }`}
    >
      <span className={`h-px w-10 md:w-14 ${light ? "bg-bronze/50" : "bg-gold/60"}`} />
      {text}
    </p>
  );
}
