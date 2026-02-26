import {
  Heart,
  TrendingUp,
  Search,
  ClipboardList,
  Shield,
  ShieldPlus,
  ArrowRight,
} from "lucide-react";
import consultImg from "../../assets/approachSection/OurApproach.webp";
import { useLeadModal } from "../../context/LeadModalContext";
import { motion } from "framer-motion";

const ApproachSection = () => {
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
    visible: { opacity: 1, y: 0 },
  };

  const leftContentVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  const rightImageVariants = {
    hidden: { opacity: 0, x: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        delay: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    hover: {
      x: 10,
      backgroundColor: "#ffffff",
      boxShadow: "0 10px 25px -5px rgba(2, 62, 132, 0.2)",
      borderColor: "#FF6D00",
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

  return (
    <motion.section
      id="approach"
      className="bg-[#023E841A] py-10 lg:py-12 xl:py-14"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-16">
        <motion.div
          className="lg:bg-[#DDE4EC] lg:rounded-3xl lg:p-8 xl:p-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid lg:grid-cols-2 gap-8 xl:gap-12 lg:items-stretch">
            {/* LEFT CONTENT */}
            <motion.div
              className="text-center lg:text-left flex flex-col lg:justify-center"
              variants={leftContentVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {/* Tag */}
              <motion.div
                variants={itemVariants}
                className="flex justify-center lg:justify-start"
              >
                <motion.div
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "#FF6D00",
                    color: "#0D3F7A",
                  }}
                  className="inline-flex items-center gap-2 bg-[#0D3F7A] text-[#DEF0FF] text-[12px] px-3 py-1 rounded-full mb-4 cursor-pointer"
                >
                  <ShieldPlus
                    size={14}
                    fill="#DEF0FF"
                    className="text-[#0D3F7A]"
                  />
                  Our Approach
                </motion.div>
              </motion.div>

              {/* Heading */}
              <motion.h2
                variants={itemVariants}
                className="text-[22px] xs:text-[25px] sm:text-[28px] md:text-[32px] lg:text-[45px] font-bold text-[#0D3F7A] leading-snug px-2 xs:px-4 lg:px-0"
              >
                <motion.span
                  className="text-[#FF6D00] inline-block"
                  whileHover={{
                    scale: 1.1,
                    textShadow: "0 0 8px rgba(255,109,0,0.3)",
                  }}
                >
                  True Healing
                </motion.span>{" "}
                Starts Beneath the{" "}
                <motion.span
                  className="underline decoration-[#FF6D00] xs:inline inline-block"
                  whileHover={{ scale: 1.05 }}
                >
                  Symptoms
                </motion.span>
              </motion.h2>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="text-[#3A3A3A] text-[13px] xs:text-[14px] sm:text-[15px] lg:text-[18px] mt-2 sm:mt-3 mb-4 sm:mb-6 max-w-md mx-auto lg:mx-0"
              >
                We listen first and treat from the root because no two patients
                are the same.
              </motion.p>

              {/* Cards - This will take available space */}
              <motion.div
                className="space-y-3 sm:space-y-4 "
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <FeatureCard
                  icon={Heart}
                  title="Understanding You"
                  text="We take time to understand your mental and emotional state."
                  variants={cardVariants}
                  iconVariants={iconVariants}
                />
                <FeatureCard
                  icon={TrendingUp}
                  title="Stress & Lifestyle Patterns"
                  text="We identify stress triggers and lifestyle imbalances."
                  variants={cardVariants}
                  iconVariants={iconVariants}
                />
                <FeatureCard
                  icon={Search}
                  title="Symptom & Cause Mapping"
                  text="We study physical symptoms and their root causes."
                  variants={cardVariants}
                  iconVariants={iconVariants}
                />
                <FeatureCard
                  icon={ClipboardList}
                  title="Complete Health History"
                  text="We consider your entire health journey before treatment."
                  variants={cardVariants}
                  iconVariants={iconVariants}
                />
              </motion.div>

              {/* CTA */}
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <button
                  onClick={openModal}
                  className="group w-full sm:w-auto lg:w-full bg-[#FF6D00] text-black text-[16px] lg:text-[22px] font-bold px-6 xs:px-8 md:px-16 py-2 sm:py-2 rounded-xl mt-5 flex items-center justify-center gap-2 mx-auto lg:mx-0 hover:bg-[#e66200] transition-colors duration-300 cursor-pointer"
                >
                  <motion.div
                    animate={{ x: [-6, 5, -6] }}
                    whileHover={{ x: 8 }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.6,
                      ease: "easeInOut",
                    }}
                  >
                    <ArrowRight
                      size={22}
                      strokeWidth={2.5}
                      className="transition-colors duration-300 group-hover:text-white"
                    />
                  </motion.div>{" "}
                  Begin Your Consultation
                </button>
              </motion.div>
            </motion.div>

            {/* RIGHT IMAGE - Fixed for all screen sizes */}
            <motion.div
              className="lg:mt-0 lg:h-full"
              variants={rightImageVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div
                className="rounded-xl sm:rounded-2xl overflow-hidden shadow-lg lg:shadow-none lg:h-full"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.img
                  src={consultImg}
                  alt="Consultation"
                  className="w-full h-[390px] sm:h-[440px]  lg:h-full object-cover cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

const FeatureCard = ({ icon: Icon, title, text, variants, iconVariants }) => (
  <motion.div
    variants={variants}
    whileHover="hover"
    className="border border-[#023E84] rounded-lg sm:rounded-xl p-3 sm:p-4  lg:bg-transparent text-left cursor-pointer"
  >
    <div className="flex items-start gap-2 sm:gap-3">
      <motion.div
        className="flex-shrink-0"
        variants={iconVariants}
        whileHover="hover"
      >
        <Icon className="text-[#023E84]" size={20} />
      </motion.div>

      <div className="flex flex-col flex-1">
        <motion.h4
          className="text-[#000000] font-bold text-[18px]  leading-tight"
          whileHover={{ color: "#FF6D00" }}
          transition={{ duration: 0.2 }}
        >
          {title}
        </motion.h4>
        <p className="text-[#000000] text-[15px] mt-2 sm:mt-1 leading-snug">
          {text}
        </p>
      </div>
    </div>
  </motion.div>
);

export default ApproachSection;
