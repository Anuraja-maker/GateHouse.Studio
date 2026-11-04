import QuoteForm from "./QuoteForm.jsx";
import { CONTACT } from "../../utils/constants.js";
import { emailLink, phoneLink, whatsappLink, FREE_CALL_MESSAGE } from "../../services/contactService.js";

const OPTIONS = [
  { label: "Free 20-min call", value: "Book on WhatsApp →", href: () => whatsappLink(FREE_CALL_MESSAGE), external: true },
  { label: "Email", value: CONTACT.email, href: () => emailLink("Project enquiry — Gatehouse") },
  { label: "Call / WhatsApp", value: CONTACT.phoneDisplay, href: phoneLink },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="invert-block bg-black py-12 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em]">
            <span className="font-bold">VIII ·</span> Start here
          </p>
          <h2 id="contact-title" className="font-display text-4xl font-bold leading-tight md:text-5xl">
            Let's open the gate.
          </h2>
          <p className="mt-4 text-lg">
            Book a free 20-minute call, or send a few details for a custom quote. I reply within one working day.
          </p>
          <ul className="mt-8 border-t-2 border-white">
            {OPTIONS.map((o) => (
              <li key={o.label} className="border-b-2 border-white">
                <a
                  href={o.href()}
                  {...(o.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex flex-col gap-1 py-4 hover:bg-white hover:px-3 hover:text-black sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-mono text-xs font-bold uppercase tracking-widest">{o.label}</span>
                  <span className="break-all text-lg font-bold">{o.value}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-xs uppercase tracking-widest">Sri Lanka · GMT+5:30 · Calls across US, UK & EU hours</p>
        </div>
        <div className="lg:col-span-7">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
