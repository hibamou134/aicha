import React from 'react';
import { motion } from 'motion/react';
import { Crown, ArrowRight } from 'lucide-react';
import { HERO_ASSETS, BUSINESS_INFO } from '../data/cateringData';

export const LuxuryStatement: React.FC = () => {
  const bookingWhatsappUrl = `https://wa.me/${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Bonjour Aicha Délices, je souhaite demander un rendez-vous et réserver la date de mon événement à Lyon.'
  )}`;

  return (
    <section className="relative w-full min-h-[85vh] sm:min-h-screen flex items-center justify-center overflow-hidden bg-[#071511]">
      {/* Background Image with slow continuous zoom & parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.15 }}
          whileInView={{ scale: 1.05 }}
          transition={{ duration: 3, ease: 'easeOut' }}
          className="w-full h-full"
        >
          <img
            src={HERO_ASSETS.weddingImage}
            alt="Scénographie et art de la table de luxe à Lyon par Aicha Délices"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </div>

      {/* Dark Emerald & Vignette Gradient Overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#071511]/95 via-[#071511]/75 to-[#071511]/95" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#071511] via-transparent to-[#071511]" />

      {/* Ambient Gold Halo in Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/15 rounded-full blur-[140px] pointer-events-none z-10" />

      {/* Centered Campaign Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center py-20">
        
        {/* Crown Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-12 h-12 rounded-full bg-[#0E2E24] border border-[#C5A059]/50 flex items-center justify-center text-[#C5A059] mb-8 shadow-2xl"
        >
          <Crown className="w-6 h-6" />
        </motion.div>

        {/* Small Label */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.35em] text-[#C5A059] font-medium block mb-4"
        >
          AICHA DÉLICES • MAISON LYONNAISE
        </motion.span>

        {/* Main Large Typography */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#FDFBF7] font-light leading-[1.05] tracking-tight uppercase"
        >
          VOTRE ÉVÉNEMENT <br />
          <span className="italic font-normal text-[#C5A059] lowercase font-serif-luxury">
            mérite l’exception.
          </span>
        </motion.h2>

        {/* Expanding Gold Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="w-32 sm:w-48 h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent my-8"
        />

        {/* Supporting Line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-sm sm:text-base md:text-lg text-[#E6DCce] max-w-xl font-light leading-relaxed mb-10"
        >
          Nous façonnons des réceptions inoubliables où chaque saveur et chaque détail sublime l'instant présent.
        </motion.p>

        {/* CTA Button linking directly to WhatsApp */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <a
            id="statement-booking-btn"
            href={bookingWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-9 py-4 rounded-full text-xs font-semibold uppercase tracking-widest text-[#071612] bg-gradient-to-r from-[#C5A059] via-[#E5CA85] to-[#C5A059] hover:brightness-110 shadow-2xl shadow-[#C5A059]/30 transition-all hover:scale-105"
          >
            <span>Réserver votre date d'événement</span>
            <ArrowRight className="w-4 h-4 text-[#071612]" />
          </a>
        </motion.div>

      </div>
    </section>
  );
};
