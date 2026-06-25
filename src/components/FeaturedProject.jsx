import React from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaGithub, FaInfoCircle } from 'react-icons/fa';

const FeaturedProject = () => {
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] bg-netflixDark overflow-hidden group">
      {/* Background Image with Zoom Effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full"
      >
        <img 
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2190&auto=format&fit=crop" 
          alt="Library Management System" 
          className="w-full h-full object-cover object-top opacity-70"
        />
        {/* Netflix-style Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-netflixDark via-netflixDark/70 to-transparent w-full md:w-3/4"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-netflixDark via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-transparent h-32"></div>
      </motion.div>

      <div className="relative z-10 h-full flex flex-col justify-end pb-24 px-4 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl"
        >
          {/* Netflix "N Series" style badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-netflixRed font-black text-2xl tracking-tighter">N</span>
            <span className="text-gray-300 tracking-widest text-xs font-bold uppercase letter-spacing-2">Featured Project</span>
          </div>
          
          {/* Title */}
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/799px-Netflix_2015_logo.svg.png?20190206123158" 
            alt="Title Graphic placeholder" 
            className="w-32 hidden" // Placeholder if we wanted an image title
          />
          <h1 className="text-5xl md:text-7xl font-black mb-4 uppercase drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)] tracking-tight">
            Library Management<br/>System
          </h1>
          
          {/* Tech Tags matching Netflix age ratings/metadata */}
          <div className="flex items-center gap-3 mb-6 flex-wrap text-sm font-semibold text-gray-300 drop-shadow-md">
            <span className="border border-gray-400 px-2 py-0.5 rounded text-white font-bold">2024</span>
            <span className="text-netflixRed font-bold">Full Stack</span>
            {['Node.js', 'Express.js', 'MongoDB', 'React'].map((tech) => (
              <span key={tech} className="relative before:content-['•'] before:absolute before:-left-2 before:text-gray-500 pl-1">
                {tech}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-white mb-8 drop-shadow-xl max-w-xl font-medium leading-snug">
            A full-stack web application for managing books, users, issuing books, returning books, authentication, role-based access control, and advanced search functionality.
          </p>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button className="bg-white text-black px-6 md:px-8 py-2 md:py-3 rounded flex items-center gap-3 font-bold text-lg hover:bg-gray-200 transition-colors">
              <FaPlay className="text-xl" /> Play Demo
            </button>
            <a 
              href="https://github.com/KEERTHANAGANESHAN" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-gray-500/50 text-white px-6 md:px-8 py-2 md:py-3 rounded flex items-center gap-3 font-bold text-lg hover:bg-gray-500/70 transition-colors backdrop-blur-md border border-white/20"
            >
              <FaInfoCircle className="text-xl" /> More Info
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProject;
