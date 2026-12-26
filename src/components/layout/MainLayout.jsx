import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import Snow from "../common/Snow.jsx";
import useSeo from "../../hooks/useSeo.js";
import useReveal from "../../hooks/useReveal.js";

// Scrolls to a Home section when asked (router state or #hash), otherwise to the top on page change.
function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    const target = location.state?.scrollTo || location.hash.replace("#", "");
    if (target) {
      requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);
  return null;
}

export default function MainLayout() {
  useSeo();
  useReveal();
  return (
    <>
      <ScrollManager />
      <Navbar />
      <main id="main" className="min-h-[70vh]">
        <Outlet />
      </main>
      <Footer />
      <Snow />
    </>
  );
}
