import { motion } from "motion/react";
import { Star, ArrowRight, Sparkles, MapPin, Calendar } from "lucide-react";
import { FloatingCloud, FloatingBalloon, FloatingStar, FloatingPaperPlane } from "./FloatingElements";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 sm:pb-24 overflow-hidden bg-gradient-to-b from-amber-50/70 via-rose-50/40 to-white flex items-center">
      
      {/* Interactive Floating Background Elements */}
      <FloatingCloud className="top-16 left-6 text-sky-200" />
      <FloatingCloud className="top-32 right-12 text-pink-200" />
      <FloatingBalloon color="coral" className="bottom-20 left-10" />
      <FloatingBalloon color="yellow" className="top-40 right-24" />
      <FloatingBalloon color="sky" className="bottom-1/3 right-12" />
      <FloatingStar color="yellow" className="top-24 left-1/3" />
      <FloatingStar color="pink" className="bottom-24 left-1/4" />
      <FloatingStar color="lavender" className="top-44 right-1/3" />
      <FloatingPaperPlane className="top-1/2 left-12" />

      {/* Hero Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Google Rating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full border border-rose-100 shadow-sm"
            >
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="font-display font-bold text-xs sm:text-sm text-brand-navy">
                4.8/5 <span className="text-gray-400 font-normal">(25 Google Reviews)</span>
              </span>
              <div className="w-2 h-2 rounded-full bg-brand-mint animate-ping" />
            </motion.div>

            {/* Playful Animated Headings */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-display font-extrabold text-4xl sm:text-5xl xl:text-6xl text-brand-navy leading-[1.1]"
              >
                Where Little Minds <br className="hidden sm:inline" />
                <span className="relative inline-block text-brand-coral">
                  Explore, Create,
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-brand-yellow" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0,5 Q50,10 100,5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span> <br className="sm:hidden" />
                Learn & Grow!
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="font-sans text-base sm:text-lg xl:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium"
              >
                Welcome to <strong className="text-brand-navy font-bold">Kids Haven Playgroup, Nursery and Activity Centre</strong>—a magical, safe, and nurturing wonderland in Sakchi, Jamshedpur designed for early learning and playful development.
              </motion.p>
            </div>

            {/* Premium CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => onNavigate("contact")}
                className="group relative w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-brand-coral to-brand-pink text-white font-display font-bold text-base shadow-lg shadow-rose-200 hover:shadow-xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Enquire for Admission</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => onNavigate("contact")}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-rose-50/50 text-brand-navy border-2 border-rose-100 hover:border-rose-200 font-display font-bold text-base shadow-sm hover:shadow-md transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5 text-brand-coral" />
                <span>Book a Visit</span>
              </button>
            </motion.div>

            {/* Quick trust notes */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="pt-2 flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-gray-500 font-semibold"
            >
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-brand-sky" />
                <span>Sakchi, Jamshedpur</span>
              </div>
              <div className="flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-brand-yellow animate-spin-slow" />
                <span>Nurturing and Joyful Environment</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Premium Playground Image Layout */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto max-w-[420px] lg:max-w-none"
            >
              {/* Main Decorative Card with Mask/Background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-sky/20 to-brand-pink/20 rounded-full blur-2xl transform scale-90 -z-10" />

              {/* Layout of images */}
              <div className="relative grid grid-cols-12 gap-4">
                
                {/* Big Image (Top Left) */}
                <div className="col-span-8 relative">
                  <div className="overflow-hidden rounded-3xl border-8 border-white shadow-xl rotate-[-2deg] transition-transform hover:rotate-0 duration-500">
                    <img
                      src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80"
                      alt="Children playing with toys at Kids Haven"
                      className="w-full h-56 sm:h-64 object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Floating badge inside */}
                  <div className="absolute -bottom-4 -left-4 bg-brand-yellow text-brand-navy p-3 rounded-2xl shadow-lg border-4 border-white font-display font-extrabold text-center text-sm rotate-[6deg] animate-float">
                    🎈 Playgroup
                  </div>
                </div>

                {/* Small Image (Top Right) */}
                <div className="col-span-4 self-end">
                  <div className="overflow-hidden rounded-2xl border-4 border-white shadow-lg rotate-[4deg] transition-transform hover:rotate-0 duration-500">
                    <img
                      src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=400&q=80"
                      alt="Outdoor child exploration"
                      className="w-full h-32 sm:h-36 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Bottom Left Image */}
                <div className="col-span-4">
                  <div className="overflow-hidden rounded-2xl border-4 border-white shadow-lg rotate-[-6deg] transition-transform hover:rotate-0 duration-500">
                    <img
                      src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=400&q=80"
                      alt="Creative art workshop"
                      className="w-full h-32 sm:h-36 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Bottom Right Image */}
                <div className="col-span-8 relative">
                  <div className="overflow-hidden rounded-3xl border-8 border-white shadow-xl rotate-[1deg] transition-transform hover:rotate-0 duration-500">
                    <img
                      src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80"
                      alt="Classroom learning and fun"
                      className="w-full h-44 sm:h-52 object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  {/* Floating badge inside */}
                  <div className="absolute -bottom-4 -right-2 bg-brand-mint text-white px-4 py-2 rounded-full shadow-lg border-2 border-white font-display font-extrabold text-xs rotate-[-3deg] animate-float-slow">
                    🎨 Nursery
                  </div>
                </div>

              </div>

            </motion.div>
          </div>

        </div>
      </div>

      {/* Decorative Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-16 w-full overflow-hidden leading-none z-10">
        <svg className="relative block w-full h-full fill-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,53.05,22,81.13,31.56,151.89,55.62,241.89,68.88,321.39,56.44Z" />
        </svg>
      </div>

    </section>
  );
}
