import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Baby, Sparkles, Phone } from "lucide-react";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onNavigate, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Programs", id: "programs" },
    { label: "Activities", id: "activities" },
    { label: "Why Us", id: "why-us" },
    { label: "Journey", id: "journey" },
    { label: "Gallery", id: "gallery" },
    { label: "Reviews", id: "reviews" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contact" },
  ];

  const handleItemClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md shadow-md py-3 border-b border-rose-100"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div 
              onClick={() => handleItemClick("home")}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <div className="relative flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-tr from-brand-coral to-brand-pink text-white shadow-md shadow-rose-200 transition-transform group-hover:scale-110">
                <Baby className="w-6 h-6 animate-pulse-subtle" />
                <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-brand-yellow animate-bounce" />
              </div>
              <div className="leading-tight">
                <span className="block font-display font-bold text-lg sm:text-2xl text-brand-navy tracking-tight">
                  Kids <span className="text-brand-coral">Haven</span>
                </span>
                <span className="block font-sans text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-gray-500">
                  Playgroup & Activity Centre
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`relative px-3 py-2 text-sm font-bold tracking-wide rounded-full transition-colors ${
                      isActive
                        ? "text-brand-coral bg-rose-50/70"
                        : "text-brand-navy/80 hover:text-brand-coral hover:bg-rose-50/30"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-3 right-3 h-[2px] bg-brand-coral rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Enquire Now CTA & Phone (Desktop) */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="tel:+919008217871"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-brand-navy font-bold text-sm transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-brand-mint animate-pulse" />
                <span>90082 17871</span>
              </a>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleItemClick("contact")}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-brand-coral to-brand-pink text-white font-display font-bold text-sm shadow-md shadow-rose-200 hover:shadow-lg transition-all"
              >
                Enquire Now
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full lg:hidden text-brand-navy hover:bg-gray-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[68px] z-45 bg-white/95 backdrop-blur-lg shadow-xl border-b border-rose-100 lg:hidden max-h-[calc(100vh-68px)] overflow-y-auto"
          >
            <div className="px-4 py-6 space-y-2">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`block w-full text-left px-4 py-3 rounded-xl font-display font-bold text-base transition-all ${
                      isActive
                        ? "bg-rose-500 text-white"
                        : "text-brand-navy hover:bg-rose-50"
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}
              <div className="pt-4 border-t border-rose-100 flex flex-col gap-3">
                <a
                  href="tel:+919008217871"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-brand-navy font-bold"
                >
                  <Phone className="w-4 h-4 text-brand-mint" />
                  <span>Call 90082 17871</span>
                </a>
                <button
                  onClick={() => handleItemClick("contact")}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-coral to-brand-pink text-white font-display font-bold text-center shadow-md"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
