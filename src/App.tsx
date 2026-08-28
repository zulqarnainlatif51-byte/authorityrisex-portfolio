import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStats } from './components/TrustStats';
import { Services } from './components/Services';
import { WhyChoose } from './components/WhyChoose';
import { Process } from './components/Process';
import { Portfolio } from './components/Portfolio';
import { About } from './components/About';
import { Markets } from './components/Markets';
import { Testimonials } from './components/Testimonials';
import { FinalCTA } from './components/FinalCTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedServiceForContact, setSelectedServiceForContact] = useState<string>('Guest Posting');

  const handleSelectServiceForContact = (serviceTitle: string) => {
    setSelectedServiceForContact(serviceTitle);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquireCaseStudy = (caseStudyTitle: string) => {
    setSelectedServiceForContact(`Case Study Inquiry: ${caseStudyTitle}`);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 flex flex-col selection:bg-cyan-400/20 selection:text-cyan-300">
      {/* Navigation */}
      <Navbar onOpenContact={() => {
        const contactSection = document.getElementById('contact');
        if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
      }} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero />
        <TrustStats />
        <Services onSelectServiceForContact={handleSelectServiceForContact} />
        <WhyChoose />
        <Process />
        <Portfolio onInquire={handleInquireCaseStudy} />
        <About />
        <Markets />
        <Testimonials />
        <FinalCTA />
        <Contact selectedServicePreload={selectedServiceForContact} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
