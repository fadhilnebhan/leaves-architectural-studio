import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data/projectsData';
import { Project, ProjectCategory } from '../types';
import { ArrowUpRight, MapPin, Calendar } from 'lucide-react';
import { ProjectModal } from './ProjectModal';

interface FeaturedProjectsProps {
  onEnquireSimilar: (title: string) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onEnquireSimilar }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: ProjectCategory[] = ['All', 'Residential', 'Commercial', 'Interior', 'Renovation'];

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative w-full py-24 sm:py-32 bg-[#fdfbf7] text-[#1a1a1a] border-b border-[#1a1a1a1a]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-3 mb-4"
            >
              <span className="text-[10px] tracking-[0.3em] font-bold text-[#1a1a1a]/60 uppercase">
                02 / Portfolio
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
              Selected Works
            </motion.h2>
          </div>

          {/* Category Filter Chips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-2 sm:pb-0"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[11px] uppercase tracking-widest font-medium px-5 py-2.5 transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#1a1a1a] text-white'
                    : 'border border-[#1a1a1a1a] text-[#1a1a1a]/60 hover:text-[#1a1a1a] hover:border-[#1a1a1a]'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Editorial Masonry Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
          <AnimatePresence>
            {filteredProjects.map((project, index) => {
              const isLarge = index % 3 === 0;
              const gridSpan = isLarge ? 'md:col-span-8' : 'md:col-span-4';
              const aspectClass = isLarge ? 'aspect-[16/10]' : 'aspect-[4/5]';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className={`${gridSpan} group cursor-pointer flex flex-col justify-between`}
                  onClick={() => setSelectedProject(project)}
                  id={`project-card-${project.id}`}
                >
                  {/* Image Container */}
                  <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#e5e2dc] border border-[#1a1a1a1a]`}>
                    <img
                      src={project.heroImage}
                      alt={`${project.title} - ${project.category} Architecture in ${project.location}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-center img-editorial-zoom grayscale-[0.1]"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-50 group-hover:opacity-75 transition-opacity duration-300" />

                    {/* Floating Corner Category Tag */}
                    <div className="absolute top-4 left-4 sm:top-5 sm:left-5 z-10">
                      <span className="bg-[#fdfbf7] text-[#1a1a1a] px-3 py-1 text-[10px] tracking-[0.2em] uppercase font-bold">
                        {project.category}
                      </span>
                    </div>

                    {/* Hover Quick View Trigger Icon */}
                    <div className="absolute top-4 right-4 sm:top-5 sm:right-5 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <div className="w-8 h-8 bg-[#1a1a1a] text-white flex items-center justify-center">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* In-Image Overlay Meta */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 text-white">
                      <div className="flex items-center space-x-3 text-[10px] uppercase tracking-widest text-white/80 mb-1 font-medium">
                        <span className="flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {project.location}
                        </span>
                        <span>•</span>
                        <span className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {project.year}
                        </span>
                      </div>

                      <h3
                        className="text-2xl sm:text-3xl font-light text-white leading-tight"
                        style={{ fontFamily: 'Georgia, serif' }}
                      >
                        {project.title}
                      </h3>

                      <p className="text-xs text-white/70 line-clamp-1 mt-1 font-light hidden sm:block">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Clean Bottom Metadata Line */}
                  <div className="pt-3 pb-1 flex items-center justify-between border-b border-[#1a1a1a1a] text-xs">
                    <span className="tracking-wider uppercase font-medium text-[#1a1a1a]">
                      {project.area}
                    </span>
                    <span className="text-[11px] uppercase tracking-widest flex items-center text-[#1a1a1a]/70 group-hover:text-[#1a1a1a] transition-colors font-medium">
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-3 h-3 ml-1" />
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Editorial Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 sm:mt-20 p-8 sm:p-10 bg-[#e5e2dc]/30 border border-[#1a1a1a1a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div className="space-y-1">
            <h4
              className="text-xl sm:text-2xl font-light text-[#1a1a1a]"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Have a bespoke plot or residential concept?
            </h4>
            <p className="text-xs sm:text-sm text-[#1a1a1a]/70">
              We evaluate site topography, solar trajectory, and municipal permissions across Thrissur & Kerala.
            </p>
          </div>
          <button
            onClick={() => onEnquireSimilar('Custom Architecture Consultation')}
            className="inline-flex items-center space-x-2 bg-[#1a1a1a] text-white hover:bg-[#333333] px-6 py-3.5 text-[11px] uppercase tracking-widest font-medium transition-colors shrink-0 cursor-pointer"
          >
            <span>Request Site Feasibility</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onEnquireSimilar={onEnquireSimilar}
      />
    </section>
  );
};
