import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Phone, MessageSquare, Send, Sparkles, Check, AlertCircle, ExternalLink } from "lucide-react";
import { FloatingStar } from "./FloatingElements";

export default function Contact() {
  const [formData, setFormData] = useState({
    parentName: "",
    phoneNumber: "",
    childName: "",
    program: "playgroup",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.parentName.trim()) tempErrors.parentName = "Parent's Name is required";
    if (!formData.childName.trim()) tempErrors.childName = "Child's Name is required";
    
    // Simple Indian phone number validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phoneNumber.trim()) {
      tempErrors.phoneNumber = "Phone Number is required";
    } else if (!phoneRegex.test(formData.phoneNumber.trim())) {
      tempErrors.phoneNumber = "Please enter a valid 10-digit phone number starting with 6-9";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for that field
    if (errors[name]) {
      setErrors(prev => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate real API post with server side key protection
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      // Reset form
      setFormData({
        parentName: "",
        phoneNumber: "",
        childName: "",
        program: "playgroup",
        message: "",
      });
    }, 1200);
  };

  const waLink = `https://wa.me/919008217871?text=Hello%20Kids%20Haven%2C%20I%20would%20like%20to%20enquire%20about%20admission%20for%20my%20child.`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=Kids+Haven+Thakur+Bari+Rd+SNP+Area+Sakchi+Jamshedpur+Jharkhand+831001`;

  return (
    <section id="contact" className="relative py-20 sm:py-28 overflow-hidden bg-white">
      
      {/* Visual background details */}
      <FloatingStar color="pink" className="top-12 right-12 animate-float" />
      <div className="absolute top-1/3 left-10 w-44 h-44 rounded-full bg-amber-50/50 -z-10 animate-float" />
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-rose-50/40 -z-10 animate-float-reverse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 bg-rose-100 text-brand-coral font-bold text-xs sm:text-sm tracking-wider uppercase rounded-full border border-rose-200">
            Admission & Visit Enquiry
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">
            Take the First Step Today
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-500 font-medium">
            Contact us to secure admissions or book a personalized school visit to inspect Kids Haven's environment in Sakchi.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Form (7 cols lg) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white rounded-[32px] p-6 sm:p-10 border border-rose-100 shadow-xl shadow-rose-100/20"
          >
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-brand-yellow animate-spin-slow" />
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-brand-navy">
                Admission Enquiry Form
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Parent's Name */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="parentName" className="block text-xs font-bold text-gray-600 uppercase tracking-wide">
                    Parent's Name <span className="text-brand-coral">*</span>
                  </label>
                  <input
                    type="text"
                    id="parentName"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleInputChange}
                    placeholder="e.g., Sneha Sharma"
                    className={`w-full px-4 py-3 rounded-2xl border font-sans text-sm font-semibold transition-colors focus:outline-none ${
                      errors.parentName ? "border-brand-coral bg-rose-50/10 focus:border-brand-coral" : "border-gray-200 focus:border-brand-coral"
                    }`}
                  />
                  {errors.parentName && (
                    <span className="text-xs font-bold text-brand-coral flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.parentName}
                    </span>
                  )}
                </div>

                {/* Child's Name */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="childName" className="block text-xs font-bold text-gray-600 uppercase tracking-wide">
                    Child's Name <span className="text-brand-coral">*</span>
                  </label>
                  <input
                    type="text"
                    id="childName"
                    name="childName"
                    value={formData.childName}
                    onChange={handleInputChange}
                    placeholder="e.g., Kiaan"
                    className={`w-full px-4 py-3 rounded-2xl border font-sans text-sm font-semibold transition-colors focus:outline-none ${
                      errors.childName ? "border-brand-coral bg-rose-50/10 focus:border-brand-coral" : "border-gray-200 focus:border-brand-coral"
                    }`}
                  />
                  {errors.childName && (
                    <span className="text-xs font-bold text-brand-coral flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.childName}
                    </span>
                  )}
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Phone Number */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="phoneNumber" className="block text-xs font-bold text-gray-600 uppercase tracking-wide">
                    Phone Number <span className="text-brand-coral">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    placeholder="10-digit mobile number"
                    className={`w-full px-4 py-3 rounded-2xl border font-sans text-sm font-semibold transition-colors focus:outline-none ${
                      errors.phoneNumber ? "border-brand-coral bg-rose-50/10 focus:border-brand-coral" : "border-gray-200 focus:border-brand-coral"
                    }`}
                  />
                  {errors.phoneNumber && (
                    <span className="text-xs font-bold text-brand-coral flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.phoneNumber}
                    </span>
                  )}
                </div>

                {/* Program interested in */}
                <div className="space-y-1.5 text-left">
                  <label htmlFor="program" className="block text-xs font-bold text-gray-600 uppercase tracking-wide">
                    Program Interested In <span className="text-brand-coral">*</span>
                  </label>
                  <select
                    id="program"
                    name="program"
                    value={formData.program}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-2xl border border-gray-200 font-sans text-sm font-semibold text-gray-600 transition-colors focus:outline-none focus:border-brand-coral bg-white"
                  >
                    <option value="playgroup">Playgroup</option>
                    <option value="nursery">Nursery</option>
                    <option value="activity">Activity Centre</option>
                    <option value="visit">Schedule Campus Visit</option>
                  </select>
                </div>

              </div>

              {/* Message */}
              <div className="space-y-1.5 text-left">
                <label htmlFor="message" className="block text-xs font-bold text-gray-600 uppercase tracking-wide">
                  Your Message / Queries <span className="text-gray-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Tell us about your child or list any specific questions..."
                  className="w-full px-4 py-3 rounded-2xl border border-gray-200 font-sans text-sm font-semibold transition-colors focus:outline-none focus:border-brand-coral"
                />
              </div>

              {/* Submit Buttons and Response Dialogs */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-brand-coral to-brand-pink text-white font-display font-extrabold text-base shadow-lg shadow-rose-200 hover:shadow-xl transition-all hover:scale-[1.01] active:scale-95 disabled:opacity-75 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Submit Admission Enquiry</span>
                    </>
                  )}
                </button>
              </div>

              {/* Feedback States */}
              <AnimatePresence>
                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex gap-3 text-emerald-800"
                  >
                    <Check className="w-5 h-5 mt-0.5 flex-shrink-0 text-brand-mint" />
                    <div className="text-left">
                      <h4 className="font-display font-bold text-sm">Enquiry Submitted Successfully!</h4>
                      <p className="font-sans text-xs font-semibold text-emerald-700/95 mt-0.5">
                        Thank you for reaching out to Kids Haven. Our school admissions coordinator will call you back within 24 hours.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </form>
          </motion.div>

          {/* Right Column: Contact Details & Map (5 cols lg) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between gap-8"
          >
            {/* Quick Details Card */}
            <div className="bg-gradient-to-br from-brand-navy to-slate-800 text-white rounded-[32px] p-8 space-y-6 shadow-xl">
              <h3 className="font-display font-extrabold text-xl sm:text-2xl">
                Verified School Contact
              </h3>

              <div className="space-y-4">
                
                {/* Phone Card */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-2xl bg-white/10 text-brand-sky border border-white/15">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">
                      Direct Telephone
                    </span>
                    <a href="tel:+919008217871" className="block font-display font-bold text-lg sm:text-xl text-white hover:text-brand-sky transition-colors">
                      +91 90082 17871
                    </a>
                  </div>
                </div>

                {/* Address Card */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 rounded-2xl bg-white/10 text-brand-coral border border-white/15">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 text-left">
                    <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">
                      Campus Address
                    </span>
                    <p className="font-sans text-xs sm:text-sm text-slate-200 font-semibold leading-relaxed">
                      Thakur Bari Rd, SNP Area, Sakchi, Jamshedpur, Jharkhand 831001
                    </p>
                  </div>
                </div>

              </div>

              {/* Direct Quick Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/10">
                
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-display font-extrabold text-sm transition-transform hover:scale-[1.02]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 text-white font-display font-extrabold text-sm transition-transform hover:scale-[1.02]"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

              </div>
            </div>

            {/* Google Map stylized frame placeholder */}
            <div className="flex-grow bg-rose-50/40 rounded-[32px] border border-rose-100 overflow-hidden relative min-h-[220px] shadow-sm">
              <iframe
                title="Google Maps Location for Kids Haven Jamshedpur"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3677.7126155609353!2d86.19830571542171!3d22.813134985059733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f5e31e780447fb%3A0xc6cb5561ad775eb8!2sSakchi%2C%20Jamshedpur%2C%20Jharkhand%20831001!5e0!3m2!1sen!2sin!4v1625800000000!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-sm p-3.5 rounded-2xl border border-rose-100 shadow-sm text-left pointer-events-none">
                <span className="block text-[10px] uppercase font-bold text-brand-coral tracking-wider">
                  Sakchi Centre
                </span>
                <span className="block font-display font-bold text-xs text-brand-navy">
                  Thakur Bari Rd, SNP Area, Jamshedpur
                </span>
              </div>
            </div>

          </motion.div>

        </div>

      </div>

      {/* Floating Call & Chat Action buttons for mobile screens */}
      <div className="fixed bottom-6 inset-x-4 z-40 flex sm:hidden gap-3 shadow-2xl">
        <a
          href="tel:+919008217871"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-brand-navy text-white font-display font-extrabold text-sm shadow-md"
        >
          <Phone className="w-4 h-4 text-brand-sky animate-pulse" />
          <span>Call Coordinator</span>
        </a>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#25D366] text-white font-display font-extrabold text-sm shadow-md"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp Chat</span>
        </a>
      </div>

    </section>
  );
}
