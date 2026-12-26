import { Link } from "react-router-dom";

const base =
  "group inline-flex h-11 items-center justify-center gap-3 rounded-md px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] no-underline transition-colors duration-300 cursor-pointer";

const variants = {
  // Primary call to action — the 10% orange. Black text keeps 6:1 contrast.
  solid: "bg-orange text-black hover:bg-bone",
  // Secondary on black
  outline: "border border-line text-bone hover:border-bone hover:bg-bone hover:text-black",
  // On bone (light) sections
  dark: "bg-black text-bone hover:bg-orange hover:text-black",
  outlineDark: "border border-line-dark text-black hover:bg-black hover:text-bone",
};

/**
 *  - `to`   → internal page link (React Router)
 *  - `href` → external link (WhatsApp, email…), opens in a new tab when http(s)
 *  - none   → <button>
 *  `arrow`  → adds an arrow that slides on hover
 */
export default function Button({ children, variant = "solid", className = "", arrow = false, to, href, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && (
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      )}
    </>
  );
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {inner}
      </Link>
    );
  }
  if (href) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={classes} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props}>
        {inner}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {inner}
    </button>
  );
}
