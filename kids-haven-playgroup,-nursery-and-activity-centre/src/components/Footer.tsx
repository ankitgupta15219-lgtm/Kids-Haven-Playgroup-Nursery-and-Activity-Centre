import { motion } from "motion/react";
import { Baby, Phone, MapPin, CheckCircle } from "lucide-react";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", id: "home" },
    { label: "About School", id: "about" },
    { label: "Our Programs", id: "programs" },
    { label: "Interactive Play", id: "activities" },
    { label: "Journey Map", id: "journey" },
  ];

  const secondaryLinks = [
    { label: "Gallery Moments", id: "gallery" },
    { label: "Parent Reviews", id: "reviews" },
    { label: "Frequently Asked", id: "faq" },
    { label: "Contact Us", id: "contact" },
  ];

  return (
    <footer className="bg-gradient-to-b from-white to-rose-50/50 border-t border-rose-100 pt-16 pb-24 sm:pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-rose-100/60">
          
          {/* Brand Col (4 cols) */}
          <div className="md:col-span-4 space-y-4 text-left">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate("home")}>
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-brand-coral to-brand-pink text-white shadow-sm">
                <Baby className="w-5.5 h-5.5" />
              </div>
              <div className="leading-none">
                <span className="block font-display font-bold text-xl text-brand-navy">
                  Kids <span className="text-brand-coral">Haven</span>
                </span>
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                  Playgroup & Activity Centre
                </span>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
              Kids Haven is a premium early childhood learning centre in Sakchi, Jamshedpur. We design playful, tactile growth pathways that respect child imagination and developmental milestones.
            </p>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="md:col-span-2 space-y-4 text-left">
            <h4 className="font-display font-bold text-sm text-brand-navy uppercase tracking-wider">
              Explore Us
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="font-sans text-xs sm:text-sm text-gray-500 font-semibold hover:text-brand-coral transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links (2 cols) */}
          <div className="md:col-span-2 space-y-4 text-left">
            <h4 className="font-display font-bold text-sm text-brand-navy uppercase tracking-wider">
              Admission Hub
            </h4>
            <ul className="space-y-2.5">
              {secondaryLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="font-sans text-xs sm:text-sm text-gray-500 font-semibold hover:text-brand-coral transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details (4 cols) */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="font-display font-bold text-sm text-brand-navy uppercase tracking-wider">
              Sakchi Campus
            </h4>
            <ul className="space-y-3 font-sans text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-coral flex-shrink-0 mt-0.5" />
                <span>Thakur Bari Rd, SNP Area, Sakchi, Jamshedpur, Jharkhand 831001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-sky flex-shrink-0" />
                <a href="tel:+919008217871" className="hover:text-brand-coral transition-colors">
                  90082 17871
                </a>
              </li>
              <li className="flex items-center gap-2 text-brand-mint text-xs">
                <CheckCircle className="w-4 h-4 flex-shrink-0" />
                <span>Google Verified Business Location</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Row Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <span className="font-sans text-xs text-gray-400 font-bold">
            &copy; {currentYear} Kids Haven Playgroup, Nursery and Activity Centre. All rights reserved.
          </span>
          <span className="font-sans text-[10px] text-gray-400 font-bold uppercase tracking-wider">
            Sakchi, Jamshedpur, Jharkhand
          </span>
        </div>

      </div>
    </footer>
  );
}
