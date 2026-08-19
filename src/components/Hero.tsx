import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, HERO_ASSETS } from '../data/cateringData';

export const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappAppointmentUrl = `https://wa.me/${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Bonjour Aicha Délices, je souhaite demander un rendez-vous pour mon événement à Lyon.'
  )}`;

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#071511]"
    >
      {/* Background Cinematic Image with slow continuous zoom & reveal */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        <img
          src={HERO_ASSETS.heroImage}
          alt="Banquet d'exception et art de la table par Aicha Délices à Lyon"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transform scale-105 animate-[floatSlow_14s_ease-in-out_infinite_alternate]"
        />
      </motion.div>

      {/* Layered Luxury Gradient Overlays for Deep Emerald Aesthetic & High-Contrast Readability */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#071511]/95 via-[#071511]/75 to-[#071511]/90"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#071511] via-transparent to-[#071511]/70" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#071511]/45 to-[#071511]" />

      {/* Subtle gold ambient lighting glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#C5A059]/12 rounded-full blur-[140px] pointer-events-none z-10" />

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-32 sm:py-40 text-center flex flex-col items-center">
        
        {/* Small Label */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0E2E24]/90 border border-[#C5A059]/50 backdrop-blur-md mb-6 shadow-2xl"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] text-[#E5CA85] uppercase">
            TRAITEUR ÉVÉNEMENTIEL • LYON
          </span>
        </motion.div>

        {/* Main Headline with High-Contrast Visual Elegance */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mb-6 space-y-2 sm:space-y-3"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#FDFBF7] uppercase leading-[1.08] drop-shadow-md"
          >
            L’ART DE RECEVOIR,
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif-luxury italic text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#E2C889] font-normal leading-[1.1] drop-shadow-lg"
          >
            Le Goût de l’Exception
          </motion.h2>
        </motion.div>

        {/* Self-drawing Decorative Gold Divider Line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-32 sm:w-44 h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent my-6"
        />

        {/* Supporting Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg md:text-xl text-[#E6DCce] max-w-2xl font-light leading-relaxed mb-10"
        >
          Aicha Délices imagine des expériences culinaires raffinées pour vos mariages, anniversaires et réceptions d'exception.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            id="hero-rendezvous-cta"
            href={whatsappAppointmentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#071612] bg-gradient-to-r from-[#C5A059] via-[#E5CA85] to-[#C5A059] hover:brightness-110 shadow-2xl shadow-[#C5A059]/30 transition-all duration-300 transform hover:-translate-y-1"
          >
            <span>DEMANDER UN RENDEZ-VOUS</span>
            <ArrowRight className="w-4 h-4 text-[#071612] group-hover:translate-x-1 transition-transform" />
          </a>

          <button
            id="hero-creations-cta"
            onClick={() => scrollToSection('#gallery')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-xs sm:text-sm font-medium uppercase tracking-wider text-[#FDFBF7] bg-[#0E2E24]/70 border border-[#C5A059]/40 hover:border-[#C5A059] hover:bg-[#0E2E24] backdrop-blur-md transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <span>DÉCOUVRIR NOS CRÉATIONS</span>
          </button>
        </motion.div>

        {/* Direct WhatsApp Callout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="mt-8"
        >
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#C5A059] hover:text-[#E5CA85] transition-colors"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>WhatsApp direct — <strong className="font-semibold">{BUSINESS_INFO.phoneDisplay}</strong></span>
          </a>
        </motion.div>
      </div>

      {/* Bottom Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        onClick={() => scrollToSection('#intro')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer group"
      >
        <span className="text-[10px] tracking-[0.25em] text-[#8A9E8F] uppercase font-medium group-hover:text-[#C5A059] transition-colors">
          Découvrir
        </span>
        <div className="w-5 h-8 rounded-full border border-[#C5A059]/40 flex justify-center pt-1 group-hover:border-[#C5A059] transition-colors">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 rounded-full bg-[#C5A059]"
          />
        </div>
      </motion.div>
    </section>
  );
};
