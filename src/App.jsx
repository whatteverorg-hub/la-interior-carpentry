import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Intro from "./components/Intro";
import Portfolio from "./components/Portfolio";
import Expertise from "./components/Expertise";
import Craft from "./components/Craft";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { ScrollProgress, WaFab } from "./components/Extras";

export default function App() {
  return (
    <div className="bg-forest font-sans text-ivory antialiased">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Intro />
        <Portfolio />
        <Expertise />
        <Craft />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WaFab />
    </div>
  );
}
