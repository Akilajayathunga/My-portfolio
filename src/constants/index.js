import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  orel,
  dp600,
  merncert,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  aiml,
  powerbi,
  ai900,
  sliit,
  microsoft,
  oracle,
  Mern,
  pbi,
  Python,
  Tensorflow,
  fabric,
  azure,
  sql,
  onlineExam,
  transportMgmt,
  kandy,
  Health,
  Face,
  JARVIS,
  potato,
  power,
  sliitlogo,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "works",
    title: "Projects",
  },
    { id: "certifications", title: "Certifications" }, // ✅ new link

  {
    id: "contact",
    title: "Contact",
  },
];

export const services = [
    {
    title: "AI / ML Developer",
    icon: aiml,
  },

  {
    title: "Data Engineer",
    icon: creator,
  },

  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },



];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },

  {
    name: "Node JS",
    icon: nodejs,
  },

  {
    name: "MongoDB",
    icon: mongodb,
  },

  {
    name: "Python",
    icon: Python, // add python icon in assets
  },
  {
    name: "TensorFlow",
    icon: Tensorflow, // add tensorflow icon
  },
  {
    name: "Fabric",
    icon: fabric, // optional
  },
  {
    name: "Power BI",
    icon: pbi, // optional
  },

  {
    name: "SQL / MySQL",
    icon: sql, // optional
  },
];


const experiences = [
  {
    title: "Microsoft Certified: Azure AI Fundamentals (AI-900)",
    company_name: "Microsoft",
    icon: microsoft,
    iconBg: "#383E56",
    date: "2025",
    certificate: ai900, // 👈 image
    points: [
      "Demonstrated foundational knowledge of artificial intelligence concepts.",
      "Understood machine learning workloads and Azure AI services.",
      "Gained hands-on exposure to AI use cases in cloud environments.",
    ],
  },
  {
    title: "Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)",
    company_name: "Microsoft",
    icon: microsoft,
    iconBg: "#E6DEDD",
    date: "2025",
    certificate: dp600,
    points: [
      "Gained practical knowledge in data analytics and Microsoft Fabric.",
      "Learned data modeling, visualization, and analytics workflows.",
      "Built strong foundation for data engineering and analytics projects.",
    ],
  },
  {
    title: "Oracle Cloud Infrastructure 2025 – AI Foundations Associate",
    company_name: "Oracle",
    icon: oracle,
    iconBg: "#E6DEDD",
    date: "2026",
    certificate: orel,
    points: [
      "Successfully completed the OCI 2025 AI Foundations Associate (1Z0-1122-25) certification.",
      "Strengthened understanding of AI fundamentals and machine learning concepts.",
      "Gained knowledge of OCI AI services and cloud-based AI solutions.",
      "Prepared to apply AI concepts in real-world projects and future opportunities.",
    ],
  },
  {
    title: "AI/ML Engineer – Stage 1 Certification",
    company_name: "SLIIT",
    icon: sliitlogo,
    iconBg: "#383E56",
    date: "2024",
    certificate: sliit,
    points: [
      "Completed foundational training in Artificial Intelligence and Machine Learning.",
      "Covered basics of supervised and unsupervised learning concepts.",
      "Worked on small ML-based practical exercises and models.",
    ],
  },
  {
    title: "MERN Stack Course for Beginners",
    company_name: "Online Course",
    icon: Mern,
    iconBg: "#E6DEDD",
    date: "2025",
    certificate: merncert,
    points: [
      "Built full-stack web applications using MongoDB, Express, React, and Node.js.",
      "Learned REST APIs, frontend-backend integration, and authentication basics.",
      "Improved understanding of modern full-stack development workflows.",
    ],
  },
  {
    title: "Microsoft Power BI for Beginners",
    company_name: "Microsoft / Online Learning",
    icon: pbi,
    iconBg: "#383E56",
    date: "2025",
    certificate: powerbi,
    points: [
      "Learned data visualization and dashboard creation using Power BI.",
      "Understood basic data modeling and reporting techniques.",
      "Created interactive reports for simple datasets.",
    ],
  },
];



const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];



