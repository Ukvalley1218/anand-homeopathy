import { ArrowRight, ShieldPlus } from "lucide-react";

import stressImg from "../../assets/conditionSection/condition_img1.webp";
import sleepImg from "../../assets/conditionSection/condition_img2.webp";
import hormoneImg from "../../assets/conditionSection/condition_img3.webp";
import digestiveImg from "../../assets/conditionSection/condition_img4.webp";
import skinImg from "../../assets/conditionSection/condition_img5.webp";
import headacheImg from "../../assets/conditionSection/condition_img6.webp";
import lifestyleImg from "../../assets/conditionSection/condition_img7.webp";
import chronicImg from "../../assets/conditionSection/condition_img8.webp";

import { useLeadModal } from "../../context/LeadModalContext";
import { motion } from "framer-motion";

const ConditionsSection = () => {
  const { openModal } = useLeadModal();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
    hover: {
      y: -10,
      scale: 1.05,
      boxShadow: "0 20px 30px -10px rgba(2, 62, 132, 0.4)",
      transition: { duration: 0.2 },
    },
  };

  const imageVariants = {
    hover: {
      scale: 1.1,
      transition: { duration: 0.3 },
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

  const highlightVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: 0.8,
      },
    },
  };

  return (
    <motion.section
      id="conditions"
      className="bg-[#023E841A] px-6 py-10 lg:py-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="mx-auto lg:max-w-5xl text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Tag - mobile exact */}
        <motion.div
          variants={tagVariants}
          whileHover="hover"
          className="inline-flex items-center gap-2 bg-[#023E84] text-[#DEF0FF] text-[12px] lg:text-[16px] px-3 py-1 rounded-full mb-4 cursor-pointer"
        >
          <ShieldPlus size={14} fill="#DEF0FF" className="text-[#023E84]" />
          Conditions We Address
        </motion.div>

        {/* Heading - mobile exact */}
        <motion.h2
          variants={itemVariants}
          className="text-[25px] font-bold text-[#023E84] leading-snug lg:text-[40px]"
        >
          Health Concerns We{" "}
          <motion.span
            className="text-[#FF6D00] block sm:inline"
            whileHover={{
              scale: 1.05,
              textShadow: "0 0 8px rgba(255,109,0,0.3)",
            }}
          >
            Commonly Address
          </motion.span>
        </motion.h2>

        {/* Subtitle - mobile exact */}
        <motion.p
          variants={itemVariants}
          className="text-[#3A3A3A] text-[15px] lg:text-[18px] mt-2 mb-8 lg:max-w-2xl mx-auto"
        >
          Treatment is guided by your unique condition, not a standard disease
          list.
        </motion.p>

        {/* Cards grid - mobile exact (2 columns), adjusts on larger screens */}
        <motion.div
          className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 lg:gap-6"
          variants={containerVariants}
        >
          <ConditionCard
            img={stressImg}
            label="Stress, anxiety & emotional imbalance"
            cardVariants={cardVariants}
            imageVariants={imageVariants}
          />
          <ConditionCard
            img={sleepImg}
            label="Sleep disturbances"
            cardVariants={cardVariants}
            imageVariants={imageVariants}
          />
          <ConditionCard
            img={hormoneImg}
            label="Hormonal imbalance"
            cardVariants={cardVariants}
            imageVariants={imageVariants}
          />
          <ConditionCard
            img={digestiveImg}
            label="Digestive issues"
            cardVariants={cardVariants}
            imageVariants={imageVariants}
          />
          <ConditionCard
            img={skinImg}
            label="Skin concerns"
            cardVariants={cardVariants}
            imageVariants={imageVariants}
          />
          <ConditionCard
            img={headacheImg}
            label="Headaches & migraines"
            cardVariants={cardVariants}
            imageVariants={imageVariants}
          />
          <ConditionCard
            img={lifestyleImg}
            label="Lifestyle-related disorders"
            cardVariants={cardVariants}
            imageVariants={imageVariants}
          />
          <ConditionCard
            img={chronicImg}
            label="Recurrent or chronic complaints"
            cardVariants={cardVariants}
            imageVariants={imageVariants}
          />
        </motion.div>

        {/* Highlight text - mobile exact */}
        <motion.div
          className="mt-10 border-t border-[#023E8440] pt-6 max-w-3xl mx-auto px-4 sm:px-0"
          variants={highlightVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.p
            className="text-[20px] md:text-[26px] lg:text-[32px]"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <motion.span
              className="text-[#FF6D00] font-bold inline-block"
              whileHover={{
                scale: 1.1,
                textShadow: "0 0 8px rgba(255,109,0,0.3)",
              }}
            >
              Personalized care
            </motion.span>{" "}
            <span className="text-[#000000]">
              that treats you, not a diagnosis.
            </span>
          </motion.p>
        </motion.div>

        {/* CTA - mobile exact */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <button
            onClick={openModal}
            className=" group w-full sm:w-auto sm:px-8 md:px-16 bg-[#FF6D00] text-black text-[16px] lg:text-[24px] font-bold py-2.5 rounded-xl mt-6 flex items-center justify-center gap-2 mx-auto hover:bg-[#e65f00] transition-colors duration-300 cursor-pointer "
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
                size={20}
                strokeWidth={2.5}
                className="transition-colors duration-300 group-hover:text-white"
              />
            </motion.div>{" "}
            Book Your Consultation
          </button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

const ConditionCard = ({ img, label, cardVariants, imageVariants }) => (
  <motion.div
    variants={cardVariants}
    whileHover="hover"
    className="bg-[#023E84] rounded-xl text-white cursor-pointer overflow-hidden"
  >
    {/* 👇 Padding only for image */}
    <div className="p-4 pb-2">
      <motion.div
        className="rounded-lg overflow-hidden aspect-square"
        variants={imageVariants}
      >
        <motion.img
          src={img}
          alt={label}
          className="w-full h-full object-cover"
          loading="lazy"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </div>

    {/* 👇 Label without same padding */}
    <motion.p
      className="px-2 pb-3 text-[14px] font-medium leading-snug"
      whileHover={{ color: "#FF6D00" }}
      transition={{ duration: 0.2 }}
    >
      {label}
    </motion.p>
  </motion.div>
);

export default ConditionsSection;
