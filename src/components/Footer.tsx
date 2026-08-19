import React from 'react';
import { Instagram, MessageCircle, Phone, ArrowUp, MapPin, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cateringData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappAppointmentUrl = `https://wa.me/${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Bonjour Aicha Délices, je souhaite demander un rendez-vous pour mon événement à Lyon.'
  )}`;

  const navLinks = [
    { label: 'Accueil', href: '#hero' },
    { label: 'À propos', href: '#intro' },
    { label: 'Prestations', href: '#events' },
    { label: 'Savoir-faire', href: '#oriental-occidental' },
    { label: 'Galerie', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative w-full bg-[#050E0C] text-[#FDFBF7] border-t border-[#C5A059]/20 pt-16 pb-12 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#0E2E24]/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex flex-col">
              <span className="font-display text-2xl font-bold tracking-[0.18em] text-[#FDFBF7]">
                AICHA DÉLICES
              </span>
              <span className="text-[10px] tracking-[0.35em] text-[#C5A059] uppercase font-light">
                TRAITEUR ÉVÉNEMENTIEL — LYON
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#8A9E8F] max-w-sm leading-relaxed font-light">
              L'art de la haute gastronomie orientale et occidentale au service de vos mariages, anniversaires et réceptions d'exception à Lyon.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-[#C5A059] flex items-center justify-center text-[#C5A059] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-[#C5A059] flex items-center justify-center text-[#C5A059] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-[#C5A059] flex items-center justify-center text-[#C5A059] transition-colors"
                aria-label="Téléphone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-bold">
              Navigation
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-[#8A9E8F] hover:text-[#C5A059] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-bold">
              Contact Direct
            </h4>
            
            <div className="space-y-2.5 text-xs text-[#8A9E8F]">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <a
                  href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-[#C5A059]" />
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp direct ({BUSINESS_INFO.phoneDisplay})
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Instagram className="w-3.5 h-3.5 text-[#C5A059]" />
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.instagram}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Lyon, France</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={whatsappAppointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#0E2E24] hover:bg-[#C5A059] text-white hover:text-[#071612] border border-[#C5A059]/40 text-xs font-semibold uppercase tracking-wider transition-all text-center shadow-md"
              >
                <span>Demander un rendez-vous</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A9E8F]/70">
          <p>© 2026 Aicha Délices — Tous droits réservés.</p>
          
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-[#C5A059] hover:text-[#E5CA85] transition-colors"
          >
            <span>Haut de page</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
