import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandIntro } from './components/BrandIntro';
import { EventsSection } from './components/EventsSection';
import { OrientalOccidental } from './components/OrientalOccidental';
import { FoodGallery } from './components/FoodGallery';
import { LuxuryStatement } from './components/LuxuryStatement';
import { InstagramSection } from './components/InstagramSection';
import { TrustSection } from './components/TrustSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#071511] text-[#FDFBF7] font-sans antialiased selection:bg-[#C5A059]/30 selection:text-white">
      {/* Dynamic Navigation with Luxury Gold Emblem */}
      <Navbar />

      {/* Main Sections Hierarchy */}
      <main>
        {/* Fullscreen Cinematic Hero */}
        <Hero />

        {/* Section 01: Brand Introduction */}
        <BrandIntro />

        {/* Section 02: Events (Mariages, Anniversaires, Réceptions) */}
        <EventsSection />

        {/* Section 03: Oriental × Occidental */}
        <OrientalOccidental />

        {/* Section 04: Visual Food Gallery */}
        <FoodGallery />

        {/* Section 05: Luxury Statement */}
        <LuxuryStatement />

        {/* Section 06: Instagram Grid (@traiteur_marocain_lyon) */}
        <InstagramSection />

        {/* Section 07: Authentic Neutral Trust Statement */}
        <TrustSection />

        {/* Section 08: Final CTA with Direct WhatsApp Appointment */}
        <FinalCTA />
      </main>

      {/* Luxury Footer */}
      <Footer />

      {/* Sticky Floating WhatsApp Contact Badge */}
      <FloatingWhatsApp />
    </div>
  );
}
