import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MessageSquare,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import {
  STUDIO_PHONE,
  STUDIO_WHATSAPP_URL,
  STUDIO_EMAIL,
  GOOGLE_MAPS_URL,
} from '../data/studioData';

interface ContactSectionProps {
  initialSubject?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialSubject }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: initialSubject || 'Residential Architecture',
    location: 'Thrissur, Kerala',
    estimatedBudget: 'Above ₹75 Lakhs',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  const projectTypes = [
    'Residential Architecture',
    'Commercial Architecture',
    'Interior Design',
    'Renovation & Restoration',
    'Landscape & Courtyard Planning',
    'Other Architectural Consultation',
  ];

  const locations = [
    'Thrissur Town & Surroundings',
    'Guruvayur / Kunnamkulam',
    'Kochi / Ernakulam',
    'Calicut / Malappuram',
    'Palakkad',
    'Other District in Kerala',
    'NRI / International Client',
  ];

  return (
    <section id="contact" className="relative w-full py-24 sm:py-32 bg-[#fdfbf7] text-[#1a1a1a] border-b border-[#1a1a1a1a]">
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
              07 / Connect With Us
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
            Begin Your Architectural Project
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base text-[#1a1a1a]/70 mt-4 leading-relaxed"
          >
            Whether you have an empty plot of land in Kerala or an existing structure ready for a thoughtful
            reinterpretation, our studio team is here to listen.
          </motion.p>
        </div>

        {/* 2-Column Layout: Contact Form & Studio Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Form / Confirmation */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 bg-[#e5e2dc]/20 p-8 sm:p-12 border border-[#1a1a1a1a]"
          >
            {submitted ? (
              <div className="text-center py-10 space-y-6">
                <div className="w-12 h-12 bg-[#1a1a1a] text-white flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>

                <div className="space-y-2">
                  <h3
                    className="text-3xl sm:text-4xl font-light text-[#1a1a1a]"
                    style={{ fontFamily: 'Georgia, serif' }}
                  >
                    Enquiry Received
                  </h3>
                  <p className="text-[10px] uppercase tracking-widest text-[#1a1a1a]/60 font-bold">
                    Thank you, {formData.name || 'valued client'}
                  </p>
                  <p className="text-sm text-[#1a1a1a]/70 max-w-md mx-auto leading-relaxed pt-2 font-light">
                    Our principal architects will review your project details and connect with you within 24 hours to
                    arrange a site consultation or virtual meeting.
                  </p>
                </div>

                <div className="pt-6 border-t border-[#1a1a1a1a] flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a
                    href={`${STUDIO_WHATSAPP_URL}%20-%20Follow-up%20for%20${encodeURIComponent(formData.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-[#1a1a1a] text-white px-6 py-3.5 text-[11px] uppercase tracking-widest font-medium hover:bg-[#333333] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Continue on WhatsApp</span>
                  </a>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        projectType: 'Residential Architecture',
                        location: 'Thrissur, Kerala',
                        estimatedBudget: 'Above ₹75 Lakhs',
                        message: '',
                      });
                    }}
                    className="text-[11px] uppercase tracking-widest font-medium text-[#1a1a1a]/60 hover:text-[#1a1a1a] transition-colors py-2 cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" id="architecture-enquiry-form">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label htmlFor="client-name" className="text-[10px] uppercase tracking-widest font-bold text-[#1a1a1a]">
                      Your Full Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      required
                      placeholder="e.g. Rahul Namboodiri"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#fdfbf7] border border-[#1a1a1a1a] px-4 py-3 text-sm text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label htmlFor="client-phone" className="text-[10px] uppercase tracking-widest font-bold text-[#1a1a1a]">
                      Phone / Mobile *
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      placeholder="e.g. +91 98460 XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#fdfbf7] border border-[#1a1a1a1a] px-4 py-3 text-sm text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="client-email" className="text-[10px] uppercase tracking-widest font-bold text-[#1a1a1a]">
                      Email Address *
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      required
                      placeholder="e.g. rahul@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#fdfbf7] border border-[#1a1a1a1a] px-4 py-3 text-sm text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Location */}
                  <div className="space-y-2">
                    <label htmlFor="project-location" className="text-[10px] uppercase tracking-widest font-bold text-[#1a1a1a]">
                      Site Location *
                    </label>
                    <select
                      id="project-location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-[#fdfbf7] border border-[#1a1a1a1a] px-4 py-3 text-sm text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none transition-colors cursor-pointer"
                    >
                      {locations.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Project Type */}
                <div className="space-y-2">
                  <label htmlFor="project-type" className="text-[10px] uppercase tracking-widest font-bold text-[#1a1a1a]">
                    Project Category *
                  </label>
                  <select
                    id="project-type"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full bg-[#fdfbf7] border border-[#1a1a1a1a] px-4 py-3 text-sm text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none transition-colors cursor-pointer"
                  >
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="project-message" className="text-[10px] uppercase tracking-widest font-bold text-[#1a1a1a]">
                    Tell Us About Your Space, Plot Size or Requirements
                  </label>
                  <textarea
                    id="project-message"
                    rows={4}
                    placeholder="e.g. 15-cent plot in Thrissur, seeking a 4-bedroom courtyard residence with natural ventilation and exposed brick accents..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#fdfbf7] border border-[#1a1a1a1a] px-4 py-3 text-sm text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none transition-colors resize-none font-light"
                  />
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#1a1a1a] hover:bg-[#333333] text-white py-4 text-[11px] uppercase tracking-widest font-medium transition-colors flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-70"
                  id="submit-enquiry-btn"
                >
                  {isSubmitting ? (
                    <span>Transmitting Details...</span>
                  ) : (
                    <>
                      <span>Send Project Enquiry</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Right Column: Direct Quick Action Cards & Studio Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 space-y-8"
          >
            {/* Quick Contact Buttons: WhatsApp, Call, Google Maps */}
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1a1a1a]/60">
                Instant Studio Connect
              </p>

              {/* WhatsApp */}
              <a
                href={STUDIO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 bg-[#e5e2dc]/20 hover:bg-[#e5e2dc]/40 border border-[#1a1a1a1a] transition-all duration-200 group"
                id="contact-whatsapp-card"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-9 h-9 bg-[#1a1a1a] text-white flex items-center justify-center">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider font-bold text-[#1a1a1a]">
                      Chat on WhatsApp
                    </h4>
                    <p className="text-xs text-[#1a1a1a]/60">Direct message to principal architect</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#1a1a1a]/40 group-hover:text-[#1a1a1a] group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* Call */}
              <a
                href={`tel:${STUDIO_PHONE}`}
                className="flex items-center justify-between p-5 bg-[#e5e2dc]/20 hover:bg-[#e5e2dc]/40 border border-[#1a1a1a1a] transition-all duration-200 group"
                id="contact-call-card"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-9 h-9 bg-[#1a1a1a] text-white flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider font-bold text-[#1a1a1a]">
                      Direct Telephone Call
                    </h4>
                    <p className="text-xs text-[#1a1a1a]/60">{STUDIO_PHONE}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#1a1a1a]/40 group-hover:text-[#1a1a1a] group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* Google Maps Location */}
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 bg-[#e5e2dc]/20 hover:bg-[#e5e2dc]/40 border border-[#1a1a1a1a] transition-all duration-200 group"
                id="contact-maps-card"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-9 h-9 bg-[#1a1a1a] text-white flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-[11px] uppercase tracking-wider font-bold text-[#1a1a1a]">
                      Locate on Google Maps
                    </h4>
                    <p className="text-xs text-[#1a1a1a]/60">4.8★ Studio in Thrissur, Kerala</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#1a1a1a]/40 group-hover:text-[#1a1a1a] group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

            {/* Studio Details Card */}
            <div className="p-6 sm:p-8 bg-[#fdfbf7] border border-[#1a1a1a1a] space-y-6">
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1a1a1a]/60">
                  Physical Address
                </p>
                <p className="text-sm font-semibold text-[#1a1a1a]">
                  Leaves Architectural Studio
                </p>
                <p className="text-xs text-[#1a1a1a]/70 leading-relaxed font-light">
                  Near Swaraj Round / West Fort, Thrissur, Kerala 680004, India
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1a1a1a1a]">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1a1a1a]/60">
                    Working Hours
                  </p>
                  <p className="text-xs text-[#1a1a1a] font-medium">Mon – Sat</p>
                  <p className="text-xs text-[#1a1a1a]/60 font-light">9:30 AM – 6:30 PM</p>
                </div>

                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#1a1a1a]/60">
                    Studio Email
                  </p>
                  <a
                    href={`mailto:${STUDIO_EMAIL}`}
                    className="text-xs text-[#1a1a1a] hover:opacity-70 font-medium block truncate underline"
                  >
                    {STUDIO_EMAIL}
                  </a>
                  <p className="text-xs text-[#1a1a1a]/60 font-light">Principal Architect Inbox</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
