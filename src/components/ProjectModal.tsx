import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, Calendar, Check, ArrowRight, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { Project } from '../types';
import { STUDIO_WHATSAPP_URL } from '../data/studioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onEnquireSimilar: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onEnquireSimilar }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!project) return null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev === 0 ? project.gallery.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev === project.gallery.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
        onClick={onClose}
        id="project-case-study-modal"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 16 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl bg-[#fdfbf7] text-[#1a1a1a] max-h-[100vh] sm:max-h-[92vh] overflow-y-auto border border-[#1a1a1a1a] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-2.5 bg-[#1a1a1a] text-white hover:bg-[#333333] transition-colors rounded-none focus:outline-none cursor-pointer"
            aria-label="Close project modal"
            id="close-project-modal-btn"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Hero Gallery Slider */}
          <div className="relative w-full h-[45vh] sm:h-[55vh] bg-[#e5e2dc] overflow-hidden">
            <motion.img
              key={activeImageIndex}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              src={project.gallery[activeImageIndex] || project.heroImage}
              alt={`${project.title} photograph ${activeImageIndex + 1}`}
              className="w-full h-full object-cover object-center grayscale-[0.1]"
            />

            {/* Slider Controls */}
            {project.gallery.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 bg-black/50 hover:bg-black/80 text-white backdrop-blur-sm transition-colors cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 bg-black/50 hover:bg-black/80 text-white backdrop-blur-sm transition-colors cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* Thumbnails indicator */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-2 bg-black/60 backdrop-blur-md px-3 py-1.5">
                  {project.gallery.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`h-1 transition-all cursor-pointer ${
                        idx === activeImageIndex ? 'w-6 bg-white' : 'w-2 bg-white/40'
                      }`}
                      aria-label={`View photo ${idx + 1}`}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Tag in corner */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-[#fdfbf7] text-[#1a1a1a] px-3.5 py-1 text-[10px] font-bold tracking-[0.2em] uppercase border border-[#1a1a1a1a]">
              {project.category}
            </div>
          </div>

          {/* Project Details Section */}
          <div className="p-6 sm:p-10 lg:p-12 space-y-10">
            {/* Header / Meta */}
            <div className="border-b border-[#1a1a1a1a] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center space-x-4 text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a]/60">
                  <span className="flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    {project.location}
                  </span>
                  <span>•</span>
                  <span className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {project.year}
                  </span>
                  <span>•</span>
                  <span>{project.area}</span>
                </div>

                <h3
                  className="text-3xl sm:text-4xl md:text-5xl font-light text-[#1a1a1a]"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {project.title}
                </h3>
                <p className="text-sm text-[#1a1a1a]/60 italic" style={{ fontFamily: 'Georgia, serif' }}>
                  "{project.tagline}"
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`${STUDIO_WHATSAPP_URL}%20regarding%20${encodeURIComponent(project.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 border border-[#1a1a1a1a] hover:border-[#1a1a1a] text-[#1a1a1a] px-4 py-2.5 text-[11px] uppercase tracking-wider font-medium transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Studio</span>
                </a>
                <button
                  onClick={() => {
                    onClose();
                    onEnquireSimilar(project.title);
                  }}
                  className="inline-flex items-center space-x-2 bg-[#1a1a1a] hover:bg-[#333333] text-white px-5 py-2.5 text-[11px] uppercase tracking-wider font-medium transition-colors cursor-pointer"
                >
                  <span>Enquire for My Site</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Architecture Narrative & Concept */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1a1a1a]/60 mb-3">
                    Architectural Narrative
                  </h4>
                  <p className="text-sm sm:text-base text-[#1a1a1a]/70 leading-relaxed font-light">
                    {project.description}
                  </p>
                </div>

                <div className="bg-[#e5e2dc]/30 p-5 sm:p-6 border border-[#1a1a1a1a]">
                  <h5 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#1a1a1a] mb-2">
                    Spatial Concept
                  </h5>
                  <p className="text-xs sm:text-sm text-[#1a1a1a]/70 leading-relaxed">
                    {project.spatialConcept}
                  </p>
                </div>
              </div>

              {/* Specs, Features & Materials */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1a1a1a]/60 mb-3">
                    Key Spatial Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {project.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start text-xs sm:text-sm text-[#1a1a1a]">
                        <Check className="w-3.5 h-3.5 text-[#1a1a1a] mr-2.5 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#1a1a1a1a]">
                  <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1a1a1a]/60 mb-3">
                    Material Palette & Textures
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.materials.map((mat, idx) => (
                      <span
                        key={idx}
                        className="bg-[#fdfbf7] border border-[#1a1a1a1a] px-3 py-1 text-[11px] text-[#1a1a1a] font-medium"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
