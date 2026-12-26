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
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-500 ${
        scrolled || open ? "border-b border-line bg-black/85 backdrop-blur-md" : "border-b border-transparent bg-black"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:bg-orange focus:p-2 focus:text-black">
        Skip to content
      </a>
      <nav aria-label="Main" className="wrap flex h-20 items-center justify-between gap-6">
        <Link to="/" aria-label="Gatehouse — home" className="no-underline">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.label}>
              <NavItem link={l} className="link-line text-sm text-bone/80 hover:text-bone" />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(FREE_CALL_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message on WhatsApp"
            className="grid h-11 w-11 place-items-center rounded-md bg-orange text-black no-underline transition-colors duration-300 hover:bg-bone max-sm:hidden"
          >
            →
          </a>
          <Button variant="solid" href={whatsappLink(FREE_CALL_MESSAGE)} className="max-sm:hidden">
            Start a project
          </Button>
          <button
            type="button"
            className="h-11 rounded-md border border-line px-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-bone hover:border-bone lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full z-30 flex h-[calc(100dvh-5rem)] flex-col bg-black px-5 py-8 lg:hidden">
          <ul className="flex flex-col">
            {NAV_LINKS.map((l) => (
              <li key={l.label} className="border-b border-line">
                <NavItem
                  link={l}
                  onNavigate={() => setOpen(false)}
                  className="flex items-baseline justify-between py-5 font-display text-4xl font-semibold tracking-tight text-bone hover:text-orange"
                />
              </li>
            ))}
          </ul>
          <Button variant="solid" href={whatsappLink(FREE_CALL_MESSAGE)} className="mt-auto w-full" arrow>
            Book a free 20-min call
          </Button>
        </div>
      )}
    </header>
  );
}
