import Hero from "../components/sections/Hero.jsx";
import Features from "../components/sections/Features.jsx";
import Collection from "../components/sections/Collection.jsx";
import Spotlight from "../components/sections/Spotlight.jsx";
import Range from "../components/sections/Range.jsx";
import HowItWorks from "../components/sections/HowItWorks.jsx";
import Newsletter from "../components/sections/Newsletter.jsx";

// Section order on the home page — reorder or remove lines to change the page.
export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Collection />
      <Spotlight />
      <Range />
      <HowItWorks />
      <Newsletter />
    </>
  );
}
