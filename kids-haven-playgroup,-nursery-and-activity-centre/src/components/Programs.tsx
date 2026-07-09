import React from "react";
import { motion } from "motion/react";
import { Baby, BookOpen, Palette, Music, Sparkles, Brain, Check } from "lucide-react";
import { FloatingBalloon } from "./FloatingElements";

// Helper custom toy brick icon because ToyBrick doesn't exist in all lucide versions
const ToyBrick = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="9" width="20" height="12" rx="2" />
    <path d="M6 9V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v4" />
    <path d="M14 9V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v4" />
  </svg>
);

interface ProgramsProps {
  onEnquire: () => void;
}

export default function Programs({ onEnquire }: ProgramsProps) {
  const programs = [
    {
      id: "playgroup",
      title: "Playgroup",
      description: "A joyful introduction to socialization, sensory play, language initiation, and friendly tactile exploration.",
      icon: Baby,
      color: "from-rose-50 to-pink-100 border-rose-100",
      iconColor: "bg-rose-100 text-brand-coral",
      tagColor: "bg-rose-500",
      features: ["Social development", "Sensory-rich play", "Language exploration"],
    },
    {
      id: "nursery",
      title: "Nursery",
      description: "Structured early learning laying the foundation for reading preparedness, fine motor skills, and self-esteem.",
      icon: BookOpen,
      color: "from-sky-50 to-blue-100 border-sky-100",
      iconColor: "bg-sky-100 text-brand-sky",
      tagColor: "bg-sky-500",
      features: ["Foundational reading", "Structured learning", "Cognitive skills"],
    },
    {
      id: "creative",
      title: "Creative Activities",
      description: "Encouraging out-of-the-box thinking through building blocks, clay sculpting, and creative play.",
      icon: ToyBrick, // Let's use Brain as a fallback or a custom brick look, wait we can import Sparkles/Brain
      iconFallback: Sparkles,
      color: "from-purple-50 to-indigo-100 border-purple-100",
      iconColor: "bg-purple-100 text-brand-lavender",
      tagColor: "bg-purple-500",
      features: ["Tactile clay molding", "Imagination builders", "Team bonding"],
    },
    {
      id: "early",
      title: "Early Learning",
      description: "Cultivating pre-math concepts, simple logic, basic patterns, and interactive educational puzzles.",
      icon: Brain,
      color: "from-amber-50 to-yellow-100 border-amber-100",
      iconColor: "bg-amber-100 text-brand-yellow",
      tagColor: "bg-amber-500",
      features: ["Logic puzzles", "Pre-math concepts", "Pattern sorting"],
    },
    {
      id: "art-craft",
      title: "Art & Craft",
      description: "Unlocking artistic potential through paper crafts, hand-painting, safe cutting, and visual coloring.",
      icon: Palette,
      color: "from-emerald-50 to-teal-100 border-emerald-100",
      iconColor: "bg-emerald-100 text-brand-mint",
      tagColor: "bg-emerald-500",
      features: ["Hand-eye coordination", "Color mixing exploration", "Origami crafts"],
    },
    {
      id: "music-rhymes",
      title: "Music & Rhymes",
      description: "Developing language pacing, basic rhythm, body movement, and auditory stimulation through song.",
      icon: Music,
      color: "from-pink-50 to-fuchsia-100 border-pink-100",
      iconColor: "bg-pink-100 text-brand-pink",
      tagColor: "bg-pink-500",
      features: ["Rhythm and movement", "Sing-along confidence", "Auditory matching"],
    },
  ];

  return (
    <section id="programs" className="relative py-20 sm:py-28 overflow-hidden bg-rose-50/10">
      
      {/* Decorative balloon and shapes */}
      <FloatingBalloon color="pink" className="top-24 left-10" />
      <FloatingBalloon color="sky" className="bottom-24 right-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-rose-100/10 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 bg-rose-100 text-brand-coral font-bold text-xs sm:text-sm tracking-wider uppercase rounded-full border border-rose-200">
            Nurturing Programs
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">
            Our Early Learning Pathways
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-500 font-medium">
            Explore our thoughtfully curated age-appropriate offerings tailored to nurture play, curiosity, and early learning.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((prog, i) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`flex flex-col p-8 rounded-3xl border bg-gradient-to-br ${prog.color} shadow-sm hover:shadow-xl transition-all duration-300 relative group`}
              >
                {/* Floating shine circle on hover */}
                <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-white/20 blur-xl group-hover:scale-150 transition-transform duration-500" />
                
                {/* Card Header with Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-4 rounded-2xl ${prog.iconColor} border border-white shadow-sm transition-transform group-hover:scale-110 group-hover:rotate-3 duration-300`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="w-3 h-3 rounded-full bg-white/60 animate-pulse" />
                </div>

                {/* Title and description */}
                <div className="space-y-3 mb-6 flex-grow">
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-brand-navy group-hover:text-brand-coral transition-colors">
                    {prog.title}
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-gray-600 leading-relaxed font-semibold">
                    {prog.description}
                  </p>
                </div>

                {/* Key Checklist Features */}
                <ul className="space-y-2 pt-4 border-t border-white/40 mb-6">
                  {prog.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-700">
                      <div className="p-0.5 rounded-full bg-white text-brand-navy shadow-sm">
                        <Check className="w-3 h-3 text-brand-mint stroke-[3]" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Action button */}
                <button
                  onClick={onEnquire}
                  className="w-full py-3 rounded-2xl bg-white/90 hover:bg-white text-brand-navy hover:text-brand-coral font-display font-bold text-sm border border-white/60 transition-all shadow-sm flex items-center justify-center gap-1.5"
                >
                  <span>Enquire details</span>
                  <Sparkles className="w-4 h-4 text-brand-yellow animate-spin-slow" />
                </button>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
