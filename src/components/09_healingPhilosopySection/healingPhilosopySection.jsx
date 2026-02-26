import {
  Clock,
  Brain,
  User,
  Shield,
  ShieldPlus,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useLeadModal } from "../../context/LeadModalContext";

import consultImg from "../../assets/healingPhilosopy/philosopyImg.webp";

const HealingPhilosophySection = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const tagVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
    hover: {
      scale: 1.05,
      backgroundColor: "#FF6D00",
      color: "#023E84",
      transition: { duration: 0.2 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.7,
        type: "spring",
        stiffness: 100,
      },
    },
    hover: {
      scale: 1.02,
      boxShadow: "0 25px 30px -15px rgba(2, 62, 132, 0.4)",
      transition: { duration: 0.3 },
    },
  };

  const desktopContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const leftContentVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const rightImageVariants = {
    hidden: { opacity: 0, x: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        delay: 0.2,
        type: "spring",
        stiffness: 100,
      },
    },
    hover: {
      scale: 1.02,
      boxShadow: "0 25px 30px -15px rgba(2, 62, 132, 0.4)",
      transition: { duration: 0.3 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    hover: {
      x: 10,
      boxShadow: "0 15px 25px -8px rgba(2, 62, 132, 0.2)",
      backgroundColor: "#ffffff",
      transition: { duration: 0.2 },
    },
  };

  const iconVariants = {
    hover: {
      rotate: 360,
      scale: 1.2,
      color: "#FF6D00",
      transition: { duration: 0.4 },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.6,
      },
    },
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px -5px rgba(255, 109, 0, 0.4)",
      transition: { duration: 0.2 },
    },
    tap: { scale: 0.98 },
  };

  const { openModal } = useLeadModal();

  return (
    <motion.section
      className="bg-[#023E841A] px-4 sm:px-6 py-8 sm:py-10 lg:py-2"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      {/* ---------------- MOBILE/TABLET LAYOUT ---------------- */}
      <motion.div
        className="mx-auto text-center lg:hidden md:max-w-3xl"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div
          variants={tagVariants}
          whileHover="hover"
          className="inline-flex items-center gap-2 bg-[#023E84] text-[#DEF0FF] text-[12px] sm:text-[12px] md:text-[14px] px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-full mb-3 sm:mb-4 md:mb-6 cursor-pointer"
        >
          <ShieldPlus
            size={12}
            fill="#DEF0FF"
            className="sm:w-[14px] sm:h-[14px] md:w-[16px] md:h-[16px] text-[#023E84]"
          />
          Our Healing Philosophy
        </motion.div>

        <motion.h2
          variants={itemVariants}
          className="text-[25px] sm:text-[28px] font-bold text-[#023E84] leading-snug"
        >
          Healing That{" "}
          <motion.span
            className="text-[#FF6D00] "
            whileHover={{
              scale: 1.05,
              textShadow: "0 0 8px rgba(255,109,0,0.3)",
            }}
          >
            Begins With Understanding
          </motion.span>
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-[#3A3A3A] text-[16px] sm:text-[16px] md:text-[18px] mt-2 mb-4 sm:mb-6 md:mb-8"
        >
          Listen deeply. Treat individually. Heal gently.
        </motion.p>

        {/* Image - fixed size for tablet */}
        <motion.div
          variants={imageVariants}
          whileHover="hover"
          className="rounded-2xl overflow-hidden mb-4 sm:mb-6 md:mb-8 cursor-pointer"
        >
          <motion.img
            src={consultImg}
            alt="Consultation"
            className="w-full h-80 h-[400px] md:h-[450px] object-cover"
            loading="lazy"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>

        {/* Cards - 2 columns on tablet */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5"
          variants={containerVariants}
        >
          <FeatureCard
            icon={Clock}
            title="Time-Driven Consultations"
            text="We give patients the time they need, healing is never rushed."
            cardVariants={cardVariants}
            iconVariants={iconVariants}
          />
          <FeatureCard
            icon={Brain}
            title="Mental and Emotional Assessment"
            text="We identify stress triggers and lifestyle imbalances."
            cardVariants={cardVariants}
            iconVariants={iconVariants}
          />
          <FeatureCard
            icon={User}
            title="Individualized Treatment Planning"
            text="No two patients receive the same prescription."
            cardVariants={cardVariants}
            iconVariants={iconVariants}
          />
          <FeatureCard
            icon={Shield}
            title="Ethical & Minimal Medicine Use"
            text="Only what is necessary, always in the patient's best interest."
            cardVariants={cardVariants}
            iconVariants={iconVariants}
          />
        </motion.div>

        <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
          <button
            onClick={openModal}
            className="group w-full mx-auto sm:w-auto bg-[#FF6D00] text-black text-[14px] sm:text-[16px] md:text-[18px] font-bold py-2.5 px-6 sm:px-8 md:px-16 rounded-xl mt-6 sm:mt-8 md:mt-10 hover:bg-[#ff8c2e] transition-colors duration-300 cursor-pointer flex items-center justify-center gap-2"
          >
            <motion.div
              animate={{ x: [-6, 5, -6] }}
              whileHover={{ x: 8 }}
              transition={{
                repeat: Infinity,
                duration: 1.6,
                ease: "easeInOut",
              }}
              className="flex items-center"
            >
              <ArrowRight
                size={18}
                strokeWidth={2.5}
                className="transition-colors duration-300 group-hover:text-white"
              />
            </motion.div>

            <span className="leading-none">Start Your Healing Journey</span>
          </button>
        </motion.div>
      </motion.div>

      {/* ---------------- DESKTOP LAYOUT (FIGMA MATCH) ---------------- */}
      <motion.div
        className="hidden lg:block py-10 lg:py-12"
        variants={desktopContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="xl:max-w-7xl mx-auto px-6">
          <motion.div
            className="bg-[#023E841A] rounded-3xl lg:rounded-[32px] p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center"
            variants={desktopContainerVariants}
          >
            {/* LEFT */}
            <motion.div variants={leftContentVariants} className="space-y-6">
              <motion.div
                variants={tagVariants}
                whileHover="hover"
                className="inline-flex items-center gap-2 bg-[#023E84] text-[#DEF0FF] text-[12px] lg:text-[14px] px-3 py-2 rounded-full mb-4 cursor-pointer"
              >
                <ShieldPlus size={14} />
                Our Healing Philosophy
              </motion.div>

              <motion.h2
                variants={itemVariants}
                className="text-[] lg:text-[45px] font-bold text-[#023E84] leading-tight"
              >
                Healing That{" "}
                <motion.span
                  className="text-[#FF6D00] "
                  whileHover={{
                    scale: 1.05,
                    textShadow: "0 0 8px rgba(255,109,0,0.3)",
                  }}
                >
                  Begins With
                </motion.span>
                <br />
                <motion.span
                  className="text-[#FF6D00] "
                  whileHover={{
                    scale: 1.05,
                    textShadow: "0 0 8px rgba(255,109,0,0.3)",
                  }}
                >
                  Understanding
                </motion.span>
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-[#3A3A3A] text-[16px] mt-2 mb-6"
              >
                Listen deeply. Treat individually. Heal gently.
              </motion.p>

              <motion.div className="space-y-3" variants={containerVariants}>
                <FeatureCard
                  icon={Clock}
                  title="Time-Driven Consultations"
                  text="We give patients the time they need, healing is never rushed."
                  cardVariants={cardVariants}
                  iconVariants={iconVariants}
                />
                <FeatureCard
                  icon={Brain}
                  title="Mental & Emotional Assessment"
                  text="We identify stress triggers and lifestyle imbalances."
                  cardVariants={cardVariants}
                  iconVariants={iconVariants}
                />
                <FeatureCard
                  icon={User}
                  title="Individualized Treatment Planning"
                  text="No two patients receive the same prescription."
                  cardVariants={cardVariants}
                  iconVariants={iconVariants}
                />
                <FeatureCard
                  icon={Shield}
                  title="Ethical & Minimal Medicine Use"
                  text="Only what is necessary, always in the patient's best interest."
                  cardVariants={cardVariants}
                  iconVariants={iconVariants}
                />
              </motion.div>

              <motion.div variants={buttonVariants}>
  <motion.button
    onClick={openModal}
    whileHover={{
      scale: 1.02,
      boxShadow: "0 10px 25px -5px rgba(255, 109, 0, 0.3)",
    }}
    whileTap={{ scale: 0.98 }}
    className="group 
      w-full
      max-w-lg
      mx-auto 
      bg-[#FF6D00] 
      text-black 
      font-bold 
      text-[16px] lg:text-[22px]
      px-5 sm:px-6 
      py-2.5 sm:py-3
      rounded-xl 
      mt-6 sm:mt-8 md:mt-6 
      hover:bg-[#e66200] 
      transition-colors duration-300 
      cursor-pointer 
      flex items-center justify-center gap-2"
  >
    <motion.div
      animate={{ x: [-6, 5, -6] }}
      whileHover={{ x: 8 }}
      transition={{
        repeat: Infinity,
        duration: 1.6,
        ease: "easeInOut",
      }}
      className="flex items-center"
    >
      <ArrowRight
        size={22}
        strokeWidth={2.5}
        className="transition-colors duration-300 group-hover:text-white"
      />
    </motion.div>

    <span className="leading-none">
      Start Your Healing Journey
    </span>
  </motion.button>
</motion.div>
            </motion.div>

            {/* RIGHT IMAGE */}
            <motion.div
              variants={rightImageVariants}
              whileHover="hover"
              className="rounded-2xl lg:rounded-[24px] overflow-hidden h-[400px] lg:h-[550px] cursor-pointer"
            >
              <motion.img
                src={consultImg}
                alt="Consultation"
                className="w-full h-full object-cover"
                loading="lazy"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
};

const FeatureCard = ({
  icon: Icon,
  title,
  text,
  cardVariants,
  iconVariants,
}) => (
  <motion.div
    variants={cardVariants}
    whileHover="hover"
    className="bg-white rounded-xl p-3 sm:p-4 md:p-5 shadow-md text-left h-full cursor-pointer"
  >
    <div className="flex gap-3">
      <motion.div variants={iconVariants} whileHover="hover">
        <Icon className="text-[#023E84] flex-shrink-0 mt-[2px]" size={24} />
      </motion.div>

      <div>
        <motion.h4
          className="text-[#000000] font-semibold text-[18px] leading-tight"
          whileHover={{ color: "#FF6D00" }}
          transition={{ duration: 0.2 }}
        >
          {title}
        </motion.h4>
        <p className="text-[#000000] text-[15px] mt-1">{text}</p>
      </div>
    </div>
  </motion.div>
);

export default HealingPhilosophySection;
