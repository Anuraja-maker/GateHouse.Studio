import Button from "../common/Button.jsx";
import { whatsappLink } from "../../services/contactService.js";

const WALKTHROUGH = "Hi Hiran, I'd like a private walkthrough of your work related to: ";

export default function NdaNotice({ compact = false }) {
  if (compact) {
    return (
      <p className="mt-6 border-2 border-dashed border-black p-4 text-sm">
        <strong>50+ projects delivered — most can't be shown.</strong> Much of my work for banks, fintech and enterprise
        clients is under NDA. Projects here are credited to the companies that own them; ask for a private walkthrough of the rest.
      </p>
    );
  }
  return (
    <aside aria-label="About confidential work" className="flex flex-col gap-4 border-2 border-dashed border-black p-5 md:flex-row md:items-center md:justify-between">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-bold uppercase tracking-widest">Note · 50+ projects, most under NDA</p>
        <p className="mt-2">
          These are selected projects only. Work marked <strong>NDA</strong> shares public-level details, with full credit to the
          company that owns it. Most of my 50+ projects — especially banking, fintech and enterprise products — can't be published.
          I'm happy to walk you through relevant work on a call.
        </p>
      </div>
      <Button variant="outline" href={whatsappLink(WALKTHROUGH)} className="shrink-0">
        Request a private walkthrough
      </Button>
    </aside>
  );
}
