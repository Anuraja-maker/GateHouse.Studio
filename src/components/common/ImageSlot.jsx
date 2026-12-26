import Art from "./Art.jsx";

/**
 * Image space. Pass `src` for a real image; without it a placeholder artwork shows with a small label.
 * ratio:    Tailwind aspect class (e.g. "aspect-[3/2]"), or "" to keep the image's own shape.
 * position: CSS object-position when the image is cropped, e.g. "center 40%".
 * zoom:     slow zoom on hover of the closest `.group`.
 */
export default function ImageSlot({ src, alt = "", art = "arch", ratio = "aspect-[3/2]", position = "center", label = "Sample image", className = "", eager = false, zoom = false }) {
  return (
    <figure className={`relative overflow-hidden bg-coal ${ratio} ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className={`${ratio ? "h-full w-full object-cover" : "block h-auto w-full"} ${zoom ? "transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.7,.1,1)] group-hover:scale-[1.04]" : ""}`}
          style={ratio ? { objectPosition: position } : undefined}
        />
      ) : (
        <>
          <Art variant={art} className={`h-full w-full ${ratio ? "" : "aspect-[3/2]"}`} />
          <span className="sr-only">{alt}</span>
          {label && <span className="label absolute bottom-3 left-3 bg-black/70 px-2 py-1">{label}</span>}
        </>
      )}
    </figure>
  );
}
