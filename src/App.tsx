import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { About } from './components/About';
import { ChildCare } from './components/ChildCare';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorks } from './components/HowItWorks';
import { Reviews } from './components/Reviews';
import { Gallery } from './components/Gallery';
import { FAQ } from './components/FAQ';
import { Location } from './components/Location';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';
import { FloatingActions } from './components/FloatingActions';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="font-inter">
      <Header onBookAppointment={openModal} />
      <main>
        <Hero onBookAppointment={openModal} />
        <TrustStrip />
        <About />
        <ChildCare onBookAppointment={openModal} />
        <Services onBookAppointment={openModal} />
        <WhyChooseUs />
        <HowItWorks />
        <Reviews />
        <Gallery />
        <FAQ />
        <Location />
        <FinalCTA onBookAppointment={openModal} />
      </main>
      <Footer />
      <FloatingActions onBookAppointment={openModal} />
      <AppointmentModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
