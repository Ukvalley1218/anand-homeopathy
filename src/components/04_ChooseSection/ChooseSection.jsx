import {
  User,
  Brain,
  Pill,
  Clock,
  Leaf,
  BadgeCheck,
  ShieldPlus,
  ArrowRight,
} from "lucide-react";
import { useLeadModal } from "../../context/LeadModalContext";
import { motion } from "framer-motion";

const ChooseSection = () => {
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
      scale: 1.03,
      boxShadow: "0 20px 30px -10px rgba(2, 62, 132, 0.25)",
      borderColor: "#FF6D00",
      transition: { duration: 0.2 },
    },
  };

  const iconContainerVariants = {
    hover: {
      backgroundColor: "#023E84",
      rotate: 360,
      transition: { duration: 0.4 },
    },
  };

  const iconVariants = {
    hover: {
      color: "#FF6D00",
      scale: 1.2,
      transition: { duration: 0.2 },
    },
  };

  const titleVariants = {
    hover: {
      color: "#FF6D00",
      transition: { duration: 0.2 },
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
      className="bg-[#F2F5F8] px-6 sm:px-6 py-10 lg:py-12 xl:py-14"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="max-w-7xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Tag */}
        <motion.div
          variants={tagVariants}
          whileHover="hover"
          className="inline-flex items-center gap-2 bg-[#023E84] text-[#DEF0FF] text-[10px] xs:text-[12px] px-2 xs:px-3 py-1 rounded-full mb-3 sm:mb-4 cursor-pointer"
        >
          <ShieldPlus
            size={12}
            fill="#DEF0FF"
            className="xs:w-[14px] xs:h-[14px] text-[#023E84]"
          />
          Why Choose Us
        </motion.div>

        {/* Heading */}
        <motion.h2
          variants={itemVariants}
          className="text-[25px] md:text-[36px] lg:text-[45px] font-bold text-[#023E84] leading-snug px-4"
        >
          Why Choose{" "}
          <motion.span
            className="text-[#FF6D00] "
            whileHover={{
              scale: 1.1,
              textShadow: "0 0 8px rgba(255,109,0,0.3)",
            }}
          >
            Anand Homoeopathy?
          </motion.span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-[#3A3A3A] text-[16px]  mt-2 mb-6 sm:mb-8 lg:mb-10 max-w-xl mx-auto px-3"
        >
          Care that listens, understands, and heals from the root.
        </motion.p>

        {/* Cards grid - Improved tablet layout */}
        {/* Cards grid - 2 columns on mobile, 3 on tablet and desktop */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5 lg:gap-6"
          variants={containerVariants}
        >
          {/* Feature cards will automatically arrange as:
      Row 1: Cards 1, 2
      Row 2: Cards 3, 4  
      Row 3: Cards 5, 6 */}
          <FeatureCard
            icon={User}
            title="Whole Person Treatment"
            text="Mind, emotions, and body are treated together, not separately."
            cardVariants={cardVariants}
            iconContainerVariants={iconContainerVariants}
            iconVariants={iconVariants}
            titleVariants={titleVariants}
          />

          <FeatureCard
            icon={Brain}
            title="Mental Health at the Core"
            text="Because stress and emotional overload silently create disease."
            cardVariants={cardVariants}
            iconContainerVariants={iconContainerVariants}
            iconVariants={iconVariants}
            titleVariants={titleVariants}
          />

          <FeatureCard
            icon={Pill}
            title="Truly Individualized Medicines"
            text="No standard medicines. No copy-paste prescriptions."
            cardVariants={cardVariants}
            iconContainerVariants={iconContainerVariants}
            iconVariants={iconVariants}
            titleVariants={titleVariants}
          />

          <FeatureCard
            icon={Clock}
            title="Time-Driven Consultations"
            text="We give you time. Healing should never be rushed."
            cardVariants={cardVariants}
            iconContainerVariants={iconContainerVariants}
            iconVariants={iconVariants}
            titleVariants={titleVariants}
          />

          <FeatureCard
            icon={Leaf}
            title="Gentle, Natural & Safe"
            text="Non-invasive treatment suitable for all age groups."
            cardVariants={cardVariants}
            iconContainerVariants={iconContainerVariants}
            iconVariants={iconVariants}
            titleVariants={titleVariants}
          />

          <FeatureCard
            icon={BadgeCheck}
            title="Experienced Doctors"
            text="7+ years of trusted clinical experience in personalized care."
            cardVariants={cardVariants}
            iconContainerVariants={iconContainerVariants}
            iconVariants={iconVariants}
            titleVariants={titleVariants}
          />
        </motion.div>

        {/* CTA - Improved sizing */}
        <motion.div
  className="flex justify-center"
  variants={itemVariants}
>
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
      bg-[#FF6D00] 
      text-black 
      font-bold 
      text-[16px] lg:text-[22px]
      px-5 sm:px-6 
      py-2.5 
      rounded-xl 
      mt-6 sm:mt-8 lg:mt-10 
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

    Book Your Consultation
  </motion.button>
</motion.div>
      </motion.div>
    </motion.section>
  );
};

const FeatureCard = ({
  icon: Icon,
  title,
  text,
  cardVariants,
  iconContainerVariants,
  iconVariants,
  titleVariants,
}) => (
  <motion.div
    variants={cardVariants}
    whileHover="hover"
    className="bg-white border border-[#023E841A] rounded-xl p-3 lg:p-4 xs:p-4 text-left cursor-pointer flex flex-col h-full"
  >
    <motion.div
      className="bg-[#FF6D0040] w-8 h-8 xs:w-10 xs:h-10 rounded-md flex items-center justify-center mb-2 xs:mb-3 flex-shrink-0"
      variants={iconContainerVariants}
      whileHover="hover"
    >
      <motion.div variants={iconVariants} whileHover="hover">
        <Icon size={16} className="text-[#023E84] xs:w-[20px] xs:h-[20px]" />
      </motion.div>
    </motion.div>

    <motion.h4
      className="text-[#023E84] font-semibold text-[18px] lg:text-[20px]  leading-snug"
      variants={titleVariants}
      whileHover="hover"
    >
      {title}
    </motion.h4>

    <p className="text-[#023E84] text-[13px] tracking-wide lg:text-[16px]  mt-1 leading-snug opacity-90 flex-grow">
      {text}
    </p>
  </motion.div>
);

export default ChooseSection;
