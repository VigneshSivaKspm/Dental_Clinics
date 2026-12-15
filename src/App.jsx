import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import TopBar from './components/TopBar';
import Header from './components/Header';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

import Hero from './sections/Hero';
import TrustHighlights from './sections/TrustHighlights';
import About from './sections/About';
import Treatments from './sections/Treatments';
import WhyChooseUs from './sections/WhyChooseUs';
import DentalTeam from './sections/DentalTeam';
import PatientJourney from './sections/PatientJourney';
import Technology from './sections/Technology';
import SmileAesthetics from './sections/SmileAesthetics';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Contact from './sections/Contact';

export default function App() {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 70,
      delay: 0,
      disable: prefersReducedMotion,
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#29332F]">
      <TopBar />
      <Header />
      <main id="main-content">
        <Hero />
        <TrustHighlights />
        <About />
        <Treatments />
        <WhyChooseUs />
        <DentalTeam />
        <PatientJourney />
        <Technology />
        <SmileAesthetics />
        <Gallery />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
