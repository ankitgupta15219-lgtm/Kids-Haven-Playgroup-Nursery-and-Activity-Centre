import { motion } from "motion/react";
import { Star, ShieldCheck, Heart, Award, Sparkles } from "lucide-react";

export default function TrustProof() {
  const verifiedStats = [
    {
      id: "rating",
      label: "Google Rating",
      value: "4.8 / 5",
      description: "Highly rated by local parents",
      icon: Star,
      color: "text-brand-yellow bg-amber-50 border-amber-100",
    },
    {
      id: "reviews",
      label: "Verified Reviews",
      value: "25+ Reviews",
      description: "100% authentic local parent feedback",
      icon: ShieldCheck,
      color: "text-brand-sky bg-sky-50 border-sky-100",
    },
    {
      id: "offerings",
      label: "Programs Approved",
      value: "Playgroup & Nursery",
      description: "Structured early learning foundation",
      icon: Heart,
      color: "text-brand-coral bg-rose-50 border-rose-100",
    },
    {
      id: "centre",
      label: "Activity Hub",
      value: "Activity Centre",
      description: "Creative weekend & evening sessions",
      icon: Sparkles,
      color: "text-brand-lavender bg-purple-50 border-purple-100",
    },
  ];

  return (
    <section className="relative py-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Subtle heading or section tag */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="px-3 py-1 bg-rose-50 text-brand-coral font-bold text-xs sm:text-sm tracking-wider uppercase rounded-full border border-rose-100">
            Verified Excellence
          </span>
          <h2 className="mt-3 font-display font-extrabold text-2xl sm:text-3xl text-brand-navy">
            Loved by Children, Trusted by Parents
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-500 font-medium">
            Discover why Kids Haven Sakchi is Jamshedpur's preferred early learning and development space.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {verifiedStats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className={`flex flex-col p-6 bg-white rounded-3xl border shadow-sm transition-shadow hover:shadow-md ${stat.color.split(" ").slice(-1)[0]}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-2xl ${stat.color.split(" ")[1]} ${stat.color.split(" ")[0]} border`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  {stat.id === "rating" && (
                    <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2 py-1 rounded-full">
                      ⭐ 4.8
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <span className="block text-xs font-bold uppercase tracking-wider text-gray-400">
                    {stat.label}
                  </span>
                  <span className="block font-display font-black text-xl sm:text-2xl text-brand-navy">
                    {stat.value}
                  </span>
                  <span className="block text-sm text-gray-500 font-medium">
                    {stat.description}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
