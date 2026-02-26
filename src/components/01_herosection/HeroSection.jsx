import heroImg from "../../assets/heroSection/HeroImg1.webp";
import { Brain, UserCheck, ShieldCheck, UserRoundCheck } from "lucide-react";
import { useLeadModal } from "../../context/LeadModalContext";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  const { openModal } = useLeadModal();

  // Animation variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const featureItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <>
      {/* ANNOUNCEMENT BAR */}
      {/* ANNOUNCEMENT BAR */}
<motion.div
  initial={{ y: -100 }}
  animate={{ y: 0 }}
  transition={{ duration: 0.6 }}
  className="bg-[#023E84] overflow-hidden py-2"
>
  <div className="flex animate-ticker whitespace-nowrap">
    {[...Array(6)].map((_, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: i * 0.1 }}
        className="px-8 text-[#FF6D00] font-medium shrink-0 flex items-center gap-1"
      >
        Personalized Homoeopathic Consultations Available! Book Your
        Consultation Now 
        <span className="text-[#FF6D00] text-base sm:text-lg" role="img" aria-label="pointing">
          👉
        </span>
      </motion.span>
    ))}
  </div>
</motion.div>
      {/* HERO */}
      <section className="bg-[#DEF0FF] px-6 sm:px-6 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto">
          {/* flex-col-reverse for mobile, md:flex-row for tablet and desktop */}
          <div className="flex flex-col-reverse md:flex-row gap-6 sm:gap-8 items-center">
            {/* IMAGE (left on tablet and desktop) */}
            <motion.img
              src={heroImg}
              alt="consultation"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl w-full h-[240px] xs:h-[220px] sm:h-[260px] md:h-[320px] lg:h-[400px] object-cover md:w-1/2 cursor-pointer"
            />

            {/* TEXT */}
            <motion.div
              className="md:w-1/2 text-center md:text-left px-2 "
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.h1
                variants={itemVariants}
                className="text-[32px]  lg:text-[45px] font-bold text-[#023E84] leading-tight"
              >
                <span className="block ">Homoeopathy That</span>

                <span className="block lg:inline  text-[#FF6D00]">
                  Heals From the Root,
                </span>

                <span className="block lg:inline lg:underline decoration-[#FF6D00] ">
                  Not Just
                </span>

                <span className="block lg:inline  underline decoration-[#FF6D00]">
                  {" "}
                  The Symptoms.
                </span>
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="text-[#3A3A3A] mt-3 sm:mt-4 text-[16px] lg:text-[28px] tracking-wide"
              >
                Personalized homoeopathic care that addresses mental stress and
                treats the root cause, not just the symptoms.
              </motion.p>

              <motion.div variants={itemVariants}>
                <motion.button
                  onClick={openModal}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 10px 25px -5px rgba(255, 109, 0, 0.3)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="group mt-4 mx-auto lg:mx-0 sm:mt-5 bg-[#FF6D00] text-black font-bold text-[16px] lg:text-[22px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl hover:bg-[#e66200] transition-colors duration-300 cursor-pointer w-full max-w-lg flex items-center justify-center gap-2"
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
                  Book Your Consultation
                </motion.button>
              </motion.div>
            </motion.div>
          </div>

          {/* FEATURE STRIP */}
          <motion.div
            className="bg-[#C8DDF2] md:bg-transparent rounded-xl py-2 px-3 sm:px-4 mt-6 sm:mt-8 lg:mt-12"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.div
              className="grid grid-cols-3 text-center items-start gap-2 sm:gap-4"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >

              <motion.div
                variants={featureItemVariants}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.2 },
                }}
                className="flex flex-col items-center gap-1 sm:gap-2 cursor-pointer"
              >
                <Brain
                  size={22}
                  className="text-[#0B3C6D] xs:w-[24px] xs:h-[24px] sm:w-[26px] sm:h-[26px] lg:w-[40px]"
                />
                <p className="text-[12px] xs:text-xs sm:text-sm lg:text-[20px] text-gray-800">
                  Mental health focused approach
                </p>
              </motion.div>
              <motion.div
                variants={featureItemVariants}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.2 },
                }}
                className="flex flex-col items-center gap-1 sm:gap-2 cursor-pointer"
              >
                <UserRoundCheck
                  size={22}
                  className="text-[#0B3C6D] xs:w-[24px] xs:h-[24px] sm:w-[26px] sm:h-[26px]"
                />
                <p className="text-[12px] xs:text-xs sm:text-sm lg:text-[20px] text-gray-800">
                  Individualized treatment
                </p>
              </motion.div>

              

              <motion.div
                variants={featureItemVariants}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.2 },
                }}
                className="flex flex-col items-center gap-1 sm:gap-2 cursor-pointer"
              >
                <ShieldCheck
                  size={22}
                  className="text-[#0B3C6D] xs:w-[24px] xs:h-[24px] sm:w-[26px] sm:h-[26px]"
                />
                <p className="text-[12px] xs:text-xs sm:text-sm lg:text-[20px] text-gray-800">
                  Experienced homoeopathic doctors
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