export const projects = [
  {
    name: "Online Exam & Results Management System",
    description:
      "Online exam portal enabling test creation, submissions, automated evaluation, and result publishing.",
    tags: [
      { name: "Java", color: "yellow-text-gradient" },
      { name: "MVC", color: "pink-text-gradient" },
      { name: "Tailwind CSS", color: "blue-text-gradient" },
      { name: "JavaScript", color: "green-text-gradient" },
      { name: "MySQL", color: "orange-text-gradient" },
    ],
    image: onlineExam,
    source_code_link: "https://lnkd.in/e8J8xbDx#",
    linkedin_link: "https://www.linkedin.com/posts/akila-uddeepana-9628b9338_java-mvc-webdevelopment-activity-7340248144024133633-MV0Y?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFTZ3RoBJQwBtpeqv-iPKKwaKCndpf1P3hw", // add your LinkedIn link
  },

  {
    name: "Online Transportation Management System",
    description:
      "Logistics and transportation scheduling platform with route planning, driver allocation, and vehicle tracking.",
    tags: [
      { name: "Java", color: "yellow-text-gradient" },
      { name: "MVC", color: "pink-text-gradient" },
      { name: "Tailwind CSS", color: "blue-text-gradient" },
      { name: "JavaScript", color: "green-text-gradient" },
      { name: "MySQL", color: "orange-text-gradient" },
    ],
    image: transportMgmt,
    source_code_link: "https://lnkd.in/dDS3Rn6P",
    linkedin_link: "https://www.linkedin.com/posts/akila-uddeepana-9628b9338_java-webdevelopment-sliit-activity-7340606773348683779-sKzu?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFTZ3RoBJQwBtpeqv-iPKKwaKCndpf1P3hw",
  },

  {
    name: "KSCSmart360 — Sports Club Management",
    description:
      "Next-gen sports club platform with multi-role access, ecommerce, IoT-based stadium automation, and AI chatbot integration.",
    tags: [
      { name: "MERN", color: "green-text-gradient" },
      { name: "IoT", color: "blue-text-gradient" },
      { name: "AI Chatbot", color: "pink-text-gradient" },
      { name: "WebSockets", color: "orange-text-gradient" },
    ],
    image: kandy, // optional thumbnail
    source_code_link: "#https://lnkd.in/ekKErQv6",
    linkedin_link: "https://www.linkedin.com/posts/akila-uddeepana-9628b9338_mernstack-fullstackdevelopment-iot-activity-7403446750612602880-PLUj?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFTZ3RoBJQwBtpeqv-iPKKwaKCndpf1P3hw",
  },

  {
    name: "HealthFirst — Pharmacy Management",
    description:
      "Full-featured pharmacy management platform with role-based access, employee handling, inventory control, order processing, and delivery coordination.",
    tags: [
      { name: "MERN", color: "green-text-gradient" },
      { name: "REST APIs", color: "blue-text-gradient" },
      { name: "JWT Auth", color: "pink-text-gradient" },
      { name: "Redux", color: "orange-text-gradient" },
    ],
    image: Health,
    source_code_link: "https://lnkd.in/gvVB8C8B",
    linkedin_link: "https://www.linkedin.com/posts/akila-uddeepana-9628b9338_excited-to-share-healthfirst-my-full-stack-activity-7410921959439556608-MeLN?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFTZ3RoBJQwBtpeqv-iPKKwaKCndpf1P3hw",
  },

  {
    name: "JARVIS — AI Voice Assistant",
    description:
      "Real-time AI assistant for hands-free PC control via voice commands, face recognition login, messaging, app launching, and Gemini API conversational support.",
    tags: [
      { name: "Python", color: "yellow-text-gradient" },
      { name: "SQL", color: "green-text-gradient" },
      { name: "Speech Recognition", color: "blue-text-gradient" },
      { name: "Desktop Automation", color: "pink-text-gradient" },
    ],
    image: JARVIS,
    source_code_link: "https://lnkd.in/gY6U4ZaF",
    linkedin_link: "https://www.linkedin.com/posts/akila-uddeepana-9628b9338_ironmaninspired-jarvis-voiceassistant-activity-7415369007232360448-5Egb?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFTZ3RoBJQwBtpeqv-iPKKwaKCndpf1P3hw",
  },

  {
    name: "Face Recognition & Attendance System",
    description:
      "Real-time face recognition system for automatic attendance logging with GUI overlays, speech alerts, and CSV-based records.",
    tags: [
      { name: "Python", color: "yellow-text-gradient" },
      { name: "OpenCV", color: "green-text-gradient" },
      { name: "NumPy", color: "blue-text-gradient" },
      { name: "scikit-learn", color: "pink-text-gradient" },
      { name: "Streamlit", color: "orange-text-gradient" },
    ],
    image: Face,
    source_code_link: "https://lnkd.in/gKU3Neez",
    linkedin_link: "https://www.linkedin.com/posts/akila-uddeepana-9628b9338_excited-to-showcase-my-face-recognition-activity-7411425613431074816-lbA6?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFTZ3RoBJQwBtpeqv-iPKKwaKCndpf1P3hw",
  },

  {
    name: "Potato Disease Detection System",
    description:
      "Deep Learning system to classify potato leaf images into Healthy, Early Blight, and Late Blight. Includes CNN training, REST API backend, and responsive web interface.",
    tags: [
      { name: "TensorFlow", color: "blue-text-gradient" },
      { name: "NumPy", color: "green-text-gradient" },
      { name: "React", color: "pink-text-gradient" },
      { name: "REST API", color: "orange-text-gradient" },
    ],
    image: potato,
    source_code_link: "https://lnkd.in/g6FnUGhH",
    linkedin_link: "https://www.linkedin.com/posts/akila-uddeepana-9628b9338_ai-machinelearning-deeplearning-activity-7427325449501876224-y1eR?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFTZ3RoBJQwBtpeqv-iPKKwaKCndpf1P3hw",
  },

  {
    name: "Data Engineering Project | Microsoft Fabric",
    description:
      "Implemented an end-to-end data pipeline using Medallion Architecture (Bronze → Silver → Gold) in Microsoft Fabric, including ingestion, transformation, and analytics-ready datasets.",
    tags: [
      { name: "Microsoft Fabric", color: "blue-text-gradient" },
      { name: "Lakehouse", color: "green-text-gradient" },
      { name: "PySpark", color: "pink-text-gradient" },
      { name: "SQL", color: "orange-text-gradient" },
    ],
    image: power,
    source_code_link: "#",
    linkedin_link: "https://www.linkedin.com/posts/akila-uddeepana-9628b9338_data-engineering-project-microsoft-fabric-activity-7421777312964173824-RxKP?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFTZ3RoBJQwBtpeqv-iPKKwaKCndpf1P3hw",
  },
];

export {  technologies, experiences, testimonials };
