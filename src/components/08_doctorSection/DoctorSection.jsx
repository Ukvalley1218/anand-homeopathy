import { ArrowRight, ShieldPlus } from "lucide-react";
import { motion } from "framer-motion";

import doctor1 from "../../assets/DoctorSection/Doctor_y.webp";
// import doctor1 from "../../assets/DoctorSection/Doctor_x.png";
//import doctor1 from "../../assets/DoctorSection/DrAnand-3.webp";
import doctor2 from "../../assets/DoctorSection/Doctor6.webp";
import { useLeadModal } from "../../context/LeadModalContext";

const DoctorsSection = () => {
  const { openModal } = useLeadModal();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  const doctorRowVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: -50, scale: 0.9 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        type: "spring",
        stiffness: 100,
      },
    },
    hover: {
      scale: 1.02,
      boxShadow: "0 25px 30px -15px rgba(0, 0, 0, 0.4)",
      transition: { duration: 0.3 },
    },
  };

  const imageReverseVariants = {
    hidden: { opacity: 0, x: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        type: "spring",
        stiffness: 100,
      },
    },
    hover: {
      scale: 1.02,
      boxShadow: "0 25px 30px -15px rgba(0, 0, 0, 0.4)",
      transition: { duration: 0.3 },
    },
  };

  const infoVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        delay: 0.2,
      },
    },
    hover: {
      y: -5,
      boxShadow: "0 20px 30px -10px rgba(255, 109, 0, 0.3)",
      borderColor: "#FF6D00",
      transition: { duration: 0.3 },
    },
  };

  const infoReverseVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.7,
        delay: 0.2,
      },
    },
    hover: {
      y: -5,
      boxShadow: "0 20px 30px -10px rgba(255, 109, 0, 0.3)",
      borderColor: "#FF6D00",
      transition: { duration: 0.3 },
    },
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    hover: {
      x: 10,
      color: "#FF6D00",
      transition: { duration: 0.2 },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.8,
      },
    },
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px -5px rgba(255, 109, 0, 0.4)",
      transition: { duration: 0.2 },
    },
    tap: { scale: 0.98 },
  };

  return (
    <motion.section
      className="bg-[#023E84] px-6 sm:px-6 md:px-6 py-8 sm:py-10 md:py-12 lg:py-14"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="w-full md:max-w-5xl lg:max-w-7xl mx-auto text-center text-white"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Tag */}
        <motion.div
          variants={tagVariants}
          whileHover="hover"
          className="inline-flex items-center gap-2 bg-[#DEF0FF] text-[#023E84] text-[10px] sm:text-[12px] md:text-[14px] px-2 sm:px-3 md:px-4 py-1 rounded-full mb-3 sm:mb-4 md:mb-6 cursor-pointer"
        >
          <ShieldPlus
            size={12}
            fill="#023E84"
            className="text-[#DEF0FF] sm:w-[14px] sm:h-[14px] md:w-[16px] md:h-[16px]"
          />
          Meet The Doctors
        </motion.div>

        <motion.h2
          variants={itemVariants}
          className="text-[22px] sm:text-[28px] md:text-[38px] lg:text-[45px] font-bold leading-tight"
        >
          <motion.span
            className="text-[#FF6D00] inline-block"
            whileHover={{
              scale: 1.05,
              textShadow: "0 0 10px rgba(255,109,0,0.5)",
            }}
          >
            Meet the Doctors
          </motion.span>{" "}
          Behind Your Healing
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-white text-[14px] sm:text-[16px] md:text-[18px] lg:text-[18px] mt-2 mb-6 sm:mb-8 md:mb-10 lg:mb-10"
        >
          Experience, empathy, and personalised homoeopathic care.
        </motion.p>

        {/* Doctor 1 */}
        <DoctorRow
          image={doctor1}
          reverseDesktop
          name="Dr. Gautam Tathed"
          degree="M.D. (Hom), BHMS"
          points={[
            "8+ years of clinical experience in homoeopathic practice",
            "Specializes in understanding the mind body connection behind illness",
            "Known for a deeply analytical and personalized treatment approach",
            "Follows a patient centric philosophy, focusing on long term healing",
          ]}
          rowVariants={doctorRowVariants}
          imageVariants={imageReverseVariants}
          infoVariants={infoReverseVariants}
          listItemVariants={listItemVariants}
        />

        {/* Doctor 2 */}
        <DoctorRow
          image={doctor2}
          name="Dr. Leena Tathed"
          degree="BHMS"
          points={[
            "7+ years of clinical experience in homoeopathic practice",
            "Known for a gentle and holistic approach, especially for women and children",
            "Focuses on emotional health and lifestyle balance to support sustainable healing",
            "Emphasizes long term recovery through patient understanding",
          ]}
          rowVariants={doctorRowVariants}
          imageVariants={imageVariants}
          infoVariants={infoVariants}
          listItemVariants={listItemVariants}
        />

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
      mt-2 
      hover:bg-[#e66200] 
      transition-colors duration-300 
      cursor-pointer 
      flex items-center justify-center gap-2"
  >
    <motion.div
      className="flex items-center"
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
    </motion.div>
      Consult With Our Doctors
  </motion.button>
</motion.div>
      </motion.div>
    </motion.section>
  );
};

