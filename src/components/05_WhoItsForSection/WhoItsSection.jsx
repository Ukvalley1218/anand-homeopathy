import { Brain, RefreshCcw, Shield, Sparkles, ShieldPlus, ArrowRight } from "lucide-react";

import personImg from "../../assets/WhoItsSection/WhoItsImg.webp";
import { useLeadModal } from "../../context/LeadModalContext";
import { motion } from "framer-motion";

const WhoItsForSection = () => {
  const { openModal } = useLeadModal();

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

  const leftImageVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const rightContentVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        delay: 0.2,
        ease: "easeOut",
      },
    },
  };

  const checkItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    hover: {
      x: 10,
      backgroundColor: "#ffffff",
      boxShadow: "0 10px 20px -5px rgba(2, 62, 132, 0.2)",
      transition: { duration: 0.2 },
    },
  };

  const pillVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
    hover: {
      scale: 1.05,
      backgroundColor: "#ffffff",
      boxShadow: "0 5px 15px -3px rgba(2, 62, 132, 0.2)",
      borderColor: "#FF6D00",
      color: "#FF6D00",
      transition: { duration: 0.2 },
    },
  };

  const iconVariants = {
    hover: {
      rotate: 360,
      color: "#FF6D00",
      transition: { duration: 0.4 },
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

  return (
    <motion.section
      id="who"
      className="bg-[#DEF0FF] px-6 py-10 lg:py-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="mx-auto md:max-w-3xl lg:max-w-7xl">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-12 lg:items-stretch">
          {/* CONTENT (first on mobile, right on desktop) */}
          <motion.div
            className="text-center lg:text-left order-1 lg:order-2 flex flex-col"
            variants={rightContentVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Tag */}
            <motion.div
              variants={tagVariants}
              whileHover="hover"
              className="inline-flex items-center gap-1 bg-[#023E84] text-[#DEF0FF] text-[12px] px-3 py-1 rounded-full mb-4 cursor-pointer self-center lg:self-start"
            >
              <ShieldPlus size={14} fill="#DEF0FF" className="text-[#023E84]" />
              Who This Is For
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={itemVariants}
              className="text-[24px] sm:text-[28px] md:text-[32px] font-bold text-[#023E84] leading-tight lg:text-[42px] tracking-tight"
            >
              Is This Treatment{" "}
              <motion.span
                className="text-[#FF6D00] block sm:inline"
                whileHover={{
                  scale: 1.05,
                  textShadow: "0 0 8px rgba(255,109,0,0.3)",
                }}
              >
                Right for You?
              </motion.span>
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-[#3A3A3A] text-[16px] lg:text-[18px] mt-2 mb-6 mx-auto lg:mx-0 lg:max-w-lg"
            >
              If stress, recurring health issues, or incomplete healing are part
              of your life, this may help.
            </motion.p>

            {/* IMAGE - mobile/tablet only, hidden on desktop */}
            <motion.div
              className="rounded-3xl overflow-hidden mb-6 lg:hidden"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <motion.img
                src={personImg}
                alt="Patient"
                className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover object-center cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>

            {/* Checklist - 2 columns on tablet, 1 column on mobile and desktop */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <CheckItem
                icon={Brain}
                text="Feel mentally exhausted or stressed"
                checkItemVariants={checkItemVariants}
                iconVariants={iconVariants}
              />
              <CheckItem
                icon={RefreshCcw}
                text="Have recurring or chronic health problems"
                checkItemVariants={checkItemVariants}
                iconVariants={iconVariants}
              />
              <CheckItem
                icon={Shield}
                text="Tried treatments with only temporary relief"
                checkItemVariants={checkItemVariants}
                iconVariants={iconVariants}
              />
              <CheckItem
                icon={Sparkles}
                text="Want natural, long-term healing"
                checkItemVariants={checkItemVariants}
                iconVariants={iconVariants}
              />
            </motion.div>

            {/* Suitable for */}
            <motion.div className="mt-6" variants={itemVariants}>
              <p className="text-[#023E84] text-start md:text-center lg:text-start font-semibold mb-3">
                Suitable For
              </p>

              <motion.div
                className="flex flex-wrap gap-3 justify-start md:justify-center lg:justify-start"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Pill label="Children" pillVariants={pillVariants} />
                <Pill label="Adults" pillVariants={pillVariants} />
                <Pill label="Elderly" pillVariants={pillVariants} />
                <Pill
                  label="Acute & Chronic Conditions"
                  pillVariants={pillVariants}
                />
              </motion.div>
            </motion.div>

            {/* CTA */}
            <motion.div variants={itemVariants}>
  <motion.button
    onClick={openModal}
    whileHover={{
      scale: 1.02,
      boxShadow: "0 10px 25px -5px rgba(255, 109, 0, 0.3)",
    }}
    whileTap={{ scale: 0.98 }}
    className="group
      w-full 
      md:mx-auto 
      lg:mx-0 
      max-w-lg
      bg-[#FF6D00] 
      text-black 
      font-bold 
      text-[16px] lg:text-[22px]
      px-5 sm:px-6 
      py-2.5 
      rounded-xl 
      mt-6 
      flex items-center justify-center gap-2 
      hover:bg-[#e66200] 
      transition-colors duration-300 
      cursor-pointer"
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

    Begin Your Consultation
  </motion.button>
</motion.div>
          </motion.div>

          {/* IMAGE - desktop only with responsive height */}
          <motion.div
            className="hidden lg:block rounded-2xl overflow-hidden order-2 lg:order-1"
            variants={leftImageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <motion.img
              src={personImg}
              alt="Patient"
              className="w-full h-full min-h-[500px] lg:min-h-[550px] xl:min-h-[600px] object-cover object-center cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

// CheckItem
const CheckItem = ({ icon: Icon, text, checkItemVariants, iconVariants }) => (
  <motion.div
    variants={checkItemVariants}
    whileHover="hover"
    className="bg-[#FFFFFF] rounded-lg px-4 py-3 flex gap-3 text-left cursor-pointer w-full"
  >
    <motion.div variants={iconVariants} whileHover="hover">
      <Icon className="text-[#023E84] flex-shrink-0 mt-[2px]" size={20} />
    </motion.div>
    <motion.p
      className="text-[#023E84] text-[16px] font-medium"
      whileHover={{ color: "#FF6D00" }}
      transition={{ duration: 0.2 }}
    >
      {text}
    </motion.p>
  </motion.div>
);

// Pill
const Pill = ({ label, pillVariants }) => (
  <motion.div
    variants={pillVariants}
    whileHover="hover"
    className="border bg-[#FFFFFF80] border-[#023E84] text-[#023E84] font-medium px-4 py-1 rounded-lg text-[14px] cursor-pointer"
  >
    {label}
  </motion.div>
);

export default WhoItsForSection;