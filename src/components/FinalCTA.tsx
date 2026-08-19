import React from 'react';
import { motion } from 'motion/react';
import { Phone, ArrowRight, MapPin, Instagram } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cateringData';

export const FinalCTA: React.FC = () => {
  const whatsappAppointmentUrl = `https://wa.me/${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Bonjour Aicha Délices, je souhaite demander un rendez-vous pour mon événement à Lyon.'
  )}`;

  return (
    <section id="contact" className="relative w-full py-28 sm:py-36 bg-[#071612] overflow-hidden">
      {/* Background radial dramatic emerald glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[500px] bg-[#0E2E24] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-80 h-80 bg-[#C5A059]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main CTA Card with Luxury Border */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl p-8 sm:p-14 md:p-16 bg-gradient-to-b from-[#0A221A] to-[#061410] border border-[#C5A059]/40 shadow-2xl text-center overflow-hidden"
        >
          {/* Subtle Corner Accents */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#C5A059]/50 rounded-tl-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#C5A059]/50 rounded-br-3xl pointer-events-none" />

          {/* Small Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#071612] border border-[#C5A059]/30 text-[#C5A059] text-xs font-semibold tracking-[0.25em] uppercase mb-6">
            Votre Projet Traiteur à Lyon
          </div>

          {/* Large Headline */}
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#FDFBF7] font-light leading-tight tracking-tight uppercase max-w-3xl mx-auto">
            PRÊT À IMAGINER VOTRE <br />
            <span className="italic font-normal text-[#C5A059]">PROCHAIN ÉVÉNEMENT ?</span>
          </h2>

          {/* Supporting Text */}
          <p className="mt-6 text-base sm:text-lg text-[#E6DCce] max-w-2xl mx-auto font-light leading-relaxed">
            Parlons de votre réception et construisons ensemble une expérience culinaire à votre image.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              id="final-cta-rendezvous-btn"
              href={whatsappAppointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-[#071612] bg-gradient-to-r from-[#C5A059] via-[#E5CA85] to-[#C5A059] hover:brightness-110 shadow-xl shadow-[#C5A059]/25 transition-all hover:scale-105"
            >
              <span>DEMANDER UN RENDEZ-VOUS</span>
              <ArrowRight className="w-4 h-4 text-[#071612]" />
            </a>

            <a
              id="final-cta-whatsapp-btn"
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#FDFBF7] bg-[#071612] border border-[#C5A059]/40 hover:border-[#C5A059] hover:bg-[#071612]/80 transition-all hover:scale-105"
            >
              <span>CONTACTER SUR WHATSAPP</span>
              <ArrowRight className="w-4 h-4 text-[#C5A059]" />
            </a>
          </div>

          {/* Quick Contact Bar */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-[#8A9E8F]">
            <a
              href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-2 hover:text-[#C5A059] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{BUSINESS_INFO.location}</span>
            </div>

            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#C5A059] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>{BUSINESS_INFO.instagram}</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
