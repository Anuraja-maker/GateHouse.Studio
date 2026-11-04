import Button from "../../components/common/Button.jsx";
import { LogoMark } from "../../components/common/Logo.jsx";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center">
      <LogoMark size={72} />
      <p className="mt-8 font-mono text-xs uppercase tracking-[0.3em]">Error CDIV · 404</p>
      <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">This gate leads nowhere.</h1>
      <p className="mt-4 text-lg">The page you're looking for doesn't exist or has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button variant="solid" to="/">Back to home</Button>
        <Button variant="outline" to="/work">See the work</Button>
      </div>
    </section>
  );
}
