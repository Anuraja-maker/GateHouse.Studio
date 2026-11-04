import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Field from "../common/Field.jsx";
import Button from "../common/Button.jsx";
import { SERVICES, CUSTOM_QUOTE_OPTION } from "../../data/services.js";
import { buildQuoteMessage, emailLink, whatsappLink } from "../../services/contactService.js";
import { CONTACT } from "../../utils/constants.js";

const SERVICE_OPTIONS = [...SERVICES.filter((s) => s.action !== "free-call").map((s) => s.name), CUSTOM_QUOTE_OPTION];
const BUDGETS = ["Not sure yet", "Under $1,000", "$1,000 – $3,000", "$3,000 – $5,000", "$5,000 – $10,000", "$10,000+"];
const TIMELINES = ["Flexible", "As soon as possible", "Within 1 month", "1 – 3 months"];

const EMPTY = { name: "", email: "", company: "", service: SERVICE_OPTIONS[0], budget: BUDGETS[0], timeline: TIMELINES[0], message: "" };

export default function QuoteForm() {
  const location = useLocation();
  const [form, setForm] = useState(EMPTY);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  // Pre-select the service when a visitor clicks a service card's button.
  useEffect(() => {
    const s = location.state?.service;
    if (s && SERVICE_OPTIONS.includes(s)) {
      setForm((f) => ({ ...f, service: s }));
      setReady(false);
    }
  }, [location.state]);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const message = buildQuoteMessage(form);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (ready) {
    return (
      <div className="border-2 border-black bg-white p-6 text-black shadow-hard-white" aria-live="polite">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">Step 2 of 2</p>
        <h3 className="mt-2 text-2xl font-bold">Your request is ready — choose how to send it.</h3>
        <pre className="mt-4 max-h-56 overflow-auto whitespace-pre-wrap border-2 border-black p-3 font-mono text-xs">{message}</pre>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Button variant="solid" href={whatsappLink(message)}>Send on WhatsApp</Button>
          <Button variant="outline" href={emailLink(`Quote request — ${form.service}`, message)}>Send by email</Button>
          <Button variant="outline" type="button" onClick={copy}>{copied ? "Copied ✓" : "Copy message"}</Button>
          <Button variant="outline" type="button" onClick={() => setReady(false)}>← Edit request</Button>
        </div>
        <p className="mt-4 text-xs italic">
          If your email app doesn't open, copy the message and send it to {CONTACT.email}. I reply within one working day.
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-4 border-2 border-black bg-white p-6 text-black shadow-hard-white sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setCopied(false);
        setReady(true);
      }}
    >
      <p className="font-mono text-xs font-bold uppercase tracking-widest sm:col-span-2">Custom quotation · Step 1 of 2</p>
      <Field label="Your name" id="name" required value={form.name} onChange={update} autoComplete="name" placeholder="Jane Smith" />
      <Field label="Email" id="email" type="email" required value={form.email} onChange={update} autoComplete="email" placeholder="jane@company.com" />
      <Field label="Company / website" id="company" value={form.company} onChange={update} placeholder="company.com" />
      <Field label="Service" id="service" as="select" options={SERVICE_OPTIONS} value={form.service} onChange={update} />
      <Field label="Budget (USD)" id="budget" as="select" options={BUDGETS} value={form.budget} onChange={update} />
      <Field label="Timeline" id="timeline" as="select" options={TIMELINES} value={form.timeline} onChange={update} />
      <div className="sm:col-span-2">
        <Field label="What do you need?" id="message" as="textarea" required value={form.message} onChange={update} placeholder="The problem, the goal, and anything I should know." />
      </div>
      <Button variant="solid" type="submit" className="sm:col-span-2">
        Prepare my quote request →
      </Button>
    </form>
  );
}
