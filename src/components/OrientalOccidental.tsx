import React from 'react';
import { motion } from 'motion/react';
import { Flame, Wine, Compass } from 'lucide-react';
import { HERO_ASSETS } from '../data/cateringData';

export const OrientalOccidental: React.FC = () => {
  return (
    <section id="oriental-occidental" className="relative w-full py-28 sm:py-36 bg-[#081813] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#164033]/50 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E2E24] border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold tracking-[0.25em] uppercase mb-4"
          >
            <Compass className="w-3 h-3" />
            L'Alliance des Deux Rives
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#FDFBF7] font-light leading-tight"
          >
            ENTRE TRADITION ET <span className="italic font-normal text-[#C5A059]">CRÉATIVITÉ</span>
          </motion.h2>

          {/* Big Visual Graphic */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 mt-6">
            <span className="font-display text-lg sm:text-2xl font-bold tracking-[0.2em] text-[#FDFBF7]">
              ORIENTAL
            </span>
            <span className="text-2xl sm:text-3xl text-[#C5A059] font-serif-luxury italic font-bold">
              ×
            </span>
            <span className="font-display text-lg sm:text-2xl font-bold tracking-[0.2em] text-[#FDFBF7]">
              OCCIDENTAL
            </span>
          </div>

          <p className="mt-4 text-sm sm:text-base text-[#8A9E8F] max-w-2xl mx-auto font-light leading-relaxed">
            Une signature culinaire audacieuse où la richesse des épices et traditions d'Orient rencontre la délicatesse et le raffinement de la gastronomie française.
          </p>
        </div>

        {/* Split Visual Concept Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 relative items-stretch">
          
          {/* Left Wing: Oriental Gastronomy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="group relative rounded-3xl overflow-hidden bg-[#0A1F18] border border-[#C5A059]/30 p-8 sm:p-10 flex flex-col justify-between shadow-2xl"
          >
            {/* Top Badge */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/50 flex items-center justify-center text-[#C5A059]">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] tracking-[0.2em] text-[#C5A059] uppercase font-bold block">
                    Héritage Millénaire
                  </span>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#FDFBF7] font-semibold">
                    Gastronomie Orientale
                  </h3>
                </div>
              </div>
            </div>

            {/* Visual Image */}
            <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden mb-6 border border-[#C5A059]/20">
              <img
                src={HERO_ASSETS.pastillaImage}
                alt="Gastronomie marocaine et orientale Aicha Délices"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F18] via-transparent to-transparent" />
            </div>

            {/* Description & Specialties */}
            <div className="space-y-4">
              <p className="text-sm text-[#E6DCce] font-light leading-relaxed">
                Les grands classiques de la cuisine marocaine sublimés : Pastilla royale feuilletée, tajines parfumés au safran pur, méchouis fondants, briouates croustillantes et couscous d'apparat aux légumes de saison.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {['Pastilla Royale', 'Tajines d\'Exception', 'Épices de Fès', 'Pâtisseries & Miel', 'Thé Cérémonial'].map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 rounded-full bg-[#071612] border border-[#C5A059]/30 text-[11px] text-[#C5A059] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Central Decorative Emblem (Desktop) */}
          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full bg-[#071511] border-2 border-[#C5A059] shadow-2xl items-center justify-center text-[#C5A059] font-serif-luxury text-xl font-bold">
            ×
          </div>

          {/* Right Wing: Western & Fusion Catering */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="group relative rounded-3xl overflow-hidden bg-[#0A1F18] border border-[#C5A059]/30 p-8 sm:p-10 flex flex-col justify-between shadow-2xl"
          >
            {/* Top Badge */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/50 flex items-center justify-center text-[#C5A059]">
                  <Wine className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] tracking-[0.2em] text-[#C5A059] uppercase font-bold block">
                    Haute École Française
                  </span>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#FDFBF7] font-semibold">
                    Inspiration Occidentale
                  </h3>
                </div>
              </div>
            </div>

            {/* Visual Image */}
            <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden mb-6 border border-[#C5A059]/20">
              <img
                src={HERO_ASSETS.fusionImage}
                alt="Haute cuisine occidentale et plats de réception Aicha Délices"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F18] via-transparent to-transparent" />
            </div>

            {/* Description & Specialties */}
            <div className="space-y-4">
              <p className="text-sm text-[#E6DCce] font-light leading-relaxed">
                Une cuisine occidentale élégante et contemporaine : pièces de boucherie nobles, poissons fins snackés, verrines de cocktails architecturées, émulsions légères et desserts à l'assiette haut de gamme.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {['Cocktails Dînatoires', 'Bouchées Gastronomiques', 'Dressages Contemporains', 'Produits de Terroir', 'Créations Sucrées'].map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 rounded-full bg-[#071612] border border-[#C5A059]/30 text-[11px] text-[#C5A059] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
