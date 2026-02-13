import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => (
  <VerticalTimelineElement
    contentStyle={{ background: "#1d1836", color: "#fff" }}
    contentArrowStyle={{ borderRight: "7px solid #232631" }}
    date={experience.date}
    iconStyle={{ background: experience.iconBg }}
    icon={
      <div className="flex justify-center items-center w-full h-full">
        <img
          src={experience.icon}
          alt={experience.company_name}
          className="w-[60%] h-[60%] object-contain"
        />
      </div>
    }
  >
    <div>
      <h3 className="text-white text-[22px] sm:text-[24px] font-bold">
        {experience.title}
      </h3>
      <p className="text-secondary text-[15px] sm:text-[16px] font-semibold mt-1">
        {experience.company_name}
      </p>
    </div>

    <ul className="mt-4 list-disc ml-5 space-y-2">
      {experience.points.map((point, index) => (
        <li
          key={`experience-point-${index}`}
          className="text-white-100 text-[14px] sm:text-[15px] pl-1 tracking-wide"
        >
          {point}
        </li>
      ))}
    </ul>

    {experience.certificate && (
      <div className="mt-6 flex justify-center">
        <img
          src={experience.certificate}
          alt={`${experience.title} certificate`}
          className="w-full max-w-[350px] rounded-lg shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300"
        />
      </div>
    )}
  </VerticalTimelineElement>
);

const Experience = () => {
  return (
    <section id="certifications" className="relative z-10 px-4 sm:px-8 md:px-16 py-20 bg-primary">
      {/* Header outside motion wrapper to always display */}
      <div className="text-center mb-16">
        <p className="text-gray-400 text-lg sm:text-xl">
          What I have done so far
        </p>
        <h2 className="text-white font-bold text-3xl sm:text-5xl mt-2">
          Certifications
        </h2>
      </div>

      {/* Timeline */}
      <VerticalTimeline>
        {experiences.map((experience, index) => (
          <ExperienceCard key={`experience-${index}`} experience={experience} />
        ))}
      </VerticalTimeline>
    </section>
  );
};

// No need for SectionWrapper to break header visibility
export default Experience;
