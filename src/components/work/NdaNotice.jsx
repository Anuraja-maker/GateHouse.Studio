import Button from "../common/Button.jsx";
import { whatsappLink } from "../../services/contactService.js";

const WALKTHROUGH = "Hi Hiran, I'd like a private walkthrough of your work related to: ";

export default function NdaNotice({ compact = false }) {
  if (compact) {
    return (
      <p className="reveal mt-14 border-t border-line pt-6 text-sm text-ash">
        <span className="text-bone">50+ projects delivered — most can't be shown.</span> Much of my work for banks, fintech and enterprise
        clients is under NDA. Projects here are credited to the companies that own them; ask for a private walkthrough of the rest.
      </p>
    );
  }
  return (
    <aside aria-label="About confidential work" className="reveal flex flex-col gap-6 border-y border-line py-8 md:flex-row md:items-center md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow">Note · 50+ projects, most under NDA</p>
        <p className="mt-3 text-ash">
          These are selected projects only. Work marked NDA shares public-level details, with full credit to the company that owns
          it. Most of my 50+ projects — especially banking, fintech and enterprise products — can't be published. I'm happy to walk
          you through relevant work on a call.
        </p>
      </div>
      <Button variant="outline" href={whatsappLink(WALKTHROUGH)} className="shrink-0" arrow>
        Private walkthrough
      </Button>
    </aside>
  );
}
