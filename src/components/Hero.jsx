import { motion } from "framer-motion";

import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";
import { AkilaImg } from "../assets";

const Hero = () => {
  return (
    <section className={`relative w-full h-screen mx-auto`}>
      <div
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        {/* Left side: Image + vertical line */}
        <div className="flex flex-col justify-center items-center mt-5">
          {/* Circular image */}
          <div className="w-32  h-32  rounded-full overflow-hidden border-4 border-[#915EFF] mb-3">
            <img
       src={AkilaImg}
              alt="Akila"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Purple dot */}
          <div className="w-5 h-5 rounded-full bg-[#915EFF]" />

          {/* Vertical gradient line */}
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        {/* Right side: Text content */}
        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className="text-[#915EFF]">Akila</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            A Data Science enthusiast and full-stack developer
            <br className="sm:block hidden" />
            Building AI-powered solutions and modern web applications.
          </p>
        </div>
      </div>

      {/* 3D Canvas */}
      <ComputersCanvas />

      {/* Scroll indicator */}
      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
