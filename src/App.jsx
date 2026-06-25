import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedTechnologies from './components/FeaturedTechnologies';
import FeaturedProject from './components/FeaturedProject';
import ProjectRow from './components/ProjectRow';
import ProjectModal from './components/ProjectModal';
import Skills from './components/Skills';
import Internship from './components/Internship';
import EducationTimeline from './components/EducationTimeline';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

const fullStackProjects = [
  {
    title: "Library Management System",
    description: "Full-stack application for managing books and users with role-based access control.",
    features: [
      "Book issue and return tracking",
      "User authentication and authorization",
      "Role-based access control (Admin/Student)",
      "Advanced search and filtering"
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "HTML", "CSS", "JavaScript"],
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2190&auto=format&fit=crop",
    githubUrl: "https://github.com/KEERTHANAGANESHAN",
    demoUrl: "#"
  },
  {
    title: "URL Shortener",
    description: "A web application that converts long URLs into short shareable links with validation and redirection.",
    features: [
      "URL shortening and generation",
      "Automatic redirection functionality",
      "Click-to-copy short URL",
      "Real-time URL validation"
    ],
    technologies: ["Node.js", "Express.js", "MongoDB", "HTML", "CSS", "JavaScript"],
    image: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?q=80&w=2089&auto=format&fit=crop",
    githubUrl: "https://github.com/KEERTHANAGANESHAN",
    demoUrl: "#"
  }
];

const mlProjects = [
  {
    title: "Algorithmic Trading",
    description: "Deep learning-based stock prediction system utilizing Convolutional Neural Networks (CNN) for financial analysis.",
    features: [
      "Real-time stock data processing",
      "CNN-based predictive modeling",
      "Trend analysis and visualization",
      "Automated trading signals"
    ],
    technologies: ["Python", "TensorFlow", "Keras", "Pandas", "NumPy"],
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop",
    githubUrl: "https://github.com/KEERTHANAGANESHAN",
    demoUrl: "#"
  },
  {
    title: "Life Guard",
    description: "Smartwatch-integrated health monitoring system designed for stress and wellness prediction using traditional ML algorithms.",
    features: [
      "Wearable sensor data integration",
      "Stress level prediction",
      "Wellness tracking dashboard",
      "Real-time health alerts"
    ],
    technologies: ["Python", "Machine Learning", "Random Forest", "Decision Tree"],
    image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?q=80&w=2187&auto=format&fit=crop",
    githubUrl: "https://github.com/KEERTHANAGANESHAN",
    demoUrl: "#"
  }
];

const iotProjects = [
  {
    title: "Border Alert System",
    description: "Real-time border surveillance system built with GPS and GSM modules for enhanced border security.",
    features: [
      "Geofencing for virtual boundaries",
      "Automated SMS alerts via GSM",
      "Real-time GPS coordinate tracking",
      "Embedded C system control"
    ],
    technologies: ["NodeMCU", "GPS Module", "GSM Module", "Embedded C"],
    image: "https://images.unsplash.com/photo-1551009175-8a68da93d5f9?q=80&w=2071&auto=format&fit=crop",
    githubUrl: "https://github.com/KEERTHANAGANESHAN",
    demoUrl: "#"
  }
];

function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="bg-netflixDark min-h-screen text-white font-sans selection:bg-netflixRed selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <FeaturedTechnologies />
      
      <section id="projects" className="pb-20 bg-netflixDark relative z-10 -mt-10">
        <FeaturedProject />
        <div className="-mt-32 relative z-20">
          <ProjectRow title="Full Stack Projects" projects={fullStackProjects} onSelectProject={setSelectedProject} />
          <ProjectRow title="Machine Learning Projects" projects={mlProjects} onSelectProject={setSelectedProject} />
          <ProjectRow title="IoT Projects" projects={iotProjects} onSelectProject={setSelectedProject} />
        </div>
      </section>

      <Skills />
      <Internship />
      <EducationTimeline />
      <Certifications />
      <Contact />
      <Footer />

      {/* Project Details Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </div>
  );
}

export default App;
