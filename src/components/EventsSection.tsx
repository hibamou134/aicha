import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { EVENTS_DATA, BUSINESS_INFO } from '../data/cateringData';

export const EventsSection: React.FC = () => {
  const [, setHoveredCard] = useState<string | null>(null);

  const getEventWhatsappUrl = (title: string) => {
    const text = `Bonjour Aicha Délices, je souhaite demander un rendez-vous pour l'organisation d'un ${title.toLowerCase()} à Lyon.`;
    return `https://wa.me/${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="events" className="relative w-full py-28 sm:py-36 bg-[#071511] overflow-hidden">
      {/* Background ambient gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#0E2E24]/60 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E2E24] border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold tracking-[0.25em] uppercase mb-4"
          >
            Prestations Événementielles • Lyon
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#FDFBF7] font-light leading-tight tracking-tight"
          >
            VOS MOMENTS, <span className="italic font-normal text-[#C5A059]">NOTRE SAVOIR-FAIRE</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-4 text-sm sm:text-base text-[#8A9E8F] max-w-xl mx-auto font-light"
          >
            Des scénographies culinaires exclusives créées sur-mesure pour magnifier vos plus belles célébrations à Lyon et sa région.
          </motion.p>
        </div>

        {/* 3 Large Editorial Luxury Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">
          {EVENTS_DATA.map((card, index) => {
            const whatsappUrl = getEventWhatsappUrl(card.title);

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative rounded-2xl overflow-hidden bg-[#0A1D17] border border-[#C5A059]/20 hover:border-[#C5A059]/70 shadow-2xl transition-all duration-500 flex flex-col justify-between"
              >
                {/* Image Container with Luxury Zoom Effect */}
                <div className="relative h-72 sm:h-80 overflow-hidden">
                  <img
                    src={card.image}
                    alt={`${card.title} - Aicha Délices Traiteur Lyon`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D17] via-[#0A1D17]/40 to-transparent" />

                  {/* Corner Category Tag */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#071511]/80 backdrop-blur-md border border-[#C5A059]/40 text-[10px] uppercase tracking-widest text-[#C5A059] font-bold">
                    Événement 0{index + 1}
                  </div>

                  {/* Floating Action Arrow linking to WhatsApp */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#071511]/80 backdrop-blur-md border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-[#071511] group-hover:rotate-45 transition-all duration-300"
                    title={`Organiser un ${card.title.toLowerCase()} sur WhatsApp`}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                </div>

                {/* Card Editorial Body Content */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between relative -mt-6">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-wider text-[#FDFBF7] group-hover:text-[#C5A059] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#C5A059] font-medium tracking-wider uppercase mt-1 mb-3">
                      {card.subtitle}
                    </p>
                    <p className="text-sm text-[#E6DCce] leading-relaxed mb-6 font-light">
                      {card.description}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2.5 pt-2 border-t border-white/10 mb-6">
                      {card.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5 text-xs text-[#8A9E8F]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-1.5 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Button - Directly routes to WhatsApp */}
                  <div className="pt-4">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-4 rounded-xl bg-[#0E2E24] group-hover:bg-[#C5A059] border border-[#C5A059]/30 text-xs uppercase tracking-widest font-semibold text-[#FDFBF7] group-hover:text-[#071612] flex items-center justify-center gap-2 transition-all duration-300 shadow-md"
                    >
                      <span>Organiser un {card.title.toLowerCase()}</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                    <p className="text-[10px] text-center text-[#8A9E8F]/60 mt-2">
                      {card.recommendedFor}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
