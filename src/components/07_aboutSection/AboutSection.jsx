import {
  ShieldPlus,
  Brain,
  Ear,
  Search,
  HeartHandshake,
  Eye,
  Target,
} from "lucide-react";
import { motion } from "framer-motion";

const AboutSection = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  const blueCardVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.6,
        delay: 0.3
      }
    },
    hover: {
      y: -10,
      boxShadow: "0 20px 30px -10px rgba(2, 62, 132, 0.4)",
      transition: { duration: 0.3 }
    }
  };

  const whiteCardVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.6,
        delay: 0.4
      }
    },
    hover: {
      y: -10,
      boxShadow: "0 20px 30px -10px rgba(255, 109, 0, 0.2)",
      transition: { duration: 0.3 }
    }
  };

  const floatingCardVariants = {
    hidden: { opacity: 0, y: -50, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.7,
        delay: 0.3,
        type: "spring",
        stiffness: 100
      }
    },
    hover: {
      y: -15,
      boxShadow: "0 30px 40px -15px rgba(2, 62, 132, 0.5)",
      transition: { duration: 0.3 }
    }
  };

  const visionMissionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.7,
        delay: 0.5
      }
    }
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    hover: {
      x: 10,
      transition: { duration: 0.2 }
    }
  };

  const iconVariants = {
    hover: {
      rotate: 360,
      scale: 1.2,
      color: "#FF6D00",
      transition: { duration: 0.4 }
    }
  };

  const desktopFeatureVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4 }
    },
    hover: {
      y: -8,
      scale: 1.05,
      transition: { duration: 0.2 }
    }
  };

  return (
    <motion.section 
      id="about" 
      className="bg-[#F4F6F8] px-6 py-10 lg:py-12 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        className="mx-auto lg:max-w-6xl text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Tag */}
        <motion.div 
          variants={tagVariants}
          whileHover="hover"
          className="inline-flex mx-auto items-center gap-2 bg-[#023E84] text-[#DEF0FF] text-[12px] sm:text-[13px] lg:text-[14px] px-3 py-1 rounded-full mb-4 cursor-pointer"
        >
          <ShieldPlus size={14} fill="#DEF0FF" className="text-[#023E84]" />
          About Us
        </motion.div>

        {/* Heading */}
        <motion.h2 
          variants={itemVariants}
          className="text-[25px] sm:text-[30px] md:text-[34px] font-bold text-[#023E84] leading-snug lg:text-[45px]"
        >
          About <motion.span 
            className="text-[#FF6D00] inline-block"
            whileHover={{ 
              scale: 1.1,
              textShadow: "0 0 8px rgba(255,109,0,0.3)"
            }}
          >
            Anand Homoeopathy
          </motion.span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p 
          variants={itemVariants}
          className="text-[#3A3A3A] text-[16px] sm:text-[18px] mt-1 mb-6 sm:mb-8 md:mb-12 lg:mb-18 lg:max-w-2xl lg:mx-auto"
        >
          Healing begins by understanding the person behind the illness.
        </motion.p>

        {/* Responsive Cards - Different layouts for different breakpoints */}

        {/* Mobile (default): Original stacked layout */}
        {/* Small Tablet (sm: 640px+) and above: 2-column layouts */}
        {/* Desktop (lg: 1024px+): Floating card design */}

        <div className="lg:hidden">
          {/* Blue Card - becomes 2-column on sm and above */}
          <motion.div 
            variants={blueCardVariants}
            whileHover="hover"
            className="bg-[#023E84] text-white rounded-2xl p-5 sm:p-6 shadow-md text-left mb-6 cursor-pointer"
          >
            <div className="sm:grid sm:grid-cols-2 sm:gap-4 md:gap-6">
              <motion.div 
               className="space-y-2 mb-2"
              variants={containerVariants}>
                <ListItem 
                  icon={Brain} 
                  text="Mental & Emotional Evaluation" 
                  listItemVariants={listItemVariants}
                  iconVariants={iconVariants}
                />
                <ListItem 
                  icon={Ear} 
                  text="Deep Listening" 
                  listItemVariants={listItemVariants}
                  iconVariants={iconVariants}
                />
              </motion.div>
              <motion.div 
               className="space-y-2"
              variants={containerVariants}>
                <ListItem 
                  icon={Search} 
                  text="Root Cause Healing" 
                  listItemVariants={listItemVariants}
                  iconVariants={iconVariants}
                />
                <ListItem
                  icon={HeartHandshake}
                  text="Ethical Homoeopathic Practice"
                  listItemVariants={listItemVariants}
                  iconVariants={iconVariants}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Vision + Mission Card - side by side on sm and above */}
          <motion.div 
            variants={whiteCardVariants}
            whileHover="hover"
            className="border border-[#FF6D00] rounded-2xl p-5 sm:p-6 text-left bg-white cursor-pointer"
          >
            <div className="sm:flex sm:gap-6 md:gap-8">
              {/* Vision */}
              <motion.div 
                className="flex-1 mb-4 sm:mb-0"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div 
                  className="flex items-center gap-3 mb-2"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    whileHover={{ rotate: 360, color: "#FF6D00" }}
                    transition={{ duration: 0.4 }}
                  >
                    <Eye className="text-[#023E84]" size={22} />
                  </motion.div>
                  <h3 className="text-[#023E84] font-semibold text-[20px] sm:text-[21px] md:text-[22px]">
                    Vision
                  </h3>
                </motion.div>
                <p className="text-[#3A3A3A] text-[16px] sm:text-[16px] md:text-[17px] text-justify ">
                  To create a healing space where listening comes first and
                  mental health is the foundation of long term wellness.
                </p>
              </motion.div>

              {/* Vertical Divider - visible on sm and above */}
              <div className="hidden sm:block border-l border-[#FF6D0030]"></div>

              {/* Mission */}
              <motion.div 
                className="flex-1"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div 
                  className="flex items-center gap-3 mb-2"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    whileHover={{ rotate: 360, color: "#FF6D00" }}
                    transition={{ duration: 0.4 }}
                  >
                    <Target className="text-[#023E84]" size={22} />
                  </motion.div>
                  <h3 className="text-[#023E84] font-semibold text-[20px] sm:text-[21px] md:text-[22px]">
                    Mission
                  </h3>
                </motion.div>
                <p className="text-[#3A3A3A] text-[16px] sm:text-[16px] md:text-[17px] text-justify ">
                  To restore health by treating the whole person, mind,
                  emotions, and body, gently, naturally, and permanently.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Desktop: Floating card design (unchanged) */}
        <div className="hidden lg:block">
          {/* Floating card container */}
          <div className="relative lg:mb-32">
            <motion.div 
              variants={floatingCardVariants}
              whileHover="hover"
              className="bg-[#023E84] text-white rounded-3xl p-8 shadow-xl absolute left-1/2 -translate-x-1/2 -top-24 
              w-[700px] xl:w-4xl cursor-pointer lg:py-12 lg:px-8"
            >
              <motion.div 
                className="grid grid-cols-4 gap-8 text-center"
                variants={containerVariants}
              >
                <Feature 
                  icon={Brain} 
                  text="Mental & Emotional Evaluation" 
                  variants={desktopFeatureVariants}
                  iconVariants={iconVariants}
                />
                <Feature 
                  icon={Ear} 
                  text="Deep Listening" 
                  variants={desktopFeatureVariants}
                  iconVariants={iconVariants}
                />
                <Feature 
                  icon={Search} 
                  text="Root Cause Healing" 
                  variants={desktopFeatureVariants}
                  iconVariants={iconVariants}
                />
                <Feature
                  icon={HeartHandshake}
                  text="Ethical Homoeopathic Practice"
                  variants={desktopFeatureVariants}
                  iconVariants={iconVariants}
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Vision Mission container */}
          <motion.div 
            variants={visionMissionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-[#DEF0FF] rounded-3xl px-24 pt-50 pb-12 text-left mt-10"
          >
            <div className="grid grid-cols-2 gap-16 items-start">
              <motion.div
                whileHover={{ x: 10 }}
                transition={{ duration: 0.2 }}
                className="cursor-pointer"
              >
                <motion.div 
                  className="flex items-center gap-3 mb-3"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    whileHover={{ rotate: 360, color: "#FF6D00" }}
                    transition={{ duration: 0.4 }}
                  >
                    <Eye className="text-[#023E84]" size={22} />
                  </motion.div>
                  <h3 className="text-[#023E84] font-bold text-[22px]">
                    Vision
                  </h3>
                </motion.div>
                <p className="text-[#3A3A3A] text-[18px] leading-relaxed  ">
                  To create a healing space where listening comes first and
                  mental health is the foundation of long term wellness.
                </p>
              </motion.div>
              <motion.div 
                className="border-l border-[#C9D4E0] pl-12"
                whileHover={{ x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <motion.div 
                  className="flex items-center gap-3 mb-3"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    whileHover={{ rotate: 360, color: "#FF6D00" }}
                    transition={{ duration: 0.4 }}
                  >
                    <Target className="text-[#023E84]" size={22} />
                  </motion.div>
                  <h3 className="text-[#023E84] font-bold text-[22px]">
                    Mission
                  </h3>
                </motion.div>
                <p className="text-[#3A3A3A] text-[18px] leading-relaxed  ">
                  To restore health by treating the whole person, mind,
                  emotions, and body, gently, naturally, and permanently.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
};

// ListItem with tablet improvements
const ListItem = ({ icon: Icon, text, listItemVariants, iconVariants }) => (
  <motion.div 
    variants={listItemVariants}
    whileHover="hover"
    className="flex items-center gap-3 last:mb-0 cursor-pointer group"
  >
    <motion.div
      variants={iconVariants}
      whileHover="hover"
    >
      <Icon className="text-[#FF6D00]" size={18} />
    </motion.div>
    <motion.p 
      className="text-[16px] sm:text-[16px] md:text-[17px]"
      whileHover={{ color: "#FF6D00" }}
      transition={{ duration: 0.2 }}
    >
      {text}
    </motion.p>
  </motion.div>
);

// Desktop Feature component
const Feature = ({ icon: Icon, text, variants, iconVariants }) => (
  <motion.div 
    variants={variants}
    whileHover="hover"
    className="flex flex-col items-center gap-3 cursor-pointer group"
  >
    <motion.div
      variants={iconVariants}
      whileHover="hover"
    >
      <Icon className="text-[#FF6D00] lg:size-14" size={36}  strokeWidth={1} />
    </motion.div>
    <motion.p 
      className="text-[15px] lg:text-[20px] font-medium text-[#DEF0FF] leading-snug"
      whileHover={{ color: "#FFFFFF" }}
      transition={{ duration: 0.2 }}
    >
      {text}
    </motion.p>
  </motion.div>
);

export default AboutSection;