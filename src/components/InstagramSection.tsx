import React from 'react';
import { motion } from 'motion/react';
import { Instagram, ArrowUpRight, Heart } from 'lucide-react';
import { INSTAGRAM_POSTS, BUSINESS_INFO } from '../data/cateringData';

export const InstagramSection: React.FC = () => {
  return (
    <section id="instagram" className="relative w-full py-24 sm:py-32 bg-[#061410] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E2E24] border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold tracking-[0.25em] uppercase mb-4"
          >
            <Instagram className="w-3.5 h-3.5" />
            Réseaux Sociaux
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#FDFBF7] font-light leading-tight"
          >
            DÉCOUVREZ <span className="italic font-normal text-[#C5A059]">NOTRE UNIVERS</span>
          </motion.h2>

          <motion.a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 mt-3 text-sm sm:text-base font-semibold text-[#C5A059] hover:text-[#E5CA85] transition-colors"
          >
            <span>{BUSINESS_INFO.instagram}</span>
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
        </div>

        {/* 4-Item Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTAGRAM_POSTS.map((post, index) => (
            <motion.a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-[#0A1D17] border border-[#C5A059]/20 hover:border-[#C5A059] shadow-xl block h-80"
            >
              {/* Image */}
              <img
                src={post.image}
                alt={post.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071511]/95 via-[#071511]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5" />

              {/* Top Right Icon on Hover */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#071511]/80 backdrop-blur-md border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Instagram className="w-4 h-4" />
              </div>

              {/* Bottom Caption on Hover */}
              <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-xs text-[#FDFBF7] line-clamp-3 leading-relaxed font-light">
                  {post.caption}
                </p>
                <div className="flex items-center gap-1.5 text-[11px] text-[#C5A059] mt-3 font-semibold">
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>{post.likes} mentions j'aime</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Action Button */}
        <div className="text-center mt-12">
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#0E2E24] hover:bg-[#C5A059] border border-[#C5A059]/40 text-[#FDFBF7] hover:text-[#071612] text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-lg"
          >
            <Instagram className="w-4 h-4" />
            <span>Suivre @traiteur_marocain_lyon</span>
          </a>
        </div>

      </div>
    </section>
  );
};
