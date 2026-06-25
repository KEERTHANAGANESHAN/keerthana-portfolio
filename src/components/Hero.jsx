import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaDownload, FaEnvelope } from 'react-icons/fa';

// Simple typing animation component
const TypewriterText = ({ text }) => {
  const [displayText, setDisplayText] = useState('');
  
  useEffect(() => {
    let i = 0;
    setDisplayText('');
    const intervalId = setInterval(() => {
      setDisplayText((prev) => prev + text.charAt(i));
      i++;
      if (i === text.length) clearInterval(intervalId);
    }, 100);
    return () => clearInterval(intervalId);
  }, [text]);

  return <span>{displayText}<span className="animate-pulse">|</span></span>;
};

// Particle background component
const ParticleBackground = () => {
  const particles = Array.from({ length: 30 });
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-netflixRed rounded-full opacity-30"
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
          }}
          animate={{
            y: [null, Math.random() * -500],
            opacity: [0.3, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden bg-netflixDark">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-netflixDark via-netflixDark/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-netflixDark/50 via-transparent to-transparent" />
      </div>

      <ParticleBackground />

      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">
        
        {/* Profile Image Placeholder */}
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="mb-8 relative"
        >
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-netflixRed overflow-hidden shadow-[0_0_20px_rgba(229,9,20,0.5)] group">
            <img 
              src="/assets/images/profile.jpeg" 
              alt="Keerthana G" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop'; }}
            />
          </div>
        </motion.div>

        {/* Title & Roles */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-black mb-4 tracking-tight"
        >
          KEERTHANA G
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl lg:text-2xl text-netflixRed mb-6 font-medium h-8"
        >
          <TypewriterText text="Full Stack Developer | AI & ML Enthusiast" />
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-base md:text-lg text-gray-300 mb-10 max-w-3xl leading-relaxed"
        >
          Motivated and detail-oriented Full Stack Developer with knowledge of frontend and backend technologies including React.js, Node.js, JavaScript, HTML, CSS, and MongoDB. Passionate about building innovative software solutions and continuously learning new technologies.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 mb-12 w-full sm:w-auto"
        >
          <a href="#projects" className="bg-white text-black px-8 py-3 rounded font-bold hover:bg-gray-200 transition-all flex items-center justify-center gap-2 hover:scale-105">
            <FaGithub className="text-xl" /> View Projects
          </a>
          <a href="/assets/resume/KeerthanaRESUME.pdf" download className="bg-gray-800 text-white border border-gray-600 px-8 py-3 rounded font-bold hover:bg-gray-700 transition-all flex items-center justify-center gap-2 hover:scale-105">
            <FaDownload /> Download Resume
          </a>
          <a href="#contact" className="bg-netflixRed text-white px-8 py-3 rounded font-bold hover:bg-red-700 transition-all flex items-center justify-center gap-2 hover:scale-105 shadow-[0_0_15px_rgba(229,9,20,0.4)] hover:shadow-[0_0_25px_rgba(229,9,20,0.6)]">
            <FaEnvelope /> Contact Me
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex gap-6"
        >
          <a href="https://github.com/KEERTHANAGANESHAN" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-netflixRed hover:scale-110 transition-all duration-300">
            <FaGithub className="text-2xl" />
          </a>
          <a href="https://linkedin.com/in/keerthana-ganeshan" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-netflixRed hover:scale-110 transition-all duration-300">
            <FaLinkedin className="text-2xl" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
