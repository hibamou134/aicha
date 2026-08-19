import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cateringData';

export const FloatingWhatsApp: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [tooltipDismissed, setTooltipDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 250);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2"
        >
          {/* Subtle Floating Tooltip Badge */}
          {!tooltipDismissed && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative hidden sm:flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-[#071612]/95 border border-[#C5A059]/40 shadow-xl backdrop-blur-md text-xs text-[#FDFBF7]"
            >
              <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
              <span>Disponible sur WhatsApp • <strong>{BUSINESS_INFO.phoneDisplay}</strong></span>
              <button
                onClick={() => setTooltipDismissed(true)}
                className="text-white/50 hover:text-white ml-1"
                aria-label="Fermer"
              >
                <X className="w-3 h-3" />
              </button>
            </motion.div>
          )}

          {/* Main Floating Button */}
          <a
            id="floating-whatsapp-btn"
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 p-3.5 sm:px-5 sm:py-3.5 rounded-full bg-gradient-to-r from-[#128C7E] to-[#25D366] text-white font-semibold text-xs sm:text-sm shadow-2xl shadow-[#25D366]/30 hover:shadow-[#25D366]/50 transition-all duration-300 transform hover:scale-105"
            aria-label="Contacter Aicha Délices sur WhatsApp"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span className="hidden sm:inline font-medium tracking-wide">
              WhatsApp — {BUSINESS_INFO.phoneDisplay}
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
