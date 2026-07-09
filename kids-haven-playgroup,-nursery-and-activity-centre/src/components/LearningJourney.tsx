import { motion } from "motion/react";
import { Compass, Smile, Sparkles, Palette, Lightbulb, TrendingUp } from "lucide-react";
import { FloatingStar } from "./FloatingElements";

export default function LearningJourney() {
  const steps = [
    {
      step: 1,
      title: "Explore",
      description: "Stepping into a safe classroom filled with colors, shapes, and early tactile tools.",
      icon: Compass,
      color: "bg-sky-500 border-sky-200 text-sky-500",
      lightBg: "bg-sky-50",
      textColor: "text-sky-600",
    },
    {
      step: 2,
      title: "Play",
      description: "Sharing blocks, running, and socializing, building the foundation of true emotional logic.",
      icon: Smile,
      color: "bg-amber-500 border-amber-200 text-amber-500",
      lightBg: "bg-amber-50",
      textColor: "text-amber-600",
    },
    {
      step: 3,
      title: "Imagine",
      description: "Flying through books, pretend roleplay, and puppet storytelling that ignites deep creative thinking.",
      icon: Sparkles,
      color: "bg-rose-500 border-rose-200 text-rose-500",
      lightBg: "bg-rose-50",
      textColor: "text-rose-600",
    },
    {
      step: 4,
      title: "Create",
      description: "Splashing finger-paints, working safe clay, and designing colorful paper collages.",
      icon: Palette,
      color: "bg-emerald-500 border-emerald-200 text-emerald-500",
      lightBg: "bg-emerald-50",
      textColor: "text-emerald-600",
    },
    {
      step: 5,
      title: "Discover",
      description: "Cracking pattern structures, puzzle-solving, and enjoying games that sharpen critical thinking.",
      icon: Lightbulb,
      color: "bg-purple-500 border-purple-200 text-purple-500",
      lightBg: "bg-purple-50",
      textColor: "text-purple-600",
    },
    {
      step: 6,
      title: "Grow",
      description: "Stepping forward into formal schooling with high confidence, curiosity, and warmth.",
      icon: TrendingUp,
      color: "bg-pink-500 border-pink-200 text-pink-500",
      lightBg: "bg-pink-50",
      textColor: "text-pink-600",
    },
  ];

  return (
    <section id="journey" className="relative py-20 sm:py-28 overflow-hidden bg-white">
      
      {/* Decorative stars and subtle circles */}
      <FloatingStar color="pink" className="top-10 left-12" />
      <FloatingStar color="yellow" className="bottom-10 right-12 animate-float-reverse" />
      <div className="absolute top-1/2 left-10 w-44 h-44 rounded-full bg-sky-50 -z-10 animate-float" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="px-3 py-1 bg-purple-50 text-brand-lavender font-bold text-xs sm:text-sm tracking-wider uppercase rounded-full border border-purple-100">
            Our Children's Growth Way
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">
            The Magical Learning Journey
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-500 font-medium">
            At Kids Haven, we guide toddlers through a structured progression that honors their organic paste of learning and discovery.
          </p>
        </div>

        {/* Visual Pathways timeline */}
        <div className="relative">
          
          {/* Timeline center line for desktop */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-dashed bg-rose-100 hidden lg:block -translate-y-1/2 -z-10" />
          
          {/* Timeline center line for mobile */}
          <div className="absolute top-0 bottom-0 left-6 w-1 bg-dashed bg-rose-100 lg:hidden -z-10" />

          {/* Grid of Steps */}
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 lg:gap-4 relative z-10">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative pl-14 lg:pl-0 lg:text-center flex flex-col items-start lg:items-center group"
                >
                  
                  {/* Step Station Number Node */}
                  <div className="absolute left-0 lg:left-auto lg:relative lg:mb-6 z-20">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-12 h-12 rounded-full border-4 border-white ${step.color.split(" ")[0]} text-white shadow-md flex items-center justify-center font-display font-black text-lg transition-transform`}
                    >
                      {step.step}
                    </motion.div>
                  </div>

                  {/* Visual Connector Ring */}
                  <div className={`hidden lg:block absolute top-[22px] w-6 h-6 rounded-full border-4 border-white ${step.color.split(" ")[0]} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -z-10`} />

                  {/* Main Step content card */}
                  <div className={`p-6 rounded-3xl border border-gray-100 bg-white hover:border-rose-100 shadow-sm hover:shadow-md transition-all duration-300 w-full`}>
                    
                    {/* Icon container */}
                    <div className="flex lg:justify-center mb-4">
                      <div className={`p-3 rounded-2xl ${step.lightBg} ${step.textColor} border border-white shadow-sm transition-transform group-hover:scale-110`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-lg text-brand-navy mb-2 group-hover:text-brand-coral transition-colors">
                      {step.title}
                    </h3>
                    
                    <p className="font-sans text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
                      {step.description}
                    </p>

                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
