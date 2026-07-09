import { motion } from "motion/react";
import { Palette, Music, BookOpen, Sun, Sparkles, Grid, Award, Smile } from "lucide-react";
import { FloatingStar } from "./FloatingElements";

export default function Activities() {
  const activities = [
    {
      title: "Art & Craft",
      description: "Expressing emotion and learning geometry through paper, clay, and brushes.",
      icon: Palette,
      color: "from-rose-400 to-pink-500",
      shadow: "shadow-rose-100",
    },
    {
      title: "Music & Rhymes",
      description: "Nurturing voice, memory, rhythm, and cooperative singing in groups.",
      icon: Music,
      color: "from-amber-400 to-yellow-500",
      shadow: "shadow-amber-100",
    },
    {
      title: "Storytelling",
      description: "Igniting curiosity, attention, and visual memory through magical fables.",
      icon: BookOpen,
      color: "from-sky-400 to-blue-500",
      shadow: "shadow-sky-100",
    },
    {
      title: "Dance & Movement",
      description: "Encouraging full body balance, coordination, spatial awareness, and healthy fun.",
      icon: Smile, // Playful smile representing dance/movement
      color: "from-purple-400 to-indigo-500",
      shadow: "shadow-purple-100",
    },
    {
      title: "Creative Play",
      description: "Pretend-play toys that build confidence, social logic, and sharing.",
      icon: Sparkles,
      color: "from-pink-400 to-rose-500",
      shadow: "shadow-pink-100",
    },
    {
      title: "Puzzle Activities",
      description: "Enhancing pattern recognition, trial-and-error skills, and focus.",
      icon: Grid,
      color: "from-teal-400 to-emerald-500",
      shadow: "shadow-emerald-100",
    },
    {
      title: "Outdoor Fun",
      description: "Gentle sunshine play to build physical endurance and secure confidence.",
      icon: Sun,
      color: "from-orange-400 to-amber-500",
      shadow: "shadow-orange-100",
    },
    {
      title: "Learning Games",
      description: "Gamified educational steps that reward effort and foster logical reasoning.",
      icon: Award,
      color: "from-blue-400 to-indigo-500",
      shadow: "shadow-blue-100",
    },
  ];

  return (
    <section id="activities" className="relative py-20 sm:py-28 overflow-hidden bg-white">
      
      {/* Background decorations */}
      <FloatingStar color="yellow" className="top-12 left-10" />
      <FloatingStar color="lavender" className="bottom-12 right-12 animate-float" />
      <div className="absolute top-1/4 right-0 w-72 h-72 rounded-full bg-amber-100/20 blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 rounded-full bg-sky-100/20 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 bg-sky-50 text-brand-sky font-bold text-xs sm:text-sm tracking-wider uppercase rounded-full border border-sky-100">
            Interactive Experiences
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">
            Our Playful Activities & Experiences
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-500 font-medium">
            At Kids Haven, we design learning around joyful exploration. Every day is filled with rich activities that nurture childhood happiness.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((act, i) => {
            const Icon = act.icon;
            return (
              <motion.div
                key={act.title}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="flex flex-col p-6 rounded-3xl border border-gray-100 bg-white hover:border-rose-100/50 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden"
              >
                {/* Accent line */}
                <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${act.color}`} />

                {/* Icon inside colorful square */}
                <div className="mb-5 flex">
                  <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${act.color} text-white shadow-md ${act.shadow}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <h3 className="font-display font-extrabold text-lg text-brand-navy">
                    {act.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-semibold">
                    {act.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
