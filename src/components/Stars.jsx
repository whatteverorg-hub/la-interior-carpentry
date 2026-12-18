import { Star } from "lucide-react";

export default function Stars({ className = "h-3.5 w-3.5" }) {
  return (
    <span className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-gold text-gold`} />
      ))}
    </span>
  );
}
