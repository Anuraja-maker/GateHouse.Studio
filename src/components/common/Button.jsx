import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center gap-2 border-2 px-5 py-2.5 font-bold text-sm uppercase tracking-wide transition-colors cursor-pointer no-underline";

const variants = {
  outline: "border-black bg-white text-black hover:bg-black hover:text-white",
  solid: "border-black bg-black text-white hover:bg-white hover:text-black",
  // for use on black (inverted) blocks
  light: "border-white bg-white text-black hover:bg-black hover:text-white",
  ghostLight: "border-white bg-black text-white hover:bg-white hover:text-black",
};

/**
 * One button for everything:
 *  - `to`   → internal page link (React Router)
 *  - `href` → external link (WhatsApp, email…), opens in a new tab when http(s)
 *  - none   → <button>
 */
export default function Button({ children, variant = "outline", className = "", to, href, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
