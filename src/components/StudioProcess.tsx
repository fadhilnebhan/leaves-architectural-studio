import React from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/studioData';
import { Check } from 'lucide-react';

export const StudioProcess: React.FC = () => {
  return (
    <section className="relative w-full py-24 sm:py-32 bg-[#fdfbf7] text-[#1a1a1a] border-b border-[#1a1a1a1a]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Tag */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-3 mb-4"
          >
            <span className="text-[10px] tracking-[0.3em] font-bold text-[#1a1a1a]/60 uppercase">
              05 / Methodology
            </span>
            <span className="h-px w-12 bg-[#1a1a1a]/20" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-[#1a1a1a]"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Our Design Journey
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base text-[#1a1a1a]/70 mt-4 leading-relaxed"
          >
            A transparent four-phase process ensuring conceptual brilliance translates into durable, on-budget architectural execution.
          </motion.p>
        </div>

        {/* Process Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative space-y-4 border-t border-[#1a1a1a] pt-6"
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-2xl sm:text-3xl font-light text-[#1a1a1a]"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {step.number}
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#1a1a1a]/50 font-bold">
                  {step.phase}
                </span>
              </div>

              <h3
                className="text-xl sm:text-2xl text-[#1a1a1a] font-light"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                {step.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#1a1a1a]/70 leading-relaxed font-light">
                {step.description}
              </p>

              <div className="pt-3 border-t border-[#1a1a1a1a] space-y-1.5">
                {step.deliverables.map((item, dIdx) => (
                  <div key={dIdx} className="flex items-center text-[11px] text-[#1a1a1a]/80 font-medium">
                    <Check className="w-3 h-3 text-[#1a1a1a] mr-2 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
