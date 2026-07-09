import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  category: "classroom" | "creative" | "playtime" | "celebrations";
  imageUrl: string;
  caption: string;
}

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: "gal1",
      title: "Storytelling Circles",
      category: "classroom",
      imageUrl: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80",
      caption: "Our children listening intently to fables that build active vocabulary and imaginative thinking.",
    },
    {
      id: "gal2",
      title: "Color Exploration Workshops",
      category: "creative",
      imageUrl: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
      caption: "Tactile paint workshops designed to encourage emotional expression and hand-eye coordination.",
    },
    {
      id: "gal3",
      title: "Curious Block Builders",
      category: "playtime",
      imageUrl: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=800&q=80",
      caption: "Cooperative game sessions teaching toddlers sharing and basic architecture concepts.",
    },
    {
      id: "gal4",
      title: "Early Reading Foundations",
      category: "classroom",
      imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
      caption: "Spawning critical literacy interests through bright pictorial boards and friendly mentorship.",
    },
    {
      id: "gal5",
      title: "Creative Arts Festivals",
      category: "celebrations",
      imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
      caption: "Joyful celebration displays featuring child-crafted decors and playful performance routines.",
    },
    {
      id: "gal6",
      title: "Tactile Garden Walks",
      category: "playtime",
      imageUrl: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80",
      caption: "Outdoor exploration in lush grass under morning sunshine, observing safe insects and birds.",
    },
  ];

  const categories = [
    { label: "All Moments", id: "all" },
    { label: "Classroom Fun", id: "classroom" },
    { label: "Creative Art", id: "creative" },
    { label: "Active Playtime", id: "playtime" },
    { label: "Celebrations", id: "celebrations" },
  ];

  const filteredItems = selectedCategory === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  const openLightbox = (id: string) => {
    const index = galleryItems.findIndex(item => item.id === id);
    if (index !== -1) setLightboxIndex(index);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? galleryItems.length - 1 : lightboxIndex - 1);
    }
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === galleryItems.length - 1 ? 0 : lightboxIndex + 1);
    }
  };

  return (
    <section id="gallery" className="relative py-20 sm:py-28 overflow-hidden bg-rose-50/10">
      
      {/* Background blobs */}
      <div className="absolute top-1/4 left-10 w-64 h-64 rounded-full bg-rose-100/20 blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-64 h-64 rounded-full bg-sky-100/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="px-3 py-1 bg-rose-100 text-brand-coral font-bold text-xs sm:text-sm tracking-wider uppercase rounded-full border border-rose-200">
            A Peek Inside
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">
            Our Spark of Joy Gallery
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-500 font-medium">
            Take a look at the daily laughter, creative canvas paintings, storytime circles, and happy play moments of our children.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full font-display font-bold text-sm transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-brand-coral text-white shadow-md shadow-rose-200 scale-105"
                    : "bg-white hover:bg-rose-50 text-brand-navy border border-gray-100"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer relative bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
                onClick={() => openLightbox(item.id)}
              >
                {/* Image Container with Hover zoom */}
                <div className="relative overflow-hidden aspect-4/3">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-brand-navy/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3 bg-white/90 backdrop-blur-sm rounded-full text-brand-coral shadow-lg">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>
                  {/* Category tag */}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-brand-navy font-display font-bold text-xs rounded-full shadow-sm capitalize">
                    {item.category}
                  </span>
                </div>

                {/* Caption card content */}
                <div className="p-6 space-y-2">
                  <h3 className="font-display font-bold text-lg text-brand-navy group-hover:text-brand-coral transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-gray-500 font-semibold leading-relaxed line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-navy/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Control */}
            <button
              onClick={prevImage}
              className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer hidden sm:block"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image & Description Card */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[85vh] sm:max-h-none"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Column */}
              <div className="md:w-3/5 bg-gray-50 flex items-center justify-center overflow-hidden max-h-[50vh] md:max-h-[550px]">
                <img
                  src={galleryItems[lightboxIndex].imageUrl}
                  alt={galleryItems[lightboxIndex].title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text Column */}
              <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between bg-white text-left">
                <div className="space-y-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-brand-coral uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-brand-yellow animate-spin-slow" />
                    <span>{galleryItems[lightboxIndex].category} Moment</span>
                  </div>
                  <h3 className="font-display font-black text-xl sm:text-2xl text-brand-navy">
                    {galleryItems[lightboxIndex].title}
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-gray-600 font-semibold leading-relaxed">
                    {galleryItems[lightboxIndex].caption}
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                  <span className="font-sans text-xs text-gray-400 font-bold">
                    Moment {lightboxIndex + 1} of {galleryItems.length}
                  </span>
                  {/* Mobile Navigation inside card */}
                  <div className="flex gap-2 sm:hidden">
                    <button
                      onClick={prevImage}
                      className="p-2 bg-gray-100 hover:bg-gray-200 text-brand-navy rounded-full transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="p-2 bg-gray-100 hover:bg-gray-200 text-brand-navy rounded-full transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Control */}
            <button
              onClick={nextImage}
              className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer hidden sm:block"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
