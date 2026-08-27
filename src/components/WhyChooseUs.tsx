import React from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US_PILLARS } from '../data/studioData';
import { ShieldCheck, Compass, Sparkles, UserCheck } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const icons = [
    <ShieldCheck key="exp" className="w-4 h-4 text-[#1a1a1a]" />,
    <Compass key="des" className="w-4 h-4 text-[#1a1a1a]" />,
    <Sparkles key="det" className="w-4 h-4 text-[#1a1a1a]" />,
    <UserCheck key="app" className="w-4 h-4 text-[#1a1a1a]" />,
  ];

  return (
    <section className="relative w-full py-24 sm:py-32 bg-[#fdfbf7] text-[#1a1a1a] border-b border-[#1a1a1a1a]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-3 mb-4"
          >
            <span className="text-[10px] tracking-[0.3em] font-bold text-[#1a1a1a]/60 uppercase">
              04 / Studio Standards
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
            Why Choose Leaves Studio
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base text-[#1a1a1a]/70 mt-4 leading-relaxed"
          >
            Architecture in Kerala demands deep mastery of intense monsoons, solar heat gain, local artisan crafts,
            and municipal regulations. Here is what anchors our practice.
          </motion.p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {WHY_CHOOSE_US_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#e5e2dc]/25 p-8 sm:p-10 border border-[#1a1a1a1a] flex flex-col justify-between hover:border-[#1a1a1a]/40 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-9 h-9 bg-[#fdfbf7] flex items-center justify-center border border-[#1a1a1a1a]">
                    {icons[idx]}
                  </div>
                  <span className="text-[11px] text-[#1a1a1a]/40 tracking-widest uppercase font-medium">
                    0{idx + 1}
                  </span>
                </div>

                <h3
                  className="text-2xl sm:text-3xl text-[#1a1a1a] font-light mb-1"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {pillar.title}
                </h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#1a1a1a]/50 font-bold mb-4">
                  {pillar.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-[#1a1a1a]/70 leading-relaxed font-light">
                  {pillar.description}
                </p>
              </div>

              <div className="w-8 h-px bg-[#1a1a1a]/20 mt-8 group-hover:w-full group-hover:bg-[#1a1a1a] transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
