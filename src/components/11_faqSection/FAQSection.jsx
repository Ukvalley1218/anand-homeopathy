import { useState } from "react";
import { ChevronDown, ShieldPlus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What makes your homoeopathy different?",
    a: "We focus on the root cause by understanding your mind, emotions, and body; not just symptoms.",
  },
  {
    q: "How long does treatment take to work?",
    a: "Healing timelines vary, as treatment is personalized for each individual.",
  },
  {
    q: "Is homoeopathy safe for children & elderly?",
    a: "Yes. Homoeopathic medicines are gentle, natural, and safe for all age groups.",
  },
  {
    q: "Do you offer online consultations?",
    a: "Yes. We provide both online and in-clinic consultations.",
  },
  {
    q: "Is treatment personalized for each patient?",
    a: "Absolutely. No two patients receive the same treatment plan..",
  },
  {
    q: "How often are follow-ups needed?",
    a: "Follow-ups are scheduled based on your progress and condition.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const tagVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    },
    hover: {
      scale: 1.05,
      backgroundColor: "#FF6D00",
      color: "#023E84",
      transition: { duration: 0.2 }
    }
  };

  const faqCardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4 }
    },
    hover: {
      y: -5,
      boxShadow: "0 15px 30px -10px rgba(2, 62, 132, 0.2)",
      transition: { duration: 0.2 }
    }
  };

  const answerVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { 
      opacity: 1, 
      height: "auto",
      transition: { 
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const chevronVariants = {
    initial: { rotate: 0 },
    open: { 
      rotate: 180,
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.section 
      className="bg-[#D9E6F2] px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="max-w-3xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        
        {/* Tag */}
        <motion.div 
          variants={tagVariants}
          whileHover="hover"
          className="inline-flex items-center gap-2 bg-[#023E84] text-[#DEF0FF] text-[12px] sm:text-[13px] px-3 py-1 sm:px-4 sm:py-1.5 rounded-full mb-4 sm:mb-5 cursor-pointer"
        >
          <ShieldPlus size={14} fill="#DEF0FF" className="sm:w-4 sm:h-4 text-[#023E84]" />
          FAQs
        </motion.div>

        {/* Heading */}
        <motion.h2 
          variants={itemVariants}
          className="text-[25px] lg:text-[45px] font-bold text-[#023E84] leading-snug"
        >
          Questions You Might Be Wondering
        </motion.h2>

        {/* Subtitle */}
        <motion.p 
          variants={itemVariants}
          className="text-[#3A3A3A] text-[16px] lg:text-[18px] mt-2 sm:mt-3 mb-6 sm:mb-8 lg:mb-10 max-w-2xl mx-auto"
        >
          Clear answers to help you feel confident before starting your healing journey.
        </motion.p>

        {/* Accordion - Single column on all screens */}
        <motion.div 
          className="space-y-4 sm:space-y-5 lg:space-y-6 text-left"
          variants={containerVariants}
        >
          {faqs.map((item, i) => (
            <motion.div
              key={i}
              variants={faqCardVariants}
              whileHover="hover"
              className="bg-white rounded-xl sm:rounded-2xl shadow-sm overflow-hidden cursor-pointer"
            >
              <motion.button
                onClick={() => toggle(i)}
                className="w-full flex justify-between items-center py-3 px-5 text-[#023E84] font-normal text-[14px] lg:text-[20px] text-left gap-2 cursor-pointer"
                whileTap={{ scale: 0.99 }}
              >
                <motion.span 
                  className="flex-1"
                  whileHover={{ color: "#FF6D00" }}
                  transition={{ duration: 0.2 }}
                >
                  {item.q}
                </motion.span>
                
                <motion.div
                  variants={chevronVariants}
                  initial="initial"
                  animate={openIndex === i ? "open" : "initial"}
                >
                  <ChevronDown
                    size={18}
                    className="flex-shrink-0 text-[#023E84]"
                  />
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ 
                      duration: 0.3,
                      ease: "easeInOut"
                    }}
                  >
                    <motion.div 
                      className="px-5 lg:px-6 pb-4 sm:pb-5 lg:pb-6 text-[#3A3A3A] text-sm  text-justify"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1, duration: 0.2 }}
                    >
                      {item.a}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default FAQSection;