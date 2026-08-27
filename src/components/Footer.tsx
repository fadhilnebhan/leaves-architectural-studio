import React from 'react';
import { ArrowUp, Star } from 'lucide-react';
import {
  STUDIO_PHONE,
  STUDIO_EMAIL,
  GOOGLE_MAPS_URL,
} from '../data/studioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#fdfbf7] text-[#1a1a1a] pt-16 pb-12 border-t border-[#1a1a1a1a]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-[#1a1a1a1a]">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <span
                className="text-2xl sm:text-3xl font-light tracking-[0.2em] uppercase text-[#1a1a1a] block"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Leaves
              </span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#1a1a1a]/60 font-medium block mt-0.5">
                Architectural Studio • Thrissur
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#1a1a1a]/70 font-light leading-relaxed max-w-sm">
              Creating thoughtful residential, commercial, and interior spaces combining contemporary minimalism with
              Kerala’s vernacular climate sensitivity.
            </p>

            {/* Google Rating Pill */}
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2.5 border border-[#1a1a1a1a] hover:border-[#1a1a1a] px-3.5 py-2 text-xs text-[#1a1a1a] transition-colors"
            >
              <div className="flex text-yellow-600 text-xs tracking-tighter">
                {'★★★★★'}
              </div>
              <span className="font-semibold text-[#1a1a1a]">4.8★ on Google</span>
              <span className="text-[#1a1a1a]/50 text-[10px]">(94+ Reviews)</span>
            </a>
          </div>

          {/* Quick Nav */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#1a1a1a]/50 font-bold">
              Explore
            </p>
            <ul className="space-y-2.5 text-[11px] tracking-widest uppercase font-medium">
              <li>
                <a href="#home" className="text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#studio" className="text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors">
                  Studio Introduction
                </a>
              </li>
              <li>
                <a href="#projects" className="text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors">
                  Selected Works
                </a>
              </li>
              <li>
                <a href="#services" className="text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors">
                  Architectural Services
                </a>
              </li>
              <li>
                <a href="#philosophy" className="text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors">
                  Design Philosophy
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors">
                  Client Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors">
                  Project Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Studio Contact Coordinates */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#1a1a1a]/50 font-bold">
              Studio Coordinates
            </p>
            <div className="space-y-3 text-xs text-[#1a1a1a]/75 font-light">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#1a1a1a]/40 block mb-0.5 font-medium">Physical Studio</span>
                <span>Leaves Architectural Studio, Swaraj Round / West Fort, Thrissur, Kerala 680004</span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#1a1a1a]/40 block mb-0.5 font-medium">Telephone</span>
                <a href={`tel:${STUDIO_PHONE}`} className="hover:text-[#1a1a1a] font-medium">
                  {STUDIO_PHONE}
                </a>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#1a1a1a]/40 block mb-0.5 font-medium">Inquiries</span>
                <a href={`mailto:${STUDIO_EMAIL}`} className="hover:text-[#1a1a1a] underline font-medium">
                  {STUDIO_EMAIL}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] tracking-widest uppercase font-medium text-[#1a1a1a] hover:opacity-70 underline transition-opacity"
              >
                Directions on Google Maps →
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Tier */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#1a1a1a]/50">
          <div>
            © {new Date().getFullYear()} Leaves Architectural Studio. All rights reserved. Thrissur, Kerala.
          </div>

          <div className="flex items-center space-x-6">
            <span>Architects in Thrissur</span>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center space-x-1 text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
