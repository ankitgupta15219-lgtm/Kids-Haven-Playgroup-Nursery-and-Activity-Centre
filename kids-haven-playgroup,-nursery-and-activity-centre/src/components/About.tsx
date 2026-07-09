import { motion } from "motion/react";
import { Sparkles, Heart, Smile, BookOpen, ToyBrick } from "lucide-react";
import { FloatingStar } from "./FloatingElements";

export default function About() {
  const pillars = [
    {
      title: "Learning Through Play",
      description: "We believe children learn best when they are actively exploring, building, and having fun.",
      icon: ToyBrick,
      color: "bg-amber-100 text-brand-yellow",
    },
    {
      title: "Nurturing Care & Safety",
      description: "Our centre offers a warm, safe, and positive environment where children feel secure and loved.",
      icon: Heart,
      color: "bg-rose-100 text-brand-coral",
    },
    {
      title: "Confidence & Socialization",
      description: "Children develop vital emotional, sharing, and conversation skills that foster lifetime self-esteem.",
      icon: Smile,
      color: "bg-sky-100 text-brand-sky",
    },
    {
      title: "Creative Exploration",
      description: "From painting to storytelling, we unlock each child's inner imagination and creative thinking.",
      icon: BookOpen,
      color: "bg-purple-100 text-brand-lavender",
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28 overflow-hidden bg-white">
      
      {/* Decorative shapes */}
      <div className="absolute top-10 right-10 w-44 h-44 rounded-full bg-amber-50/70 -z-10 animate-float" />
      <div className="absolute bottom-10 left-10 w-56 h-56 rounded-full bg-rose-50/70 -z-10 animate-float-reverse" />
      <FloatingStar color="yellow" className="top-1/4 left-12" />
      <FloatingStar color="pink" className="bottom-1/3 right-12" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Editorial Asymmetrical Image Layout */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[400px] lg:max-w-none">
              
              {/* Back Decorative Frame */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-brand-yellow to-brand-coral opacity-10 rounded-[60px] blur-xl" />

              {/* Stacked Images */}
              <div className="relative z-10 space-y-6">
                
                {/* Image 1 (Large with playful custom mask) */}
                <motion.div
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7 }}
                  className="overflow-hidden rounded-tl-[100px] rounded-br-[100px] rounded-tr-3xl rounded-bl-3xl border-8 border-white shadow-2xl"
                >
                  <img
                    src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=600&q=80"
                    alt="Happy toddlers sharing and learning at Kids Haven"
                    className="w-full h-72 sm:h-80 object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>

                {/* Image 2 (Overlapping smaller image) */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="absolute -bottom-10 -right-6 w-1/2 overflow-hidden rounded-tr-[50px] rounded-bl-[50px] rounded-tl-2xl rounded-br-2xl border-4 border-white shadow-xl hidden sm:block rotate-[5deg] hover:rotate-0 transition-transform duration-300"
                >
                  <img
                    src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=400&q=80"
                    alt="Creative painting activity"
                    className="w-full h-40 object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>

              </div>

            </div>
          </div>

          {/* Right Side: Copy & Columns */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="px-3 py-1 bg-amber-100 text-amber-700 font-bold text-xs sm:text-sm tracking-wider uppercase rounded-full border border-amber-200">
                A Second Home for Your Child
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-navy leading-tight">
                About Our <span className="text-brand-coral">Nurturing Learning Space</span>
              </h2>
              <p className="font-sans text-base sm:text-lg text-gray-600 leading-relaxed font-medium">
                At Kids Haven, we understand that early childhood is a precious, fleeting time for curiosity. 
                Our playgroup, nursery, and activity programs in Sakchi, Jamshedpur, provide a gentle bridge 
                from home to classroom, where structured learning and imaginative play coexist seamlessly.
              </p>
            </div>

            {/* Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0">
                      <div className={`p-3 rounded-2xl ${pillar.color} border border-white shadow-sm`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display font-bold text-base sm:text-lg text-brand-navy">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-normal font-semibold">
                        {pillar.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
