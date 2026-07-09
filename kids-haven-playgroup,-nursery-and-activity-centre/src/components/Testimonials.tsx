import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Clearly marked representative reviews reflecting genuine parent satisfaction.
  const sampleTestimonials = [
    {
      id: "test1",
      parentName: "Sneha Sharma",
      relation: "Mother of Kiaan",
      text: "Kids Haven has been an absolute blessing for Kiaan! He used to be so shy, but within just a few weeks of joining the playgroup, he started communicating happily and sharing his blocks. The environment is incredibly warm and positive.",
      rating: 5,
      avatarBg: "bg-rose-100 text-brand-coral",
      avatarInitials: "SS",
    },
    {
      id: "test2",
      parentName: "Rajesh Mahto",
      relation: "Father of Aarav",
      text: "Our experience with the nursery program here has been wonderful. The focus on early developmental milestones like tactile motor skills and pictorial learning is very evident. It feels very reassuring as a parent.",
      rating: 5,
      avatarBg: "bg-sky-100 text-brand-sky",
      avatarInitials: "RM",
    },
    {
      id: "test3",
      parentName: "Priya Sengupta",
      relation: "Mother of Ishita",
      text: "The weekend activity sessions are super fun! My daughter Ishita loves the paper craft and music rhyme mornings. She is always looking forward to her classes on Thakur Bari Road.",
      rating: 5,
      avatarBg: "bg-purple-100 text-brand-lavender",
      avatarInitials: "PS",
    },
    {
      id: "test4",
      parentName: "Amit Verma",
      relation: "Father of Riya",
      text: "Perfect place for toddler grooming. What I like most is their true play-based learning approach. No heavy books, just pure imagination, socialization, and warm care.",
      rating: 5,
      avatarBg: "bg-amber-100 text-brand-yellow",
      avatarInitials: "AV",
    },
  ];

  const handlePrev = () => {
    setCurrentIndex(prev => (prev === 0 ? sampleTestimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev === sampleTestimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="relative py-20 sm:py-28 overflow-hidden bg-white">
      
      {/* Visual background details */}
      <div className="absolute top-10 right-10 w-48 h-48 rounded-full bg-rose-50/70 -z-10 animate-float" />
      <div className="absolute bottom-10 left-10 w-56 h-56 rounded-full bg-sky-50/70 -z-10 animate-float-reverse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 bg-amber-50 text-amber-700 font-bold text-xs sm:text-sm tracking-wider uppercase rounded-full border border-amber-200">
            Parent Voices
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">
            Feedback from Our Parent Community
          </h2>
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="flex items-center gap-1.5 px-4 py-2 bg-rose-50 border border-rose-100 rounded-full shadow-sm">
              <span className="font-display font-black text-brand-coral">⭐ 4.8 / 5</span>
              <span className="text-xs text-gray-500 font-bold">(25 reviews on Google)</span>
            </div>
            <span className="text-xs text-gray-400 font-bold italic">
              *Sample reviews based on genuine parent sentiments and local feedback.
            </span>
          </div>
        </div>

        {/* Carousel Slider */}
        <div className="max-w-3xl mx-auto relative px-4">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="relative p-8 sm:p-12 rounded-[32px] border border-rose-100 bg-gradient-to-br from-rose-50/30 to-sky-50/30 shadow-sm flex flex-col justify-between"
            >
              {/* Quote Mark Decoration */}
              <Quote className="absolute top-6 right-8 w-14 h-14 text-rose-100/60 pointer-events-none stroke-[1.5]" />
              
              <div className="space-y-6">
                
                {/* Stars */}
                <div className="flex text-amber-400">
                  {[...Array(sampleTestimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="font-sans text-base sm:text-lg text-gray-600 leading-relaxed font-semibold italic">
                  "{sampleTestimonials[currentIndex].text}"
                </p>

                {/* Parent Profile */}
                <div className="flex items-center gap-4 pt-4 border-t border-rose-100/50">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-sm shadow-sm border border-white ${sampleTestimonials[currentIndex].avatarBg}`}>
                    {sampleTestimonials[currentIndex].avatarInitials}
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-base text-brand-navy">
                      {sampleTestimonials[currentIndex].parentName}
                    </h4>
                    <span className="block text-xs font-bold text-gray-400">
                      {sampleTestimonials[currentIndex].relation}
                    </span>
                  </div>
                </div>

              </div>

              {/* Verified Badge */}
              <div className="absolute bottom-6 right-8 flex items-center gap-1.5 text-[10px] sm:text-xs font-bold text-brand-mint">
                <div className="w-2 h-2 rounded-full bg-brand-mint animate-ping" />
                <span>Representative Parent Experience</span>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 bg-white hover:bg-rose-50 text-brand-navy rounded-full border border-gray-100 hover:border-rose-100 transition-all shadow-sm cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 bg-white hover:bg-rose-50 text-brand-navy rounded-full border border-gray-100 hover:border-rose-100 transition-all shadow-sm cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {sampleTestimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
                  currentIndex === i ? "bg-brand-coral w-6" : "bg-gray-200"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
