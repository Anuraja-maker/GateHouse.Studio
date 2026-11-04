// All outgoing contact links live here, so components never build URLs themselves.
// The site has no backend: the quote form prepares a message the visitor sends
// by WhatsApp or email. To collect forms on a server later (e.g. Formspree),
// add a submitQuote() function here and call it from QuoteForm.jsx.

import { CONTACT } from "../utils/constants.js";

export function whatsappLink(message = "") {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${CONTACT.whatsapp}${text}`;
}

export function emailLink(subject = "", body = "") {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${CONTACT.email}${query ? `?${query}` : ""}`;
}

export function phoneLink() {
  return `tel:${CONTACT.phoneIntl}`;
}

export const FREE_CALL_MESSAGE =
  "Hi Hiran, I'd like to book a free 20-minute call with Gatehouse. Here's a short note about my project: ";

export function buildQuoteMessage(form) {
  const details = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    form.company ? `Company / website: ${form.company}` : null,
    `Service: ${form.service}`,
    form.budget ? `Budget: ${form.budget}` : null,
    form.timeline ? `Timeline: ${form.timeline}` : null,
  ].filter(Boolean);

  return [
    "Hi Hiran, I'd like a custom quote from Gatehouse.",
    "",
    ...details,
    "",
    "Project details:",
    form.message,
  ].join("\n");
}
