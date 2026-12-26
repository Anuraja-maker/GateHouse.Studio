import QuoteForm from "./QuoteForm.jsx";
import { CONTACT } from "../../utils/constants.js";
import { emailLink, phoneLink, whatsappLink, FREE_CALL_MESSAGE } from "../../services/contactService.js";
import ArrowUpRight from "../common/ArrowUpRight.jsx";

const OPTIONS = [
  { label: "Free 20-min call", value: "Book on WhatsApp", href: () => whatsappLink(FREE_CALL_MESSAGE), external: true },
  { label: "Email", value: CONTACT.email, href: () => emailLink("Project enquiry: Gatehouse") },
  { label: "Call / WhatsApp", value: CONTACT.phoneDisplay, href: phoneLink },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-20 md:py-28">
      <div className="wrap">
        <p className="reveal eyebrow mb-5">
          <span className="text-ash">07 / </span>Start here
        </p>
        <h2 id="contact-title" className="reveal font-display text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.95] tracking-[-0.045em]" style={{ "--i": 1 }}>
          Let's open
          <br />
          the <span className="text-orange">gate.</span>
        </h2>
        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="reveal text-lg leading-relaxed text-ash">
              Book a free 20-minute call, or send a few details for a custom quote. I reply within one working day.
            </p>
            <ul className="reveal mt-10 border-t border-line" style={{ "--i": 1 }}>
              {OPTIONS.map((o) => (
                <li key={o.label} className="border-b border-line">
                  <a
                    href={o.href()}
                    {...(o.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex flex-col gap-1 py-5 no-underline sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="label">{o.label}</span>
                    <span className="break-all text-lg text-bone transition-colors group-hover:text-orange">
                      {o.value} <ArrowUpRight />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="label mt-6">Sri Lanka · GMT+5:30 · Calls across US, UK & EU hours</p>
          </div>
          <div className="reveal lg:col-span-7" style={{ "--i": 2 }}>
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  );
}
