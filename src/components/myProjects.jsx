import auth from "../assets/accessories.png";
import drive from "../assets/drive.png";
import ochi from "../assets/ochi.png";
import agri from "../assets/agri.png";



export const myProjects = [
  {
    id: 1,
    title: "Authentication System (MERN Stack)",
    description:
      "A full-stack authentication system built with MongoDB, Express.js, React.js, and Node.js.",
    subDescription: [
     "Built a full-stack authentication system using MongoDB, Express.js, React.js, and Node.js",
      "Implemented secure authentication with JWT tokens and password hashing.",
      "Designed a responsive UI with Tailwind CSS for an enhanced user experience.",
      "Integrated RESTful APIs for seamless communication between frontend and backend."
    ],
    href: "https://authetication-mern-project-yukta.onrender.com",
    logo: "",
    image:auth,
    tags: [
      {
        id: 1,
        name: "MongoDB",
       
      },
      {
        id: 2,
        name: "Express.js",
        
      },
      {
        id: 3,
        name: "React.js",
        
      },
      {
        id: 4,
        name: "Node.js",
       
      },
    ],
  },
  {
    id: 2,
    title: "File Storage Backend System (Node.js)",
    description:
      "A secure file storage backend system built with Node.js, Express.js, and MongoDB.",
    subDescription: [
      "Developed a backend service using Node.js and Express.js to upload and store files securely",
      "Implemented  RESTful APIs for file upload, retrieval, and management .",
      "Used Multer / Cloud storage / Local storage for handling file uploads.",
      "Managed server-side storage and metadata efficiently.",
    ],
    href: "",
    logo: "",
    image: drive,
    tags: [
      {
        id: 1,
        name: "Node.js",
       
      },
      {
        id: 2,
        name: "React",
        
      },
      {
        id: 3,
        name: "Postman",
        
      },
      {
        id: 4,
        name: "MongoDB",
        
      },
    ],
  },
  {
    id: 3,
    title: "Ochi Website (UI Design)",
    description:
      "A high-fidelity UI clone of the Awwwards-winning Ochi website.",
    subDescription: [
      "Built a high-fidelity UI clone of the Awwwards-winning Ochi website.",
      "Developed using React (Vite) and Tailwind CSS for fast performance and clean styling.",
      "Created a fully responsive, modern interface with attention to typography and layout.",
      "Focused on smooth UI interactions and visual consistency.",
    ],
    href: "https://ochi-website-model.netlify.app",
    logo: "",
    image: ochi,
    tags: [
      {
        id: 1,
        name: "React.js",
        
      },
      {
        id: 2,
        name: "Figma",
        
      },
      {
        id: 3,
        name: "motion",
     
      },
      {
        id: 4,
        name: "TailwindCSS",
       
      },
    ],
  },
  {
    id: 4,
    title: "Smart Agriculture Platform (Hackathon Project)",
    description:
      "A smart agriculture platform that integrates weather forecasting, AI chatbot, crop map, and smart insights.",
    subDescription: [
      "Weather Forecast: Real-time, location-based weather updates.",
      "AI Chatbot: Instant crop and farming guidance.",
      "Crop Map: Visual crop distribution by region.",
      "Smart Insights: Data-driven farming decisions.",
    ],
    href: "https://agrihub-platform.netlify.app",
    logo: "",
    image: agri,
    tags: [
      {
        id: 1,
        name: "Python",
       
      },
      {
        id: 2,
        name: "AI",
       
      },
      {
        id: 3,
        name: "GitHub",
      
      },
      {
        id: 4,
        name: "Api",
      
      },
    ],
  },
];

export default myProjects;