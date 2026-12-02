import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureCards from "./components/FeatureCards";
import AllInOne from "./components/AllInOne";
import StepsSection from "./components/StepsSection";
import SmarterTools from "./components/SmarterTools";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#FCFBF9]">
      <header className="relative w-full overflow-hidden bg-[#2045E8]">
        <Navbar />
        <Hero />
      </header>

      <FeatureCards />
      <AllInOne />
      <StepsSection />
      <SmarterTools />
      <Testimonials />
      <FAQ />
      <CTASection />
      <Footer />
    </main>
  );
}

export default App;