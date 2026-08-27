import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Phone, MessageSquare } from 'lucide-react';
import { STUDIO_PHONE, STUDIO_WHATSAPP_URL } from '../data/studioData';

interface NavbarProps {
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Studio', href: '#studio' },
    { label: 'Projects', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#fdfbf7]/95 backdrop-blur-md border-b border-[#1a1a1a1a] text-[#1a1a1a] py-5'
            : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent text-white py-7'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex flex-col focus:outline-none"
            id="brand-logo-link"
          >
            <span
              className={`text-xl sm:text-2xl font-light tracking-[0.2em] uppercase transition-colors duration-300 ${
                isScrolled ? 'text-[#1a1a1a]' : 'text-white'
              }`}
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Leaves
            </span>
            <span
              className={`text-[9px] sm:text-[10px] uppercase tracking-[0.4em] transition-colors duration-300 font-medium ${
                isScrolled ? 'text-[#1a1a1a]/60' : 'text-white/70'
              }`}
            >
              Architectural Studio
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-10 text-[11px] uppercase tracking-widest font-medium" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`transition-all duration-200 relative py-1 ${
                  isScrolled
                    ? 'text-[#1a1a1a]/60 hover:text-[#1a1a1a]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href={STUDIO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-9 h-9 flex items-center justify-center border transition-all duration-200 ${
                isScrolled
                  ? 'border-[#1a1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#fdfbf7]'
                  : 'border-white/20 text-white hover:bg-white hover:text-[#1a1a1a]'
              }`}
              title="Chat on WhatsApp"
              id="nav-whatsapp-btn"
            >
              <MessageSquare className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={onOpenContact}
              className={`inline-flex items-center space-x-2 text-[11px] uppercase tracking-widest font-medium px-6 py-2.5 transition-all duration-200 ${
                isScrolled
                  ? 'bg-[#1a1a1a] text-white hover:bg-[#333333]'
                  : 'bg-white text-[#1a1a1a] hover:bg-[#fdfbf7]'
              }`}
              id="nav-start-project-btn"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 transition-colors duration-200 focus:outline-none ${
              isScrolled ? 'text-[#1a1a1a]' : 'text-white'
            }`}
            aria-label="Toggle navigation menu"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Animated Overlay Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#fdfbf7] text-[#1a1a1a] pt-28 pb-10 px-8 flex flex-col justify-between lg:hidden overflow-y-auto"
            id="mobile-menu-overlay"
          >
            <div className="space-y-6">
              <p className="text-[10px] tracking-[0.3em] text-[#1a1a1a]/50 uppercase font-medium">Navigation</p>
              <nav className="flex flex-col space-y-4">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                    className="text-2xl sm:text-3xl font-light hover:text-[#a8654b] transition-colors py-1 flex items-center justify-between border-b border-[#1a1a1a1a]"
                    style={{ fontFamily: 'Georgia, serif' }}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#1a1a1a]/40" />
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="pt-8 mt-8 border-t border-[#1a1a1a1a] space-y-4">
              <div className="flex flex-col space-y-2">
                <p className="text-[10px] tracking-[0.3em] text-[#1a1a1a]/50 uppercase font-medium">Studio Inquiries</p>
                <a
                  href={`tel:${STUDIO_PHONE}`}
                  className="text-sm text-[#1a1a1a] hover:text-[#a8654b] flex items-center space-x-2"
                >
                  <Phone className="w-4 h-4 text-[#1a1a1a]" />
                  <span>{STUDIO_PHONE}</span>
                </a>
                <p className="text-xs text-[#1a1a1a]/60">Swaraj Round & West Fort, Thrissur, Kerala</p>
              </div>

              <div className="flex items-center space-x-3 pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenContact();
                  }}
                  className="w-full bg-[#1a1a1a] text-white py-3.5 px-5 text-[11px] uppercase tracking-widest font-medium text-center hover:bg-[#333333] transition-colors"
                >
                  Start a Project
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
