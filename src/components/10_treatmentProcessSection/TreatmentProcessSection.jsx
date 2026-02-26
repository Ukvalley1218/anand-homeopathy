import { ArrowRight, ShieldPlus } from "lucide-react";

import processMobile from "../../assets/treatmentprocess/process_mobile.webp";
import processDesktop from "../../assets/treatmentprocess/image.webp";
import { useLeadModal } from "../../context/LeadModalContext";
import { motion } from "framer-motion";

const TreatmentProcessSection = () => {
  const { openModal } = useLeadModal();
  return (
    <section id="process" className="bg-white px-6 py-10 lg:py-16">
      <div className="max-w-6xl mx-auto text-center">
        {/* Tag */}
        <div className="inline-flex items-center gap-2 bg-[#023E84] text-[#DEF0FF] text-[12px] px-3 py-1 rounded-full mb-4">
          <ShieldPlus size={14} fill="#DEF0FF" className="text-[#023E84]" />
          Treatment Process
        </div>

        {/* Heading */}
        <h2 className="text-[24px] md:text-[32px] lg:text-[45px] font-bold text-[#023E84]">
          The <span className="text-[#FF6D00]">Healing Journey</span> at Anand
          Homoeopathy
        </h2>

        {/* Subtitle */}
        <p className="text-[#3A3A3A] text-[16px] lg:text-[18px] mt-2 mb-10">
          A thoughtful, step-by-step process focused on root-cause healing.
        </p>

        {/* MOBILE IMAGE */}
        <img
          src={processMobile}
          alt="Treatment process"
          className="block md:hidden w-full max-w-sm mx-auto"
        />

        {/* DESKTOP / TABLET IMAGE + CONNECTOR */}
        <div className="hidden md:block relative w-full max-w-5xl mx-auto">
          {/* Dotted connector overlay */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 1000 300"
            preserveAspectRatio="none"
          >
            {/* First connector: Between circle 1 and 2 */}
            <path
              d="M150,110 C220,140 290,170 360,200"
              fill="none"
              stroke="#023E84"
              strokeWidth="3"
              strokeDasharray="8 6"
              strokeLinecap="round"
            />

            {/* Second connector: Between circle 2 and 3 */}
            <path
              d="M430,200 C500,170 570,140 640,110"
              fill="none"
              stroke="#023E84"
              strokeWidth="3"
              strokeDasharray="8 6"
              strokeLinecap="round"
            />

            {/* Third connector: Between circle 3 and 4 */}
            <path
              d="M710,110 C780,140 850,170 920,200"
              fill="none"
              stroke="#023E84"
              strokeWidth="3"
              strokeDasharray="8 6"
              strokeLinecap="round"
            />
          </svg>

          {/* Desktop process image */}
          <img
            src={processDesktop}
            alt="Treatment process"
            className="w-full relative z-10"
          />
        </div>

        {/* CTA */}
        <motion.button
          onClick={openModal}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 10px 25px -5px rgba(255, 109, 0, 0.3)",
          }}
          whileTap={{ scale: 0.98 }}
          className="group mt-10 mx-auto  bg-[#FF6D00] text-black font-bold text-[16px] lg:text-[22px] px-5 sm:px-6 py-2.5 sm:py-2.5 rounded-xl hover:bg-[#e66200] transition-colors duration-300 cursor-pointer w-full max-w-lg flex items-center justify-center gap-2"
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
          </motion.div>
          Begin Your Healing Process
        </motion.button>
      </div>
    </section>
  );
};

export default TreatmentProcessSection;
