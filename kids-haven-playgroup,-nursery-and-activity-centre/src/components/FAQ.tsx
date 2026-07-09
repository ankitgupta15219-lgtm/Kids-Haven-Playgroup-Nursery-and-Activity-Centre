import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData = [
    {
      question: "How can I enquire about admission?",
      answer: "You can submit an admission enquiry easily using our contact form below, click to call us directly, or reach out via WhatsApp at 90082 17871. Our coordinator will guide you through the program features and enrollment formalities.",
    },
    {
      question: "Can parents schedule a school visit?",
      answer: "Yes, absolutely! We warmly encourage parents to book a school visit. This allows you to explore our colorful classrooms, touch and feel our child-safe sensory toys, and experience our nurturing atmosphere firsthand. You can schedule a visit by calling us or selecting 'Book a Visit' in our form.",
    },
    {
      question: "What programs does Kids Haven offer?",
      answer: "Kids Haven offers Playgroup, Nursery, and a comprehensive Activity Centre. These programs focus on early socialization, language play, motor coordination, creative expression, and early reading foundations.",
    },
    {
      question: "What kinds of activities are available?",
      answer: "Our vibrant daily agenda features Art & Craft, Music & Rhymes, sensory Storytelling circles, Dance & Movement, imaginative Creative Play, tactile Puzzles, safe Outdoor Garden Fun, and logical Learning Games.",
    },
    {
      question: "How can I contact the centre?",
      answer: "You can contact Kids Haven immediately by calling us at 90082 17871, sending a WhatsApp message using the buttons on our site, or submitting the contact form with your name and telephone number.",
    },
    {
      question: "Where is Kids Haven located?",
      answer: "We are situated in Jamshedpur: Thakur Bari Rd, SNP Area, Sakchi, Jamshedpur, Jharkhand 831001. This is a central, highly accessible location in Sakchi, making drop-offs and pick-ups very convenient for local families.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-20 sm:py-28 overflow-hidden bg-white">
      
      {/* Decorative blobs */}
      <div className="absolute top-1/4 right-0 w-64 h-64 rounded-full bg-rose-50/70 -z-10 animate-float" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 rounded-full bg-amber-50/70 -z-10 animate-float-reverse" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="px-3 py-1 bg-sky-50 text-brand-sky font-bold text-xs sm:text-sm tracking-wider uppercase rounded-full border border-sky-100">
            Have Questions?
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-brand-navy">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-sm sm:text-base text-gray-500 font-medium">
            Find answers to common questions about admissions, school visits, programs, and our play centre.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "bg-gradient-to-br from-rose-50/30 to-sky-50/30 border-rose-200 shadow-md shadow-rose-100/30"
                    : "bg-white border-gray-100 hover:border-rose-100/50"
                }`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-4">
                    <HelpCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${isOpen ? "text-brand-coral" : "text-gray-400"}`} />
                    <span className="font-display font-extrabold text-base sm:text-lg text-brand-navy">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-brand-coral" : ""
                    }`}
                  />
                </button>

                {/* Animated content body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pl-15 border-t border-rose-100/30 pt-4 font-sans text-xs sm:text-sm text-gray-600 font-semibold leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
