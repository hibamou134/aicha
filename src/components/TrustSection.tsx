import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, HeartHandshake, Award, Clock } from 'lucide-react';

export const TrustSection: React.FC = () => {
  return (
    <section className="relative w-full py-24 sm:py-32 bg-[#091D17] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#071612] border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold tracking-[0.25em] uppercase mb-6"
        >
          <Award className="w-3.5 h-3.5" />
          Engagement & Rigueur
        </motion.div>

        {/* Central Trust Statement */}
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#FDFBF7] font-light leading-snug italic max-w-4xl mx-auto"
        >
          « Chaque réception est pensée avec la même exigence : faire de votre événement un moment inoubliable. »
        </motion.blockquote>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-24 h-[1.5px] bg-[#C5A059] mx-auto my-8"
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#C5A059] font-medium"
        >
          MAISON AICHA DÉLICES • LYON & RÉGION
        </motion.p>

        {/* 3 Trust Pillar Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-left">
          <div className="p-6 rounded-2xl bg-[#071612]/70 border border-[#C5A059]/20 backdrop-blur-sm">
            <ShieldCheck className="w-6 h-6 text-[#C5A059] mb-3" />
            <h4 className="font-serif-luxury text-lg text-white font-semibold mb-1">Qualité & Traçabilité</h4>
            <p className="text-xs text-[#8A9E8F] leading-relaxed">
              Sélection rigoureuse des viandes certifiées halal et ingrédients de première fraîcheur.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#071612]/70 border border-[#C5A059]/20 backdrop-blur-sm">
            <Clock className="w-6 h-6 text-[#C5A059] mb-3" />
            <h4 className="font-serif-luxury text-lg text-white font-semibold mb-1">Ponctualité & Rigueur</h4>
            <p className="text-xs text-[#8A9E8F] leading-relaxed">
              Coordination logistique millimétrée pour un service fluide et sans interruption le Jour J.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#071612]/70 border border-[#C5A059]/20 backdrop-blur-sm">
            <HeartHandshake className="w-6 h-6 text-[#C5A059] mb-3" />
            <h4 className="font-serif-luxury text-lg text-white font-semibold mb-1">Écoute & Disponibilité</h4>
            <p className="text-xs text-[#8A9E8F] leading-relaxed">
              Un interlocuteur dédié pour adapter chaque menu à vos goûts et à votre budget.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
