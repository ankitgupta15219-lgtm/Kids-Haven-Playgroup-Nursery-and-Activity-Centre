import { motion } from "motion/react";
import { Send, Phone, Calendar, Sparkles, CheckCircle } from "lucide-react";
import { FloatingStar } from "./FloatingElements";

export default function AdmissionJourney() {
  const steps = [
    {
      step: 1,
      title: "Send an Enquiry",
      description: "Fill out our quick online form or call us directly with your toddler's details.",
      icon: Send,
      color: "bg-rose-100 text-brand-coral border-rose-200",
      numBg: "bg-brand-coral",
    },
    {
      step: 2,
      title: "Speak With the School",
      description: "Our core counselor will call you to discuss your preferences, queries, and programs.",
      icon: Phone,
      color: "bg-sky-100 text-brand-sky border-sky-200",
      numBg: "bg-brand-sky",
    },
    {
      step: 3,
      title: "Schedule a Visit",
      description: "Book an eye-opening school visit to inspect classrooms, active spaces, and toys in Sakchi.",
      icon: Calendar,
      color: "bg-amber-100 text-brand-yellow border-amber-200",
      numBg: "bg-brand-yellow",
    },
    {
      step: 4,
      title: "Explore the Programs",
      description: "Determine the best fit program (Playgroup, Nursery, or Activity Centre) for your child's milestones.",
      icon: Sparkles,
      color: "bg-purple-100 text-brand-lavender border-purple-200",
      numBg: "bg-brand-lavender",
    },
    {
      step: 5,
      title: "Complete Admission",
      description: "Provide essential details, secure registration, and welcome your child to their second home!",
      icon: CheckCircle,
      color: "bg-emerald-100 text-brand-mint border-emerald-200",
      numBg: "bg-brand-mint",
    },
  ];

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-rose-50/10">
      
      {/* Background decorations */}
      <div className="absolute top-10 right-10 w-44 h-44 rounded-full bg-rose-100/20 blur-2xl" />
      <div className="absolute bottom-10 left-10 w-44 h-44 rounded-full bg-sky-100/20 blur-2xl" />
      <FloatingStar color="yellow" className="top-12 left-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 bg-rose-100 text-brand-coral font-bold text-xs sm:text-sm tracking-wider uppercase rounded-full border border-rose-200">
            Joining Kids Haven
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">
            Simple Parent Admission Journey
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-500 font-medium">
            Getting your little one started at Kids Haven Sakchi is a gentle, straightforward process. We are here to guide you at every step.
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative">
          
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1.5 bg-rose-100 hidden xl:block -translate-y-1/2 -z-10" />

          {/* Grid of timeline cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-8 relative z-10">
            {steps.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="relative group bg-white rounded-3xl p-6 border border-gray-100 hover:border-rose-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  
                  {/* Step Badge */}
                  <div className="flex justify-between items-center mb-6">
                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${item.numBg} text-white font-display font-black text-sm`}>
                      {item.step}
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                      Step {item.step}
                    </span>
                  </div>

                  {/* Icon Panel */}
                  <div className="mb-4">
                    <div className={`inline-flex p-3.5 rounded-2xl border ${item.color} shadow-sm group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Content copy */}
                  <div className="space-y-2 mt-2">
                    <h3 className="font-display font-bold text-base sm:text-lg text-brand-navy group-hover:text-brand-coral transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
                      {item.description}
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
