import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../common/Logo.jsx";
import Button from "../common/Button.jsx";
import SectionLink from "../common/SectionLink.jsx";
import { NAV_LINKS } from "../../utils/constants.js";
import { whatsappLink, FREE_CALL_MESSAGE } from "../../services/contactService.js";

function NavItem({ link, onNavigate, className }) {
  if (link.to) {
    return (
      <Link to={link.to} onClick={onNavigate} className={className}>
        {link.label}
      </Link>
    );
  }
  return (
    <SectionLink section={link.section} onNavigate={onNavigate} className={className}>
      {link.label}
    </SectionLink>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const linkClass = "px-2 py-1 font-mono text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white";

  return (
    <header className="sticky top-0 z-40 border-b-4 border-black bg-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:bg-black focus:p-2 focus:text-white">
        Skip to content
      </a>
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" aria-label="Gatehouse — home" className="no-underline">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-3 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <NavItem link={l} className={linkClass} />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button variant="solid" href={whatsappLink(FREE_CALL_MESSAGE)} className="max-sm:hidden">
            Free 20-min call
          </Button>
          <button
            type="button"
            className="border-2 border-black px-3 py-2 font-mono text-xs font-bold uppercase lg:hidden hover:bg-black hover:text-white"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="invert-block absolute inset-x-0 top-full z-30 flex h-screen flex-col bg-black px-6 py-8 text-white lg:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <li key={l.label} className="border-b-2 border-white">
                <NavItem link={l} onNavigate={() => setOpen(false)} className="block py-4 font-display text-3xl font-bold hover:bg-white hover:text-black" />
              </li>
            ))}
          </ul>
          <Button variant="light" href={whatsappLink(FREE_CALL_MESSAGE)} className="mt-8">
            Book a free 20-min call
          </Button>
        </div>
      )}
    </header>
  );
}
