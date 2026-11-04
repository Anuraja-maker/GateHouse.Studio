import Button from "../common/Button.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import useGoTo from "../../hooks/useGoTo.js";
import { SERVICES, CUSTOM_QUOTE_OPTION } from "../../data/services.js";
import { whatsappLink, FREE_CALL_MESSAGE } from "../../services/contactService.js";

function ServiceCard({ service }) {
  const goTo = useGoTo();
  const dark = service.featured;
  return (
    <article
      className={`mb-2 flex flex-col border-2 p-5 transition-transform hover:-translate-y-1 ${
        dark ? "invert-block border-black bg-black text-white shadow-hard" : "border-black bg-white shadow-hard"
      }`}
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
        <span className="font-display text-base font-bold">{service.numeral}</span>
        <span>{service.duration}</span>
      </div>
      <h3 className="mt-4 text-lg font-bold leading-snug">{service.name}</h3>
      <p className="mt-1 font-display text-2xl font-bold">{service.price}</p>
      <p className="mt-3 text-sm">{service.summary}</p>
      <ul className="mt-4 space-y-1 font-mono text-[11px] uppercase tracking-wide">
        {service.includes.map((i) => (
          <li key={i}>▪ {i}</li>
        ))}
      </ul>
      <div className="mt-auto pt-5">
        {service.action === "free-call" ? (
          <Button variant="light" href={whatsappLink(FREE_CALL_MESSAGE)} className="w-full">
            {service.cta}
          </Button>
        ) : (
          <Button variant="outline" className="w-full" onClick={() => goTo("contact", { service: service.name })}>
            {service.cta}
          </Button>
        )}
      </div>
    </article>
  );
}

export default function Services() {
  const goTo = useGoTo();
  return (
    <section id="services" aria-labelledby="services-title" className="border-b-4 border-black py-12">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          id="services-title"
          numeral="II"
          eyebrow="Services & pricing"
          title="Clear services. Clear prices."
          intro="Start with a free 20-minute call. Every project gets a fixed quote before work begins."
        />
        <p className="mb-3 font-mono text-[11px] uppercase tracking-widest sm:hidden">Swipe to see all services →</p>
        <div className="swipe-row sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
          <article className="mb-2 flex flex-col justify-between border-2 border-dashed border-black p-5">
            <div>
              <p className="font-display text-base font-bold">VIII</p>
              <h3 className="mt-4 text-lg font-bold">Custom quotation</h3>
              <p className="mt-3 text-sm">
                Something bigger, different, or a mix of services? Tell me what you need and get a tailored quote.
              </p>
            </div>
            <Button variant="solid" className="mt-5 w-full" onClick={() => goTo("contact", { service: CUSTOM_QUOTE_OPTION })}>
              Get a custom quote
            </Button>
          </article>
        </div>
        <p className="mt-6 font-mono text-xs uppercase tracking-widest">Prices in USD · Final price confirmed in writing before any work starts</p>
      </div>
    </section>
  );
}
