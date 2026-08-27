import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCTAProps {
  onDiscussProject: () => void;
}

export const ProjectCTA: React.FC<ProjectCTAProps> = ({ onDiscussProject }) => {
  return (
    <section className="relative w-full py-28 sm:py-36 bg-[#1a1a1a] text-[#fdfbf7] border-b border-[#1a1a1a1a] overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-3 mb-6"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/50 font-bold">
            Initiate a Dialogue
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-white mb-6"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          Have a space in mind?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="italic text-xl sm:text-2xl md:text-3xl text-white/80 font-light max-w-xl mx-auto mb-10"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          Let's turn the idea into something real.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center"
        >
          <button
            onClick={onDiscussProject}
            className="inline-flex items-center space-x-3 bg-white text-[#1a1a1a] hover:bg-[#fdfbf7] px-9 py-4 text-[11px] uppercase tracking-widest font-medium transition-all duration-200 cursor-pointer"
            id="discuss-project-cta-btn"
          >
            <span>Discuss Your Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
