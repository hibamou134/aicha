import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Eye, ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS, BUSINESS_INFO } from '../data/cateringData';

export const FoodGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'Toutes nos Créations' },
    { id: 'mariage', label: 'Mariages & Banquets' },
    { id: 'oriental', label: 'Gastronomie Orientale' },
    { id: 'occidental', label: 'Haute Cuisine Occidentale' },
    { id: 'patisseries', label: 'Pâtisseries Fines & Douceurs' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const menuWhatsappUrl = `https://wa.me/${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Bonjour Aicha Délices, je souhaite demander un rendez-vous pour composer le menu de mon événement à Lyon.'
  )}`;

  const getDishWhatsappUrl = (dishTitle: string) => {
    const text = `Bonjour Aicha Délices, je souhaite demander un rendez-vous et intégrer « ${dishTitle} » à mon menu événementiel.`;
    return `https://wa.me/${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeLightboxIndex === null) return;
      if (e.key === 'Escape') setActiveLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredItems.length : 0));
      }
      if (e.key === 'ArrowLeft') {
        setActiveLightboxIndex((prev) => (prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxIndex, filteredItems.length]);

  return (
    <section id="gallery" className="relative w-full py-28 sm:py-36 bg-[#071511] overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E2E24] border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-semibold tracking-[0.25em] uppercase mb-4"
          >
            Galerie Visuelle
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#FDFBF7] font-light leading-tight"
          >
            NOS <span className="italic font-normal text-[#C5A059]">CRÉATIONS</span>
          </motion.h2>

          <p className="mt-4 text-sm sm:text-base text-[#8A9E8F] max-w-xl mx-auto font-light">
            Une immersion dans l'univers d'Aicha Délices : banquets d'apparat, plats signatures et pâtisseries raffinées à Lyon.
          </p>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'bg-[#C5A059] text-[#071612] font-semibold shadow-lg shadow-[#C5A059]/20 scale-105'
                    : 'bg-[#0E2E24]/60 hover:bg-[#0E2E24] text-[#8A9E8F] hover:text-[#FDFBF7] border border-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setActiveLightboxIndex(index)}
                className="group relative h-80 sm:h-96 rounded-2xl overflow-hidden cursor-pointer bg-[#0A1D17] border border-[#C5A059]/20 hover:border-[#C5A059] shadow-xl transition-all duration-500"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071511]/95 via-[#071511]/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Top Corner Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#071511]/80 backdrop-blur-md border border-[#C5A059]/30 text-[10px] uppercase tracking-widest text-[#C5A059] font-medium">
                  {item.categoryLabel}
                </div>

                {/* Top Corner View Button */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#071511]/80 backdrop-blur-md border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-[#071511] transition-colors">
                  <Eye className="w-4 h-4" />
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-serif-luxury text-xl sm:text-2xl text-[#FDFBF7] font-semibold group-hover:text-[#C5A059] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#8A9E8F] mt-1.5 line-clamp-2 font-light">
                    {item.description}
                  </p>

                  {/* Tags */}
                  {item.tags && (
                    <div className="flex flex-wrap gap-1.5 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-[#C5A059]">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Gallery CTA - Routes to WhatsApp */}
        <div className="text-center mt-12">
          <a
            id="gallery-whatsapp-cta"
            href={menuWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#C5A059] to-[#D8B46E] text-[#071612] text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#C5A059]/20 hover:scale-105 transition-all"
          >
            <span>Demander un rendez-vous pour votre menu</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxIndex !== null && filteredItems[activeLightboxIndex] && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
            {/* Close Button */}
            <button
              onClick={() => setActiveLightboxIndex(null)}
              className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/10 text-white hover:text-[#C5A059] hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveLightboxIndex((activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length);
              }}
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 text-white hover:text-[#C5A059] hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveLightboxIndex((activeLightboxIndex + 1) % filteredItems.length);
              }}
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/10 text-white hover:text-[#C5A059] hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Lightbox Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-4xl w-full bg-[#0A1D17] border border-[#C5A059]/40 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="relative h-[55vh] sm:h-[65vh] bg-black">
                <img
                  src={filteredItems[activeLightboxIndex].image}
                  alt={filteredItems[activeLightboxIndex].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-center"
                />
              </div>

              <div className="p-6 sm:p-8 bg-[#071612] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#C5A059] font-bold block mb-1">
                    {filteredItems[activeLightboxIndex].categoryLabel}
                  </span>
                  <h3 className="font-serif-luxury text-2xl text-white font-semibold">
                    {filteredItems[activeLightboxIndex].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8A9E8F] mt-1 max-w-xl">
                    {filteredItems[activeLightboxIndex].description}
                  </p>
                </div>

                <a
                  href={getDishWhatsappUrl(filteredItems[activeLightboxIndex].title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C5A059] hover:bg-[#D8B46E] text-[#071612] text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
                >
                  <span>Demander ce plat</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