const DoctorRow = ({
  image,
  name,
  degree,
  points,
  reverseDesktop,
  rowVariants,
  imageVariants,
  infoVariants,
  listItemVariants,
}) => (
  <motion.div
    variants={rowVariants}
    className={`flex flex-col md:flex-row md:items-stretch gap-4 sm:gap-6 md:gap-8 mb-6 sm:mb-8 md:mb-10 ${
      reverseDesktop ? "md:flex-row-reverse" : ""
    }`}
  >
    {/* Image column — matches height of info column */}
    <motion.div
      className="w-full md:w-[45%]"
      variants={imageVariants}
      whileHover="hover"
    >
      <DoctorImage img={image} />
    </motion.div>

    {/* Info column — defines height */}
    <motion.div
      className="w-full md:w-[55%]"
      variants={infoVariants}
      whileHover="hover"
    >
      <DoctorInfo
        name={name}
        degree={degree}
        points={points}
        listItemVariants={listItemVariants}
      />
    </motion.div>
  </motion.div>
);

const DoctorImage = ({ img }) => (
  <motion.div
    className="h-full w-full max-w-md mx-auto md:max-w-none"
    whileHover={{ scale: 1.02 }}
    transition={{ duration: 0.3 }}
  >
    <motion.img
      src={img}
      alt="Doctor"
      className="w-full h-full object-cover rounded-xl sm:rounded-2xl" // Removed aspect ratio and max-height
      style={{ borderRadius: '1rem' }}
      loading="lazy"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.5 }}
    />
  </motion.div>
);

const DoctorInfo = ({ name, degree, points, listItemVariants }) => (
  <motion.div
    className="bg-[#0E4A93] rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-8 text-left border border-[#FF6D0026] h-full flex flex-col cursor-pointer"
    whileHover={{ borderColor: "#FF6D00" }}
    transition={{ duration: 0.2 }}
  >
    <motion.h3
      className="font-bold text-[20px] sm:text-[24px] md:text-[32px] lg:text-[36px] leading-tight"
      whileHover={{ color: "#FF6D00" }}
      transition={{ duration: 0.2 }}
    >
      {name}
    </motion.h3>
    <motion.p
      className="text-white/70 mb-2 sm:mb-3 md:mb-6 text-[16px] sm:text-[18px] md:text-[22px] lg:text-[24px]"
      whileHover={{ color: "#FFFFFF" }}
      transition={{ duration: 0.2 }}
    >
      {degree}
    </motion.p>

    <ul className="md:space-y-4 lg:space-y-6 text-[14px] sm:text-[15px] md:text-[20px] lg:text-[22px] xl:text-[24px] list-disc pl-6 flex-1 text-[#FFFFFF]">
      {points.map((p, i) => (
        <motion.li
          key={i}
          variants={listItemVariants}
          whileHover="hover"
          className="px-2 cursor-pointer"
        >
          {p}
        </motion.li>
      ))}
    </ul>
  </motion.div>
);

export default DoctorsSection;