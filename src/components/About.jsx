// About.jsx
import React from "react";
import Tilt from "react-parallax-tilt"; // ✅ Modern replacement for react-tilt
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

// ServiceCard Component
const ServiceCard = ({ index, title, icon }) => (
  <Tilt
    className="xs:w-[250px] w-full"
    tiltMaxAngleX={45}      // max tilt angle X
    tiltMaxAngleY={45}      // max tilt angle Y
    scale={1.05}            // slight scale on hover
    transitionSpeed={450}   // animation speed
  >
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
        <img src={icon} alt={title} className="w-16 h-16 object-contain" />
        <h3 className="text-white text-[20px] font-bold text-center">
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

// About Section
const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
       I’m an undergraduate Data Science student at SLIIT, passionate about building modern web applications and intelligent systems. I work with MERN stack and Spring Boot, and I enjoy combining AI/ML and data engineering with clean, user-friendly interfaces using React and Three.js.

I’m a quick learner who loves turning ideas into real-world solutions. I focus on writing scalable, efficient code and building projects that are both technically solid and visually engaging. Always excited to take on new challenges and grow as a developer.
      </motion.p>

      <div className="mt-20 flex flex-wrap gap-10">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

// Wrap with SectionWrapper HOC
export default SectionWrapper(About, "about");
