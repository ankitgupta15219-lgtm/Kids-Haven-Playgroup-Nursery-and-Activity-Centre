import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Baby, Sparkles, AlertCircle } from "lucide-react";

// Components
import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustProof from "./components/TrustProof";
import About from "./components/About";
import Programs from "./components/Programs";
import Activities from "./components/Activities";
import WhyChooseUs from "./components/WhyChooseUs";
import LearningJourney from "./components/LearningJourney";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import AdmissionJourney from "./components/AdmissionJourney";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { BackgroundBlobs } from "./components/FloatingElements";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  // Simulate premium page loading animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Track scroll progress and active section
  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(window.scrollY / totalHeight);
      }

      // Check which section is currently active in the viewport
      const sections = [
        "home",
        "about",
        "programs",
        "activities",
        "why-us",
        "journey",
        "gallery",
        "reviews",
        "faq",
        "contact",
      ];

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the top of the section is near the middle of the screen
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          /* Premium Page-Loading Screen */
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-brand-cream flex flex-col items-center justify-center gap-6 overflow-hidden select-none"
          >
            {/* Background floating accents inside loader */}
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-rose-200/40 blur-2xl animate-float" />
            <div className="absolute bottom-10 right-10 w-44 h-44 rounded-full bg-sky-200/40 blur-2xl animate-float-reverse" />
            
            <div className="relative">
              <motion.div
                initial={{ scale: 0.8, rotate: -10 }}
                animate={{ scale: [0.8, 1.1, 1], rotate: [0, 10, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
                className="w-20 h-20 rounded-full bg-gradient-to-tr from-brand-coral to-brand-pink text-white flex items-center justify-center shadow-lg shadow-rose-200 border-4 border-white"
              >
                <Baby className="w-10 h-10" />
              </motion.div>
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-brand-yellow animate-bounce" />
            </div>

            <div className="text-center space-y-1 z-10">
              <h2 className="font-display font-black text-3xl text-brand-navy tracking-tight">
                Kids <span className="text-brand-coral">Haven</span>
              </h2>
              <p className="font-sans text-[11px] font-bold tracking-widest uppercase text-gray-400">
                Playgroup, Nursery & Activity Centre
              </p>
            </div>

            {/* Simulated loading bar */}
            <div className="w-44 h-1.5 bg-rose-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-brand-coral to-brand-pink"
              />
            </div>
          </motion.div>
        ) : (
          /* Main Application Content */
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="min-h-screen bg-white text-gray-800 font-sans antialiased relative"
          >
            {/* Scroll Progress Bar (Sticky Top) */}
            <div className="fixed top-0 left-0 right-0 h-1.5 z-55 pointer-events-none">
              <div
                className="h-full bg-gradient-to-r from-brand-coral via-brand-yellow to-brand-sky transition-all duration-75"
                style={{ width: `${scrollProgress * 100}%` }}
              />
            </div>

            {/* Global floating colorful ambient blobs */}
            <BackgroundBlobs />

            {/* Header / Nav */}
            <Header onNavigate={handleNavigate} activeSection={activeSection} />

            {/* Content Sections */}
            <main>
              {/* 1. Hero Section */}
              <Hero onNavigate={handleNavigate} />

              {/* 2. Trust & Social Proof Section */}
              <TrustProof />

              {/* 3. About Kids Haven Section */}
              <About />

              {/* 4. Programs Section */}
              <Programs onEnquire={() => handleNavigate("contact")} />

              {/* 5. Activities & Experiences */}
              <Activities />

              {/* 6. Why Parents Choose Us */}
              <WhyChooseUs />

              {/* 7. Learning Journey Map */}
              <LearningJourney />

              {/* 8. Gallery Section with Interactive Lightbox */}
              <Gallery />

              {/* 9. Testimonials & Google Ratings */}
              <Testimonials />

              {/* 10. Admission Steps Process */}
              <AdmissionJourney />

              {/* 11. FAQ Accordions */}
              <FAQ />

              {/* 12. Contact Form, map frame, & mobile actions */}
              <Contact />
            </main>

            {/* Footer */}
            <Footer onNavigate={handleNavigate} />

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
