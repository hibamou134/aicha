import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Instagram, Crown, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cateringData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const whatsappAppointmentUrl = `https://wa.me/${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Bonjour Aicha Délices, je souhaite demander un rendez-vous pour mon événement à Lyon.'
  )}`;

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Accueil', href: '#hero' },
    { label: 'À propos', href: '#intro' },
    { label: 'Prestations', href: '#events' },
    { label: 'Savoir-faire', href: '#oriental-occidental' },
    { label: 'Galerie', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Gold Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-50 bg-black/20 pointer-events-none">
        <motion.div
          className="h-full bg-gradient-to-r from-[#C5A059] via-[#E2C889] to-[#C5A059]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'py-3.5 bg-[#071612]/90 backdrop-blur-xl border-b border-[#C5A059]/25 shadow-2xl shadow-black/50'
            : 'py-6 bg-gradient-to-b from-black/85 via-black/35 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo with Gold Luxury Emblem */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className="group flex items-center gap-3 cursor-pointer focus:outline-none"
          >
            {/* Gold Luxury Emblem Icon */}
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-b from-[#18392F] to-[#071612] border-2 border-[#C5A059] flex items-center justify-center shadow-lg shadow-[#C5A059]/25 group-hover:scale-105 group-hover:border-[#E2C889] transition-all duration-300">
              <div className="absolute inset-[2px] rounded-full border border-[#C5A059]/40" />
              <Crown className="w-5 h-5 text-[#C5A059] group-hover:text-[#E2C889] transition-colors" />
            </div>

            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-2xl tracking-[0.18em] font-semibold text-[#FDFBF7] group-hover:text-[#C5A059] transition-colors duration-300">
                AICHA DÉLICES
              </span>
              <span className="text-[8.5px] sm:text-[10px] tracking-[0.32em] text-[#C5A059] uppercase font-light">
                Traiteur Événementiel • Lyon
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="relative text-[13px] tracking-widest uppercase text-[#FDFBF7]/85 hover:text-[#C5A059] transition-colors py-1 group font-medium"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C5A059] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Right Action Area */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              id="navbar-rendezvous-btn"
              href={whatsappAppointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#071612] bg-gradient-to-r from-[#C5A059] via-[#E2C889] to-[#C5A059] hover:brightness-110 shadow-lg shadow-[#C5A059]/25 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Demander un rendez-vous</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#071612] group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={whatsappAppointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden px-3.5 py-1.5 rounded-full bg-[#C5A059] text-[#071612] text-[10px] font-bold uppercase tracking-wider shadow-md shadow-[#C5A059]/20"
            >
              Rendez-vous
            </a>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/15 text-[#FDFBF7] hover:text-[#C5A059] focus:outline-none"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Animated Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-[#071612]/95 backdrop-blur-2xl flex flex-col justify-between p-6 pt-28 lg:hidden"
          >
            <div className="flex flex-col items-center justify-center space-y-6 my-auto">
              <span className="text-xs uppercase tracking-[0.3em] text-[#C5A059]">Menu de Navigation</span>
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="font-serif-luxury text-2xl tracking-wide text-[#FDFBF7] hover:text-[#C5A059] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="space-y-3 pt-6 border-t border-white/10">
              <a
                href={whatsappAppointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#C5A059] to-[#D8B46E] text-[#071612] font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#C5A059]/20"
              >
                <span>Demander un rendez-vous</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2 text-xs text-[#FDFBF7] hover:border-[#C5A059]/40"
                >
                  WhatsApp
                </a>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center gap-2 text-xs text-[#FDFBF7] hover:border-[#C5A059]/40"
                >
                  <Instagram className="w-4 h-4 text-[#C5A059]" />
                  Instagram
                </a>
              </div>

              <div className="text-center pt-2">
                <a
                  href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
                  className="text-xs text-[#8A9E8F] flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                  {BUSINESS_INFO.phoneDisplay} • Lyon
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
