import { Link } from "react-router-dom";
import Logo from "../common/Logo.jsx";
import SectionLink from "../common/SectionLink.jsx";
import { CONTACT, STUDIO } from "../../utils/constants.js";
import { emailLink, phoneLink, whatsappLink } from "../../services/contactService.js";

export default function Footer() {
  const link = "underline-offset-4 hover:underline";
  return (
    <footer className="invert-block border-t-4 border-black bg-black text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo inverted />
          <p className="mt-4 max-w-sm">
            The gate between a hard problem and a clear, on-brand product. UI/UX, web and brand — designed, built and guarded.
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-widest">
            {STUDIO.location} · {STUDIO.timezone}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest">Pages</p>
          <ul className="space-y-2">
            <li><Link to="/" className={link}>Home</Link></li>
            <li><Link to="/work" className={link}>Work</Link></li>
            <li><SectionLink section="services" className={link}>Services & pricing</SectionLink></li>
            <li><SectionLink section="contact" className={link}>Custom quote</SectionLink></li>
          </ul>
        </nav>

        <div>
          <p className="mb-3 font-mono text-xs font-bold uppercase tracking-widest">Contact</p>
          <ul className="space-y-2">
            <li><a href={emailLink()} className={`${link} break-all`}>{CONTACT.email}</a></li>
            <li><a href={phoneLink()} className={link}>{CONTACT.phoneDisplay}</a> <span className="font-mono text-xs">(call / WhatsApp)</span></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp →</a></li>
            <li><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn →</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t-2 border-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 font-mono text-xs uppercase tracking-widest sm:flex-row sm:justify-between">
          <span>© {STUDIO.founded} Gatehouse · {STUDIO.domain}</span>
          <span>Est. {STUDIO.foundedRoman} · Designed & built in-house</span>
        </div>
      </div>
    </footer>
  );
}
