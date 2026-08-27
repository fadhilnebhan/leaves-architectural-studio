import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StudioIntro } from './components/StudioIntro';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Philosophy } from './components/Philosophy';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { StudioProcess } from './components/StudioProcess';
import { ReviewsSection } from './components/ReviewsSection';
import { ProjectCTA } from './components/ProjectCTA';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedEnquirySubject, setSelectedEnquirySubject] = useState<string>('');

  const scrollToContact = (subject?: string) => {
    if (subject) {
      setSelectedEnquirySubject(subject);
    }
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      const navOffset = 80;
      const elementPosition = contactElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const scrollToProjects = () => {
    const projectsElement = document.getElementById('projects');
    if (projectsElement) {
      const navOffset = 80;
      const elementPosition = projectsElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfbf7] text-[#1a1a1a] flex flex-col font-sans selection:bg-[#1a1a1a] selection:text-[#fdfbf7]">
      {/* Top Sticky Navigation */}
      <Navbar onOpenContact={() => scrollToContact()} />

      {/* 1. Full-screen Hero Section */}
      <main className="flex-grow">
        <Hero
          onExploreWork={scrollToProjects}
          onStartProject={() => scrollToContact('General Architectural Consultation')}
        />

        {/* 2. Studio Introduction (Split-screen purpose statement) */}
        <StudioIntro />

        {/* 3. Featured Projects (Masonry / Editorial gallery with case study modals) */}
        <FeaturedProjects
          onEnquireSimilar={(title) => scrollToContact(`Inquiry regarding ${title}`)}
        />

        {/* 4. Philosophy (Subtle parallax statement) */}
        <Philosophy />

        {/* 5. Services (Minimal editorial accordion with deliverables) */}
        <ServicesSection
          onSelectServiceForEnquiry={(serviceTitle) => scrollToContact(serviceTitle)}
        />

        {/* 6. Why Choose Us (4 Pillars: Experience, Design, Detail, Approach) */}
        <WhyChooseUs />

        {/* Studio Methodology / Process */}
        <StudioProcess />

        {/* Google Reviews 4.8★ & Client Testimonials */}
        <ReviewsSection />

        {/* 7. Dramatic Architectural Project CTA */}
        <ProjectCTA onDiscussProject={() => scrollToContact('New Project Discussion')} />

        {/* 8. Contact & Enquiry Section with WhatsApp, Phone, Google Maps */}
        <ContactSection initialSubject={selectedEnquirySubject} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
