import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Star } from 'lucide-react';
import { GOOGLE_MAPS_URL } from '../data/studioData';

interface HeroProps {
  onExploreWork: () => void;
  onStartProject: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onStartProject }) => {
  return (
    <section
      id="home"
      className="relative w-full min-h-[92vh] bg-[#fdfbf7] text-[#1a1a1a] pt-24 sm:pt-28 border-b border-[#1a1a1a1a]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Clean Minimalism Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[640px] items-stretch">
          {/* Left Column (7 cols): Content & Typography */}
          <section className="lg:col-span-7 flex flex-col justify-between py-8 sm:py-12 lg:pr-12">
            <div>
              {/* Rating Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-2 mb-6"
              >
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                  title="View verified reviews on Google Maps"
                >
                  <div className="flex text-yellow-600 text-xs tracking-tighter">
                    {'★★★★★'}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-[#1a1a1a]/60 font-medium">
                    4.8 Rating • 94+ Google Reviews
                  </span>
                </a>
              </motion.div>

              {/* Main Display Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.06] tracking-tight mb-8 text-[#1a1a1a]"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Architecture that shapes the way you live.
              </motion.h1>

              {/* Subtitle / Lead Paragraph */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-[#1a1a1a]/70 max-w-lg leading-relaxed mb-10 font-normal"
              >
                Thoughtful spaces. Timeless design. Based in Thrissur, Kerala, we create architectural narratives that resonate with context and human experience.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 mb-12 sm:mb-16"
              >
                <button
                  onClick={onExploreWork}
                  className="bg-[#1a1a1a] text-white px-8 py-4 text-[12px] uppercase tracking-widest font-medium hover:bg-[#333333] transition-colors text-center cursor-pointer"
                  id="hero-explore-work-btn"
                >
                  Explore Our Work
                </button>
                <button
                  onClick={onStartProject}
                  className="border border-[#1a1a1a] text-[#1a1a1a] px-8 py-4 text-[12px] uppercase tracking-widest font-medium hover:bg-[#1a1a1a] hover:text-white transition-colors text-center cursor-pointer"
                  id="hero-start-project-btn"
                >
                  Start a Project
                </button>
              </motion.div>
            </div>

            {/* Quick Pillars Teaser */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 pt-8 border-t border-[#1a1a1a1a]"
            >
              <div>
                <h3 className="text-[11px] uppercase tracking-widest font-bold mb-2 text-[#1a1a1a]">
                  The Studio
                </h3>
                <p className="text-[13px] leading-relaxed text-[#1a1a1a]/60">
                  We design spaces with purpose, combining functionality, aesthetics, and the unique cultural landscape of Kerala.
                </p>
              </div>
              <div>
                <h3 className="text-[11px] uppercase tracking-widest font-bold mb-2 text-[#1a1a1a]">
                  Philosophy
                </h3>
                <p className="text-[13px] leading-relaxed text-[#1a1a1a]/60">
                  Every space has a story. We help shape it through materials, proportions, and meticulous execution.
                </p>
              </div>
            </motion.div>
          </section>

          {/* Right Column (5 cols): Architectural Feature Panel */}
          <section className="lg:col-span-5 relative bg-[#e5e2dc] border-t lg:border-t-0 lg:border-l border-[#1a1a1a1a] min-h-[440px] lg:min-h-full overflow-hidden flex flex-col justify-end">
            <div className="absolute inset-0">
              <motion.img
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=85&w=1600"
                alt="Leaves Architectural Studio Featured Project - The Atrium House Thrissur"
                className="w-full h-full object-cover object-center grayscale-[0.15]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:hidden" />
            </div>

            {/* Featured Project Floating Card at Bottom */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative z-10 w-full bg-[#fdfbf7] p-6 sm:p-8 border-t border-[#1a1a1a1a]"
            >
              <div className="flex justify-between items-end mb-3">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1a1a1a]">
                  Featured Project
                </span>
                <span className="text-[10px] text-[#1a1a1a]/40 uppercase tracking-widest font-medium">
                  Thrissur, 2023
                </span>
              </div>
              <h2
                className="text-2xl sm:text-3xl font-light text-[#1a1a1a] mb-1"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                The Atrium House
              </h2>
              <p className="text-[12px] text-[#1a1a1a]/60 uppercase tracking-widest font-medium">
                Residential Architecture • 4,200 sq.ft
              </p>
            </motion.div>
          </section>
        </div>

        {/* Minimal Sub-Footer / Exploration Bar */}
        <div className="py-6 border-t border-[#1a1a1a1a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] uppercase tracking-widest text-[#1a1a1a]/60">
          <div className="flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-widest text-[#1a1a1a]/40 mb-0.5">Location</span>
              <span className="text-[11px] font-medium text-[#1a1a1a]">Thrissur, Kerala</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] uppercase tracking-widest text-[#1a1a1a]/40 mb-0.5">Inquiries</span>
              <span className="text-[11px] font-medium text-[#1a1a1a] underline">hello@leavesstudio.com</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-[9px] uppercase tracking-widest text-[#1a1a1a]/40 mb-0.5">Coordinates</span>
              <span className="text-[11px] font-medium text-[#1a1a1a]">10.5276° N, 76.2144° E</span>
            </div>
          </div>

          <button
            onClick={onExploreWork}
            className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors cursor-pointer group"
          >
            <span className="w-8 h-[1px] bg-[#1a1a1a]/20 group-hover:w-12 group-hover:bg-[#1a1a1a] transition-all" />
            <span>Scroll to explore</span>
            <div className="w-8 h-8 rounded-full border border-[#1a1a1a1a] flex items-center justify-center group-hover:bg-[#1a1a1a] group-hover:text-white transition-colors">
              <ArrowDown className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
