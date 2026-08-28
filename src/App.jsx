import React from 'react';
import { useIntersectionObserver } from './utils/useIntersectionObserver';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import TrustSection from './components/TrustSection/TrustSection';
import Services from './components/Services/Services';
import ValueProposition from './components/ValueProposition/ValueProposition';
import About from './components/About/About';
import Process from './components/Process/Process';
import WhyLCG from './components/WhyLCG/WhyLCG';
import CTA from './components/CTA/CTA';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

function App() {
  useIntersectionObserver();

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <TrustSection />
        <Services />
        <ValueProposition />
        <About />
        <Process />
        <WhyLCG />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
