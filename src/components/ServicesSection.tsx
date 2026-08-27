import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data/studioData';
import { Plus, Minus, ArrowUpRight, Check } from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForEnquiry: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForEnquiry }) => {
  const [expandedId, setExpandedId] = useState<string | null>('architectural-design');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="services" className="relative w-full py-24 sm:py-32 bg-[#fdfbf7] text-[#1a1a1a] border-b border-[#1a1a1a1a]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Tag & Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-3 mb-4"
            >
              <span className="text-[10px] tracking-[0.3em] font-bold text-[#1a1a1a]/60 uppercase">
                03 / Capabilities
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
              Architectural Practice
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm text-[#1a1a1a]/70 max-w-md leading-relaxed"
          >
            From conceptual massing to turnkey project supervision, our multidisciplinary team delivers bespoke
            architectural and spatial solutions across Kerala.
          </motion.p>
        </div>

        {/* Minimal Editorial Accordion / Service Cards */}
        <div className="border-t border-[#1a1a1a1a]">
          {SERVICES_DATA.map((service, index) => {
            const isExpanded = expandedId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="border-b border-[#1a1a1a1a] transition-colors group"
                id={`service-row-${service.id}`}
              >
                {/* Header Row */}
                <div
                  onClick={() => toggleExpand(service.id)}
                  className="py-8 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-baseline space-x-6 sm:space-x-10">
                    <span
                      className="text-base sm:text-lg text-[#1a1a1a]/40 font-light"
                      style={{ fontFamily: 'Georgia, serif' }}
                    >
                      {service.number}
                    </span>
                    <div>
                      <h3
                        className="text-2xl sm:text-3xl md:text-4xl text-[#1a1a1a] font-light transition-colors"
                        style={{ fontFamily: 'Georgia, serif' }}
                      >
                        {service.title}
                      </h3>
                      <p className="text-[11px] text-[#1a1a1a]/50 uppercase tracking-widest mt-1 hidden sm:block">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 self-end md:self-auto">
                    <span className="text-[11px] uppercase tracking-widest text-[#1a1a1a]/50 hidden lg:inline font-medium">
                      {isExpanded ? 'Collapse' : 'Explore Details'}
                    </span>
                    <div className="w-9 h-9 border border-[#1a1a1a1a] flex items-center justify-center text-[#1a1a1a] group-hover:border-[#1a1a1a] transition-colors">
                      {isExpanded ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden pb-10 pt-2"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pl-0 sm:pl-16">
                        {/* Text & Deliverables */}
                        <div className="lg:col-span-7 space-y-6">
                          <p className="text-sm sm:text-base text-[#1a1a1a]/70 leading-relaxed font-light">
                            {service.description}
                          </p>

                          <div>
                            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1a1a1a]/60 mb-3">
                              Key Architectural Deliverables
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {service.deliverables.map((item, dIdx) => (
                                <div key={dIdx} className="flex items-start text-xs sm:text-sm text-[#1a1a1a]/80">
                                  <Check className="w-3.5 h-3.5 text-[#1a1a1a] mr-2 shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="pt-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectServiceForEnquiry(service.title);
                              }}
                              className="inline-flex items-center space-x-2 bg-[#1a1a1a] hover:bg-[#333333] text-white px-6 py-3.5 text-[11px] uppercase tracking-widest font-medium transition-colors cursor-pointer"
                            >
                              <span>Enquire for {service.title}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Visual Image Preview */}
                        <div className="lg:col-span-5">
                          <div className="relative aspect-[16/10] overflow-hidden bg-[#e5e2dc] border border-[#1a1a1a1a]">
                            <img
                              src={service.image}
                              alt={service.title}
                              className="w-full h-full object-cover object-center grayscale-[0.1]"
                              loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                            <div className="absolute bottom-3 left-3 text-white text-[9px] tracking-[0.2em] uppercase font-bold">
                              Leaves Practice / {service.title}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
