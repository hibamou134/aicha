import React from 'react';
import { motion } from 'motion/react';
import { Crown, UtensilsCrossed, Award, ArrowRight } from 'lucide-react';
import { HERO_ASSETS, BUSINESS_INFO } from '../data/cateringData';

export const BrandIntro: React.FC = () => {
  const availabilityWhatsappUrl = `https://wa.me/${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Bonjour Aicha Délices, je souhaite consulter vos disponibilités pour mon événement à Lyon.'
  )}`;

  return (
    <section id="intro" className="relative w-full py-24 sm:py-32 bg-[#0A1D17] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -right-40 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#164033]/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6 sm:space-y-8"
          >
            {/* Editorial Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#C5A059]" />
              <span className="text-xs uppercase tracking-[0.3em] text-[#C5A059] font-medium">
                MAISON AICHA DÉLICES • LYON
              </span>
            </div>

            {/* Main Title */}
            <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-5xl text-[#FDFBF7] leading-[1.15] font-light">
              DES SAVEURS QUI <br />
              <span className="italic text-[#C5A059] font-normal">RACONTENT UNE HISTOIRE</span>
            </h2>

            {/* Highlighted Quote / Supporting Paragraph */}
            <p className="text-base sm:text-lg text-[#E6DCce] font-light leading-relaxed">
              De la cuisine orientale aux inspirations occidentales, <strong className="text-white font-medium">Aicha Délices</strong> imagine des prestations pensées pour créer une expérience aussi belle à regarder que délicieuse à déguster.
            </p>

            <p className="text-sm sm:text-base text-[#8A9E8F] leading-relaxed">
              Chaque événement à Lyon et en région Auvergne-Rhône-Alpes est orchestré comme une œuvre unique. Nous sélectionnons méticuleusement les épices les plus rares et les produits les plus nobles afin d'éveiller les sens de vos convives.
            </p>

            {/* Editorial Feature Badges */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#071612]/60 border border-[#C5A059]/20 backdrop-blur-sm">
                <Crown className="w-5 h-5 text-[#C5A059] mb-2" />
                <h3 className="text-sm font-serif-luxury font-bold text-[#FDFBF7]">Haute Gastronomie</h3>
                <p className="text-xs text-[#8A9E8F] mt-1">Recettes raffinées & dressages contemporains</p>
              </div>

              <div className="p-4 rounded-xl bg-[#071612]/60 border border-[#C5A059]/20 backdrop-blur-sm">
                <UtensilsCrossed className="w-5 h-5 text-[#C5A059] mb-2" />
                <h3 className="text-sm font-serif-luxury font-bold text-[#FDFBF7]">Sur-Mesure Total</h3>
                <p className="text-xs text-[#8A9E8F] mt-1">Menus personnalisés à vos envies</p>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-2">
              <a
                id="intro-dispo-btn"
                href={availabilityWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#071612] bg-[#C5A059] hover:bg-[#D8B46E] shadow-lg shadow-[#C5A059]/20 transition-all hover:scale-[1.02]"
              >
                <span>Consulter nos disponibilités à Lyon</span>
                <ArrowRight className="w-4 h-4 text-[#071612]" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editorial Overlapping Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Primary Main Image Frame */}
            <div className="relative rounded-2xl overflow-hidden border border-[#C5A059]/30 shadow-2xl shadow-black/60 group">
              <img
                src={HERO_ASSETS.pastillaImage}
                alt="Pastilla d'exception et art culinaire Aicha Délices Lyon"
                referrerPolicy="no-referrer"
                className="w-full h-[420px] sm:h-[500px] object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071511]/90 via-transparent to-black/20" />

              {/* In-image caption */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#071612]/80 backdrop-blur-md border border-[#C5A059]/30">
                <span className="text-[10px] tracking-widest text-[#C5A059] uppercase block font-semibold">
                  Spécialité Signature
                </span>
                <p className="font-serif-luxury text-lg text-white font-medium">
                  Pastilla Royale aux Amandes & Safran de Taliouine
                </p>
              </div>
            </div>

            {/* Overlapping Floating Secondary Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 p-4 sm:p-5 rounded-2xl bg-[#0E2E24]/95 border border-[#C5A059] shadow-2xl backdrop-blur-md max-w-[200px] hidden sm:block animate-float"
            >
              <Award className="w-6 h-6 text-[#C5A059] mb-1.5" />
              <div className="font-serif-luxury text-xl font-bold text-white leading-tight">
                Excellence & Passion
              </div>
              <div className="text-[10px] text-[#8A9E8F] mt-1">
                Traiteur d'événements à Lyon
              </div>
            </motion.div>

            {/* Decorative Gold Corner Borders */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-[#C5A059]/40 rounded-br-2xl pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
