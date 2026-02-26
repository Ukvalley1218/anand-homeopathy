import { MapPin, Clock, Video, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import bgImg from "../../assets/ctaSection/bg.webp";
import { useLeadModal } from "../../context/LeadModalContext";

const CTASection = () => {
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

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        type: "spring",
        stiffness: 100,
      },
    },
    hover: {
      y: -5,
      boxShadow: "0 25px 35px -15px rgba(255, 109, 0, 0.4)",
      borderColor: "#FF6D00",
      transition: { duration: 0.3 },
    },
  };

  const optionItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    hover: {
      x: 10,
      backgroundColor: "rgba(255, 109, 0, 0.1)",
      borderRadius: "8px",
      padding: "8px",
      transition: { duration: 0.2 },
    },
  };

  const iconVariants = {
    hover: {
      scale: 1.2,
      rotate: 360,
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
        delay: 0.3,
      },
    },
    hover: {
      scale: 1.05,
      boxShadow: "0 15px 30px -8px rgba(255, 109, 0, 0.5)",
      transition: { duration: 0.2 },
    },
    tap: { scale: 0.98 },
  };

  const addressVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: 0.6,
      },
    },
    hover: {
      color: "#FFFFFF",
      transition: { duration: 0.2 },
    },
  };

  return (
    <motion.section
      className="relative px-4 sm:px-6 py-10 sm:py-14 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImg})` }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      {/* Overlay with fade animation */}
      <motion.div
        className="absolute inset-0 bg-black/50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      ></motion.div>

      {/* Content - Single responsive design */}
      <motion.div
        className="relative z-10 max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div
          variants={cardVariants}
          whileHover="hover"
          className="bg-[#023E84F2] text-white rounded-2xl sm:rounded-3xl border border-[#FF6D00] p-5 sm:p-8 lg:p-12 text-center shadow-xl cursor-pointer"
        >
          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-[25px] lg:text-[45px] font-bold leading-tight"
          >
            You don't need another{" "}
            <motion.span
              className="text-[#FF6D00] inline-block"
              whileHover={{
                scale: 1.05,
                textShadow: "0 0 10px rgba(255,109,0,0.5)",
              }}
            >
              temporary solution
            </motion.span>
            <br />
            You need a doctor who{" "}
            <motion.span
              className="underline decoration-[#FF6D00] font-bold lg:font-bold inline-block"
              whileHover={{
                scale: 1.05,
                color: "#FF6D00",
              }}
            >
              truly listens
            </motion.span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-[#FFFFFF] text-[16px] lg:text-[18px] mt-3 sm:mt-4 max-w-xl mx-auto text-center"
          >
            Take the first step toward real, long-term healing with personalised
            homoeopathic care.
          </motion.p>

          {/* CTA Button */}
         {/* CTA Button */}
<motion.div>
  <motion.button
    onClick={openModal}
    whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(255, 109, 0, 0.3)" }}
    whileTap={{ scale: 0.98 }}
    className="group mx-auto w-full max-w-lg bg-[#FF6D00] text-black font-bold text-[16px] lg:text-[22px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl mt-5 sm:mt-6 hover:bg-[#e66200] transition-colors duration-300 cursor-pointer flex items-center justify-center gap-2"
  >
    <motion.div
      animate={{ x: [0, 8, 0] }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        repeatType: "loop",
        ease: "easeInOut"
      }}
      whileHover={{ x: 12 }}
    >
      <ArrowRight
        size={22}
        strokeWidth={2.5}
        className="transition-colors duration-300 group-hover:text-white"
      />
    </motion.div>
    Begin Your Healing Process
  </motion.button>
</motion.div>

          {/* Consultation options - Responsive grid with centered items */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8 max-w-2xl mx-auto"
            variants={containerVariants}
          >
            <motion.div
              variants={optionItemVariants}
              whileHover="hover"
              className="flex items-center gap-4 cursor-pointer group lg:justify-center sm:justify-center w-full"
            >
              <motion.div variants={iconVariants} whileHover="hover">
                <Video
                  size={18}
                  className="flex-shrink-0 group-hover:text-[#FF6D00] transition-colors"
                />
              </motion.div>
              <div className="text-left">
                <motion.p
                  className="font-bold text-[14px] lg:text-[16px]"
                  whileHover={{ color: "#FF6D00" }}
                  transition={{ duration: 0.2 }}
                >
                  Online Consultation
                </motion.p>
                <p className="text-[#FFFFFF] text-[12px] lg:text-[14px]">
                  From the comfort of your home
                </p>
              </div>
            </motion.div>

            {/* Divider for mobile - visible only on small screens */}
            <motion.div
              className="block sm:hidden border-t border-[#DEF0FF0D] col-span-1"
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            ></motion.div>

            <motion.div
              variants={optionItemVariants}
              whileHover="hover"
              className="flex items-center gap-4 cursor-pointer group lg:justify-center sm:justify-center w-full"
            >
              <motion.div variants={iconVariants} whileHover="hover">
                <MapPin
                  size={18}
                  className="flex-shrink-0 group-hover:text-[#FF6D00] transition-colors"
                />
              </motion.div>
              <div className="text-left">
                <motion.p
                  className="font-bold text-[14px] lg:text-[16px]"
                  whileHover={{ color: "#FF6D00" }}
                  transition={{ duration: 0.2 }}
                >
                  In-Clinic Consultation
                </motion.p>
                <p className="text-[#FFFFFF] text-[12px] lg:text-[14px]">
                  Face-to-face detailed assessment
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Vertical divider for desktop - positioned between grid items */}
          <motion.div
            className="hidden sm:block relative max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#DEF0FF0D] -translate-x-1/2"></div>
          </motion.div>

          {/* Divider */}
          <motion.div
            className="border-t border-white/20 my-5 sm:my-6"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          />

          {/* Address & Timing */}
          <motion.div
            className="text-xs sm:text-[13px] text-white/80 space-y-3 max-w-2xl mx-auto"
            variants={containerVariants}
          >
            <motion.div
              variants={addressVariants}
              whileHover="hover"
              className="flex gap-2 cursor-pointer group justify-center sm:justify-center max-w-[500px] mx-auto"
            >
              <motion.div
                whileHover={{ scale: 1.2, color: "#FF6D00" }}
                transition={{ duration: 0.2 }}
              >
                <MapPin
                  size={16}
                  className="flex-shrink-0 mt-0.5 group-hover:text-[#FF6D00]"
                />
              </motion.div>
              <motion.p
                className="text-[14px] text-center "
                whileHover={{ color: "#FFFFFF" }}
              >
                Anand Homoeopathy, Shop No. 3, Ved Niwas, Dhamankar Corner,
                Trimbak Road, Nashik - 422002
              </motion.p>
            </motion.div>

            <motion.div
              variants={addressVariants}
              whileHover="hover"
              className="flex gap-2 justify-center sm:justify-center cursor-pointer group"
            >
              <motion.div
                whileHover={{ scale: 1.2, color: "#FF6D00" }}
                transition={{ duration: 0.2 }}
              >
                <Clock
                  size={16}
                  className="flex-shrink-0 group-hover:text-[#FF6D00]"
                />
              </motion.div>
              <motion.p
                className="text-[14px]"
                whileHover={{ color: "#FFFFFF" }}
              >
                Monday - Saturday | 11 AM - 6 PM
              </motion.p>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default CTASection;
