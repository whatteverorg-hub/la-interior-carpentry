import { useState } from "react";

export default function Img({
  srcs,
  alt = "",
  className = "",
  objectPos,
  eager = false,
  fit = "cover",
  ...rest
}) {
  const [i, setI] = useState(0);

  if (i >= srcs.length) {
    return (
      <div aria-hidden className={`relative overflow-hidden bg-pine ${className}`}>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, rgba(185,154,104,0.28) 0px, rgba(185,154,104,0.28) 1px, transparent 1px, transparent 16px)",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="border border-gold/40 px-5 py-3 font-sans text-[9px] uppercase tracking-[0.35em] text-gold/90">
            {alt || "Project Photography"}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={srcs[i]}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`${fit === "contain" ? "object-contain" : "object-cover"} ${className}`}
      style={objectPos ? { objectPosition: objectPos } : undefined}
      onError={() => setI((v) => v + 1)}
      {...rest}
    />
  );
}
