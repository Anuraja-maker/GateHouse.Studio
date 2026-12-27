import { Link } from "react-router-dom";
import Logo from "../common/Logo.jsx";
import SectionLink from "../common/SectionLink.jsx";
import { CONTACT, STUDIO } from "../../utils/constants.js";
import { emailLink, phoneLink, whatsappLink } from "../../services/contactService.js";
import ArrowUpRight from "../common/ArrowUpRight.jsx";

export default function Footer() {
  const link = "link-line text-bone/80 hover:text-bone";
  return (
    <footer className="overflow-hidden border-t border-line bg-black">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <Logo />
          <p className="mt-6 max-w-sm text-ash">
            The gate between a hard problem and a clear, on-brand product. Brand, web and UI/UX: designed, built and guarded.
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="label mb-5">Pages</p>
          <ul className="space-y-3">
            <li><Link to="/" className={link}>Home</Link></li>
            <li><Link to="/work" className={link}>Work</Link></li>
            <li><SectionLink section="brand" className={link}>Brand ecosystem</SectionLink></li>
            <li><SectionLink section="single-services" className={link}>Single services</SectionLink></li>
            <li><SectionLink section="contact" className={link}>Custom quote</SectionLink></li>
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="label mb-5">Contact</p>
          <ul className="space-y-3">
            <li><a href={emailLink()} className={`${link} break-all`}>{CONTACT.email}</a></li>
            <li><a href={phoneLink()} className={link}>{CONTACT.phoneDisplay}</a></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp <ArrowUpRight /></a></li>
            <li><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn <ArrowUpRight /></a></li>
          </ul>
        </div>
      </div>

      {/* Oversized wordmark — the gate closes the page. SVG so it always fits the width exactly. */}
      <div className="wrap" aria-hidden="true">
        <svg viewBox="0 0 1000 120" className="block w-full select-none" role="presentation">
          <text x="0" y="112" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="#141414" fontFamily="Cinzel, serif" fontWeight="700" fontSize="150">
            GATEHOUSE
          </text>
        </svg>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-ash sm:flex-row sm:justify-between">
          <span>© {STUDIO.founded} Gatehouse · {STUDIO.domain}</span>
          <span>{STUDIO.location} · {STUDIO.timezone}</span>
        </div>
      </div>
    </footer>
  );
}
