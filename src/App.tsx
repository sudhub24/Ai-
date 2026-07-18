import { Contact } from "./components/Contact";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Manifesto } from "./components/Manifesto";
import { Marquee } from "./components/Marquee";
import { Nav } from "./components/Nav";
import { Newsletter } from "./components/Newsletter";
import { Pricing } from "./components/Pricing";
import { Testimonials } from "./components/Testimonials";
import { useLenis } from "./hooks/useLenis";
import "./App.css";

function App() {
  useLenis();

  return (
    <div className="app">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Features />
        <Pricing />
        <Testimonials />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
