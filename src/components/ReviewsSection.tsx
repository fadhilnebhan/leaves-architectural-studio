import React from 'react';
import { motion } from 'motion/react';
import { REVIEWS_DATA, GOOGLE_MAPS_URL } from '../data/studioData';
import { ArrowUpRight, MapPin } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="relative w-full py-24 sm:py-32 bg-[#fdfbf7] text-[#1a1a1a] border-b border-[#1a1a1a1a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 sm:mb-20 gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-3 mb-4"
            >
              <span className="text-[10px] tracking-[0.3em] font-bold text-[#1a1a1a]/60 uppercase">
                06 / Client Endorsements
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
              Client Perspectives
            </motion.h2>
          </div>

          {/* Google 4.8 Rating Trust Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#e5e2dc]/30 p-6 sm:p-7 border border-[#1a1a1a1a] flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <div className="flex items-center space-x-4">
              <div
                className="text-4xl font-light text-[#1a1a1a]"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                4.8
              </div>
              <div>
                <div className="flex text-yellow-600 text-xs tracking-tighter mb-1">
                  {'★★★★★'}
                </div>
                <div className="text-[10px] uppercase tracking-widest font-bold text-[#1a1a1a]">
                  94+ Verified Google Reviews
                </div>
              </div>
            </div>

            <div className="hidden sm:block h-10 w-px bg-[#1a1a1a1a]" />

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-widest font-medium text-[#1a1a1a] hover:opacity-70 transition-opacity"
              id="view-all-google-reviews-btn"
            >
              <span>View On Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS_DATA.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-[#e5e2dc]/20 p-8 sm:p-10 border border-[#1a1a1a1a] flex flex-col justify-between hover:border-[#1a1a1a]/40 transition-all duration-300 relative"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-yellow-600 text-xs tracking-tighter">
                    {'★'.repeat(review.rating)}
                  </div>
                  <span className="text-[10px] text-[#1a1a1a]/50 uppercase tracking-widest font-medium">
                    {review.date}
                  </span>
                </div>

                <p
                  className="text-lg sm:text-xl text-[#1a1a1a] font-light leading-relaxed"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  "{review.text}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#1a1a1a1a] flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-semibold text-[#1a1a1a] tracking-wide">{review.author}</h4>
                  <p className="text-[#1a1a1a]/50 text-[11px]">{review.role} • {review.project}</p>
                </div>
                <div className="flex items-center text-[#1a1a1a]/60 font-medium text-[11px]">
                  <MapPin className="w-3 h-3 mr-1" />
                  <span>{review.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
