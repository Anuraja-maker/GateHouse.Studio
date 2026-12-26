import useGoTo from "../../hooks/useGoTo.js";

/** Link to a section of the Home page (e.g. "services"). Works from any page. */
export default function SectionLink({ section, extra, onNavigate, className = "", children, ...rest }) {
  const goTo = useGoTo();
  return (
    <a
      href={`/#${section}`}
      className={className}
      {...rest}
      onClick={(e) => {
        e.preventDefault();
        onNavigate?.();
        goTo(section, extra);
      }}
    >
      {children}
    </a>
  );
}
