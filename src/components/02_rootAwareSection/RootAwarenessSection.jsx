import {
  Brain,
  Moon,
  Flower,
  ShieldPlus,
  RefreshCcw,
  Scale,
  LeafIcon,
  SquareActivity,
  RefreshCw,
} from "lucide-react";
import { useLeadModal } from "../../context/LeadModalContext";
import { motion } from "framer-motion";

const AwarenessSection = () => {
  const { openModal } = useLeadModal();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
    hover: {
      y: -10,
      boxShadow: "0 20px 30px -10px rgba(0, 0, 0, 0.3)",
      transition: { duration: 0.3 }
    }
  };

  const rightCardVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    hover: {
      y: -10,
      boxShadow: "0 20px 30px -10px rgba(0, 0, 0, 0.3)",
      transition: { duration: 0.3 }
    }
  };

  const bulletVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    hover: { 
      x: 10,
      transition: { duration: 0.2 }
    }
  };

  const arrowVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        delay: 0.8,
        duration: 0.5 
      }
    },
    animate: {
      x: [0, 5, 0],
      transition: {
        x: {
          repeat: Infinity,
          duration: 2,
          ease: "easeInOut"
        }
      }
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="bg-[#0D3F7A] px-6 sm:px-6 py-10 lg:py-12 xl:py-14"
    >
      <div className="max-w-sm sm:max-w-lg md:max-w-4xl lg:max-w-7xl mx-auto text-center text-white">
        
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          className="inline-flex items-center gap-1 bg-[#DEF0FF] text-[#0D3F7A] text-[12px] xs:text-[12px] md:text-[12px] lg:text-[12px] px-2 xs:px-3 py-1 rounded-full mb-3 sm:mb-4 cursor-pointer"
        >
          <ShieldPlus size={12} fill="#0D3F7A" className="xs:w-[12px] xs:h-[12px] text-[#DEF0FF]" />
          Root Cause Awareness
        </motion.div>

        {/* Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className=" text-[25px] xs:text-[25px] sm:text-[28px] md:text-[34px] lg:text-[45px] font-bold leading-snug"
        >
          Why Do Health Problems{" "}
          <motion.span 
            className="text-[#FF6D00]"
            whileHover={{ 
              scale: 1.1,
              textShadow: "0 0 8px rgba(255,109,0,0.5)"
            }}
            transition={{ duration: 0.2 }}
          >
            Keep Coming Back?
          </motion.span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-[16px] xs:text-[16px] sm:text-[18px] text-[#FFFFFF] mt-2 sm:mt-3 mb-6 sm:mb-8 lg:mb-10 px-4"
        >
          Because symptoms are treated, not the cause.
        </motion.p>

        {/* Cards Container - Now flex from md breakpoint */}
        <motion.div 
          className="flex flex-col md:flex-row md:items-stretch md:justify-between md:gap-4 lg:gap-6 xl:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          
          {/* Card 1 */}
          <motion.div 
            variants={cardVariants}
            whileHover="hover"
            className="bg-[#D9E3EE] rounded-2xl p-4 lg:py-8 px-6 shadow-sm text-left flex-1 cursor-pointer flex flex-col mb-8 md:mb-0"
          >
            <motion.h3 
              variants={itemVariants}
              className="text-[#023E84] font-semibold text-[20px] xs:text-[20px] md:text-[22px] lg:text-[26px] mb-3 sm:mb-4"
            >
              What Most People Live With Today
            </motion.h3>

            <motion.div 
              className="space-y-4 flex-1 flex flex-col"
              variants={containerVariants}
            >
              <Bullet icon={Brain} text="Constant stress and mental pressure" variants={bulletVariants} />
              <Bullet icon={RefreshCcw} text="Anxiety, overthinking, emotional exhaustion" variants={bulletVariants} />
              <Bullet icon={Moon} text="Suppressed emotions and disturbed sleep" variants={bulletVariants} />
              <Bullet icon={Scale} text="Lifestyle imbalance" variants={bulletVariants} />
            </motion.div>
          </motion.div>

          {/* Connector - Adjusted spacing for mobile */}
          <motion.div 
            variants={arrowVariants}
            initial="hidden"
            whileInView="visible"
            animate="animate"
            viewport={{ once: true }}
            className="flex justify-center -my-4 md:my-0 md:-mx-2 md:self-center relative z-10"
          >
            {/* Mobile/Tablet arrow (visible below md) */}
            <svg className="md:hidden" width="60" height="80" viewBox="0 0 60 80">
              <motion.path
                d="M30 0 C30 20, 45 25, 30 40 C15 55, 30 60, 30 78"
                stroke="#FF6D00"
                strokeWidth="2"
                strokeDasharray="4 4"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
              <motion.path 
                d="M30 78 L26 73 M30 78 L34 73" 
                stroke="#FF6D00" 
                strokeWidth="2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 2 }}
              />
            </svg>

            {/* Desktop arrow (visible md and above) - Extended to edges */}
            <svg className="hidden md:block" width="100" height="50" viewBox="0 0 100 50">
              <motion.path
                d="M0 25 C30 25, 40 10, 50 25 C60 40, 70 25, 100 25"
                stroke="#FF6D00"
                strokeWidth="2"
                strokeDasharray="4 4"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
              <motion.path 
                d="M100 25 L95 21 M100 25 L95 29" 
                stroke="#FF6D00" 
                strokeWidth="2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 2 }}
              />
            </svg>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            variants={rightCardVariants}
            whileHover="hover"
            className="bg-[#D9E3EE] rounded-2xl p-4 lg:py-8 px-6 xs:p-5 shadow-sm text-left flex-1 cursor-pointer flex flex-col mt-8 md:mt-0"
          >
            <motion.h3 
              variants={itemVariants}
              className="text-[#023E84] font-semibold text-[18px] xs:text-[20px] md:text-[22px] lg:text-[26px] mb-3 sm:mb-4"
            >
              What These Slowly Turn Into
            </motion.h3>

            <motion.div 
              className="space-y-4 sm:space-y-4 flex-1 flex flex-col"
              variants={containerVariants}
            >
              <Bullet icon={Flower} text="Hormonal issues" variants={bulletVariants} />
              <Bullet icon={LeafIcon} text="Skin and digestion problems" variants={bulletVariants} />
              <Bullet icon={SquareActivity} text="Headaches, fatigue, weight imbalance" variants={bulletVariants} />
              <Bullet icon={RefreshCw} text="Chronic and recurring illnesses" variants={bulletVariants} />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-8 sm:mt-10 text-[#ffff] text-[22px] md:text-[26px] lg:text-[32px] border-t border-[#3A3A3A] pt-4 sm:pt-6 font-bold"
        >
          When mental health is prioritized,{" "}
          <motion.span 
            className="text-orange-400 font-medium inline-block"
            whileHover={{ 
              scale: 1.1,
              color: "#FF6D00",
              transition: { duration: 0.2 }
            }}
          >
            true healing
          </motion.span>{" "}
          begins.
        </motion.p>
      </div>
    </motion.section>
  );
};

const Bullet = ({ icon: Icon, text, variants }) => (
  <motion.div 
    variants={variants}
    whileHover="hover"
    className="flex items-center gap-4 group cursor-pointer"
  >
    <motion.div 
      className="bg-[#0B3C78] p-1 rounded-md flex-shrink-0"
      whileHover={{ 
        rotate: 360,
        backgroundColor: "#FF6D00",
        transition: { duration: 0.4 }
      }}
    >
      <Icon 
        size={18} 
        className="text-[#FF6D00] group-hover:text-[#0B3C78] sm:w-[16px] sm:h-[16px] transition-colors duration-300" 
      />
    </motion.div>
    <p className="text-[#3A3A3A] text-[18px] lg:text[18px] text-left leading-tight">
      {text}
    </p>
  </motion.div>
);

export default AwarenessSection;