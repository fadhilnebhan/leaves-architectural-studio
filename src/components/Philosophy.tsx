import React from 'react';
import { motion } from 'motion/react';

export const Philosophy: React.FC = () => {
  return (
    <section
      id="philosophy"
      className="relative w-full py-28 sm:py-36 bg-[#1a1a1a] text-[#fdfbf7] border-b border-[#1a1a1a1a] overflow-hidden"
    >
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-[10px] uppercase tracking-[0.4em] text-[#fdfbf7]/50 font-bold mb-6"
        >
          Design Philosophy
        </motion.div>

        {/* Large Statement Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-light leading-[1.1] tracking-tight text-[#fdfbf7] mb-10"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          Every space has a story. <br />
          <span className="italic font-light opacity-80">We help shape it.</span>
        </motion.h2>

        {/* Philosophy Paragraph */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-[#fdfbf7]/75 font-light leading-relaxed space-y-6"
        >
          <p>
            We believe that authentic architecture emerges from the quiet intersection of land, climate, and the human
            spirit. In Kerala’s lush tropical setting, our buildings are designed to breathe — catching cooling monsoon
            gusts, filtering dappled sunlight, and framing green vistas.
          </p>
          <p className="text-sm sm:text-base text-[#fdfbf7]/50 font-normal">
            By favoring timeless materiality — exposed laterite, fair-faced concrete, hand-planed timber, and open courtyards
            — we create architecture that ages with dignity and dignity alone.
          </p>
        </motion.div>

        {/* Signature Line */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 pt-8 border-t border-white/10 flex items-center justify-center space-x-6 text-[10px] text-[#fdfbf7]/40 tracking-[0.3em] uppercase font-medium"
        >
          <span>Context</span>
          <span>•</span>
          <span>Light</span>
          <span>•</span>
          <span>Material</span>
          <span>•</span>
          <span>Proportion</span>
        </motion.div>
      </div>
    </section>
  );
};
