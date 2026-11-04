import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * Go to a section of the Home page from anywhere, e.g. goTo("contact", { service: "Brand Identity" }).
 * Extra data travels in router state (used to pre-select a service in the quote form).
 */
export default function useGoTo() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(
    (section, extra = {}) => {
      navigate("/", {
        replace: pathname === "/",
        state: { scrollTo: section, ...extra, at: Date.now() },
      });
    },
    [navigate, pathname]
  );
}
