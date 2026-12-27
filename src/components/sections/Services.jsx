import Button from "../common/Button.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import useGoTo from "../../hooks/useGoTo.js";
import { SERVICES, CUSTOM_QUOTE_OPTION } from "../../data/services.js";
import { whatsappLink, FREE_CALL_MESSAGE } from "../../services/contactService.js";

// Editorial price list: one row per service. Hover/focus reveals what's included.
function ServiceRow({ service, index }) {
  const goTo = useGoTo();
  const isCall = service.action === "free-call";
  const onClick = () => (isCall ? window.open(whatsappLink(FREE_CALL_MESSAGE), "_blank", "noopener") : goTo("contact", { service: service.name }));

  return (
    <li className="reveal" style={{ "--i": index % 4 }}>
      <button
        type="button"
        onClick={onClick}
        className="group grid w-full cursor-pointer grid-cols-12 items-start gap-x-4 gap-y-2 border-b border-line py-7 text-left transition-colors duration-500 hover:bg-coal md:items-center md:px-4"
        aria-label={`${service.name}, ${service.price}. ${service.cta}`}
      >
        <span className="col-span-2 font-mono text-xs text-ash md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
        <span className="col-span-10 md:col-span-5">
          <span className="block font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-orange md:text-3xl">
            {service.name}
          </span>
          <span className="mt-2 block max-w-xl text-sm leading-relaxed text-ash 2xl:text-base">{service.summary}</span>
          <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ash md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-all md:duration-500 md:group-hover:mt-3 md:group-hover:max-h-12 md:group-hover:opacity-100">
            {service.includes.map((i) => (
              <span key={i}>+ {i}</span>
            ))}
          </span>
        </span>
        <span className="label col-span-5 col-start-3 md:col-span-2 md:col-start-auto">{service.duration}</span>
        <span className="col-span-5 text-right font-display text-xl font-semibold tracking-tight md:col-span-3 md:text-2xl">{service.price}</span>
        <span
          aria-hidden="true"
          className="col-span-1 hidden h-10 w-10 place-items-center justify-self-end rounded-full border border-line text-bone transition-all duration-500 group-hover:border-orange group-hover:bg-orange group-hover:text-black md:grid"
        >
          →
        </span>
      </button>
    </li>
  );
}

export default function Services() {
  const goTo = useGoTo();
  return (
    <section id="single-services" aria-labelledby="services-title" className="py-20 md:py-28">
      <div className="wrap">
        <SectionHeading
          id="services-title"
          numeral="04"
          eyebrow="Single services"
          title="Need one piece? Start here."
          intro="Not ready for the full brand yet? Book one of these. Every project gets a fixed written quote before any work begins."
        />
        <ul className="border-t border-line">
          {SERVICES.filter((s) => !s.primary).map((s, i) => (
            <ServiceRow key={s.id} service={s} index={i} />
          ))}
        </ul>
        <div className="reveal mt-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-lg text-ash">
            <span className="text-bone">Something bigger or different?</span> Tell me what you need and get a tailored quote. Prices in USD.
          </p>
          <Button variant="outline" arrow onClick={() => goTo("contact", { service: CUSTOM_QUOTE_OPTION })}>
            Get a custom quote
          </Button>
        </div>
      </div>
    </section>
  );
}
