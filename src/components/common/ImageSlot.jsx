import Art from "./Art.jsx";

/**
 * Dedicated image space. Pass `src` for a real image; without it a monochrome
 * placeholder artwork shows with a small label, so it's easy to spot.
 * ratio:    Tailwind aspect class (e.g. "aspect-[3/2]"), or "" to keep the image's own shape.
 * position: CSS object-position when the image is cropped, e.g. "center 40%".
 */
export default function ImageSlot({ src, alt = "", art = "arch", ratio = "aspect-[3/2]", position = "center", inverted = false, label = "Sample image", className = "", eager = false }) {
  return (
    <figure className={`relative overflow-hidden border-2 ${inverted ? "border-white" : "border-black"} ${ratio} ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className={ratio ? "h-full w-full object-cover" : "block h-auto w-full"}
          style={ratio ? { objectPosition: position } : undefined}
        />
      ) : (
        <>
          <Art variant={art} inverted={inverted} className={`h-full w-full ${ratio ? "" : "aspect-[3/2]"}`} />
          <span className="sr-only">{alt}</span>
          {label && (
            <span className={`absolute bottom-0 left-0 px-2 py-1 font-mono text-[10px] uppercase tracking-widest ${inverted ? "bg-white text-black" : "bg-black text-white"}`}>
              {label}
            </span>
          )}
        </>
      )}
    </figure>
  );
}
