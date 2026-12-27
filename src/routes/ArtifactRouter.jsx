// Router used ONLY for the claude.ai preview build (`npm run build:preview`).
// The preview host can't serve real URLs like /work, so pages are kept in memory
// and mirrored to simple hashes: #home, #work, #case-<slug>.
// The real website uses BrowserRouter with clean URLs (see main.jsx).

import { useEffect, useRef } from "react";
import { MemoryRouter, useLocation, useNavigate } from "react-router-dom";

const SECTIONS = ["brand", "single-services", "process", "faq", "contact"];

function pathToHash(path) {
  if (path === "/work") return "work";
  const m = path.match(/^\/work\/([\w-]+)$/);
  return m ? `case-${m[1]}` : "home";
}

function hashToEntry(hash) {
  if (hash === "work") return { pathname: "/work" };
  if (hash.startsWith("case-")) return { pathname: `/work/${hash.slice(5)}` };
  if (SECTIONS.includes(hash)) return { pathname: "/", state: { scrollTo: hash } };
  return { pathname: "/" };
}

function readHash() {
  try {
    return window.location.hash.replace(/^#/, "");
  } catch {
    return "";
  }
}

function HashSync() {
  const location = useLocation();
  const navigate = useNavigate();
  const pathRef = useRef(location.pathname);
  pathRef.current = location.pathname;

  useEffect(() => {
    const wanted = pathToHash(location.pathname);
    const current = readHash();
    if (wanted !== current && !(wanted === "home" && (current === "" || SECTIONS.includes(current)))) {
      try {
        window.location.hash = wanted;
      } catch {
        /* hash not available in this viewer — navigation still works */
      }
    }
  }, [location.pathname]);

  useEffect(() => {
    const onHash = () => {
      const entry = hashToEntry(readHash());
      if (entry.pathname !== pathRef.current || entry.state) navigate(entry.pathname, { state: entry.state });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [navigate]);

  return null;
}

export default function ArtifactRouter({ children }) {
  return (
    <MemoryRouter initialEntries={[hashToEntry(readHash())]}>
      <HashSync />
      {children}
    </MemoryRouter>
  );
}
