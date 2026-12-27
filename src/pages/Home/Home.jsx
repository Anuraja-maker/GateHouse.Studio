import Hero from "../../components/sections/Hero.jsx";
import BrandEcosystem from "../../components/sections/BrandEcosystem.jsx";
import Services from "../../components/sections/Services.jsx";
import SelectedWork from "../../components/sections/SelectedWork.jsx";
import Process from "../../components/sections/Process.jsx";
import Founder from "../../components/sections/Founder.jsx";
import Talks from "../../components/sections/Talks.jsx";
import Faq from "../../components/sections/Faq.jsx";
import Contact from "../../components/sections/Contact.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandEcosystem />
      <Process />
      <SelectedWork />
      <Services />
      <Founder />
      <Talks />
      <Faq />
      <Contact />
    </>
  );
}
