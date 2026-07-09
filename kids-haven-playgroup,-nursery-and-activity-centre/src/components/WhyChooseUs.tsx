import { motion } from "motion/react";
import { ToyBrick, Heart, Sparkles, MapPin, Smile } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-20 sm:py-28 overflow-hidden bg-rose-50/10">
      
      {/* Background decorations */}
      <div className="absolute top-20 right-1/4 w-56 h-56 rounded-full bg-rose-100/30 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-72 h-72 rounded-full bg-amber-100/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 bg-rose-100 text-brand-coral font-bold text-xs sm:text-sm tracking-wider uppercase rounded-full border border-rose-200">
            Why Choose Kids Haven
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">
            The Preferred Choice for Sakchi Parents
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-500 font-medium">
            We provide an early development environment that values play, imagination, and gentle milestone growth.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[200px]">
          
          {/* Card 1: Play-Based Learning (Large Card - 8 cols md, 2 rows) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.01 }}
            className="md:col-span-8 md:row-span-2 p-8 sm:p-10 rounded-3xl border border-rose-100/50 bg-gradient-to-br from-rose-500 to-brand-pink text-white flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent opacity-60" />
            
            <div className="flex items-start justify-between relative z-10">
              <div className="p-3 sm:p-4 rounded-2xl bg-white/20 border border-white/30 backdrop-blur-sm text-white">
                <ToyBrick className="w-8 h-8" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full border border-white/20">
                Core Philosophy
              </span>
            </div>

            <div className="space-y-3 relative z-10 mt-6 md:mt-0">
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl">
                True Play-Based Learning
              </h3>
              <p className="font-sans text-sm sm:text-base text-rose-50/90 leading-relaxed font-semibold max-w-xl">
                We believe standard textbook structures overwhelm small toddlers. At Kids Haven, our curated curriculum weaves mathematical concepts, early vocabulary, and emotional milestones naturally into colorful block-building, sensory play, and tactile games.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Nurturing Environment (Small Card - 4 cols md, 1 row) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.01 }}
            className="md:col-span-4 md:row-span-1 p-6 sm:p-8 rounded-3xl border border-sky-100 bg-white flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-50 text-brand-sky border border-sky-100">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-brand-navy">
                Nurturing Care
              </h3>
            </div>
            <p className="font-sans text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
              Our positive rooms feel like a second home, filled with warmth and emotional security.
            </p>
          </motion.div>

          {/* Card 3: Convenient Location (Small Card - 4 cols md, 1 row) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.01 }}
            className="md:col-span-4 md:row-span-1 p-6 sm:p-8 rounded-3xl border border-amber-100 bg-white flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-50 text-brand-yellow border border-amber-100">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-brand-navy">
                Sakchi, Jamshedpur
              </h3>
            </div>
            <p className="font-sans text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
              Conveniently located on Thakur Bari Road, Jamshedpur, facilitating stress-free pick-ups.
            </p>
          </motion.div>

          {/* Card 4: Early Development (Medium Card - 6 cols md, 1.5 rows -> wait let's use 6 cols, 1 row for perfect bento) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.01 }}
            className="md:col-span-6 md:row-span-1 p-6 sm:p-8 rounded-3xl border border-purple-100 bg-white flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-50 text-brand-lavender border border-purple-100">
                <Smile className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-brand-navy">
                Milestone Development Focus
              </h3>
            </div>
            <p className="font-sans text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
              We monitor and nurture essential childhood milestones, including coordination, vocabulary expression, sharing, and confident communication.
            </p>
          </motion.div>

          {/* Card 5: Creative Activities (Medium Card - 6 cols md, 1 row) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.01 }}
            className="md:col-span-6 md:row-span-1 p-6 sm:p-8 rounded-3xl border border-emerald-100 bg-white flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-brand-mint border border-emerald-100">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-brand-navy">
                Engaging Creative Play
              </h3>
            </div>
            <p className="font-sans text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed">
              A playful blend of crafts, rhyming, physical coordination, and coloring sessions ensures every child looks forward to school mornings.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
