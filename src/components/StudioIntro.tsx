import React from 'react';
import { motion } from 'motion/react';
import { STUDIO_STATS } from '../data/studioData';
import { Compass, SunMedium } from 'lucide-react';

export const StudioIntro: React.FC = () => {
  return (
    <section id="studio" className="relative w-full py-24 sm:py-32 bg-[#fdfbf7] text-[#1a1a1a] border-b border-[#1a1a1a1a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Tag */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="flex items-center space-x-3 mb-12 sm:mb-16"
        >
          <span className="text-[10px] tracking-[0.3em] font-bold text-[#1a1a1a]/60 uppercase">
            01 / Studio Introduction
          </span>
          <span className="h-px w-12 bg-[#1a1a1a]/20" />
        </motion.div>

        {/* Split Screen Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Side: Large Statement Typography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-light leading-[1.1] tracking-tight text-[#1a1a1a]"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              We design spaces <br />
              <span className="italic font-light opacity-90">with purpose.</span>
            </h2>

            <div className="w-12 h-px bg-[#1a1a1a]/30 mt-6" />

            <div className="pt-4 space-y-4 text-sm text-[#1a1a1a]/70 leading-relaxed max-w-lg">
              <p>
                Based in Thrissur, the cultural capital of Kerala, <strong>Leaves Architectural Studio</strong> is a
                forward-looking architectural and design practice dedicated to creating built environments that enrich
                the everyday human experience.
              </p>
              <p>
                We believe architecture is not merely an assemblage of walls and roofs, but an ongoing dialogue between
                light, tropical monsoons, breezes, and materials that mature gracefully with age.
              </p>
            </div>
          </motion.div>

          {/* Right Side: Narrative and Philosophy Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-8 bg-[#e5e2dc]/40 p-8 sm:p-10 border border-[#1a1a1a1a]"
          >
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1a1a1a]/60">
                The Studio Ethos
              </p>
              <p
                className="text-2xl sm:text-3xl text-[#1a1a1a] font-light leading-snug"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Combining functionality, aesthetics, and climate context into timeless architectural forms.
              </p>
              <p className="text-sm text-[#1a1a1a]/70 leading-relaxed">
                Whether creating a serene courtyard residence nestled amidst rubber plantations, a contemporary commercial
                hub in Thrissur city, or restoring a storied ancestral tharavadu, we approach each commission with
                rigorous spatial research, passive cooling principles, and uncompromised detail.
              </p>
            </div>

            {/* Core Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#1a1a1a1a]">
              <div className="flex items-start space-x-3">
                <SunMedium className="w-4 h-4 text-[#1a1a1a] mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#1a1a1a]">Bioclimatic Design</h4>
                  <p className="text-xs text-[#1a1a1a]/60 mt-1">Harnessing natural ventilation & shadow orientation</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Compass className="w-4 h-4 text-[#1a1a1a] mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#1a1a1a]">Material Honesty</h4>
                  <p className="text-xs text-[#1a1a1a]/60 mt-1">Exposed laterite, fair-faced concrete & local timber</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Studio Numbers / Metrics Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 sm:mt-24 pt-12 border-t border-[#1a1a1a1a] grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {STUDIO_STATS.map((stat, index) => (
            <div key={index} className="space-y-1">
              <div
                className="text-3xl sm:text-4xl md:text-5xl font-light text-[#1a1a1a]"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                {stat.value}
              </div>
              <div className="text-[11px] uppercase tracking-widest font-bold text-[#1a1a1a]">
                {stat.label}
              </div>
              <p className="text-xs text-[#1a1a1a]/60">{stat.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
