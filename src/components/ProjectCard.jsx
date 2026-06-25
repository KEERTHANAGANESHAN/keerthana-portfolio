import React from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaInfoCircle } from 'react-icons/fa';

const ProjectCard = ({ project, onSelect }) => {
  return (
    <motion.div 
      className="relative flex-none w-[280px] md:w-[320px] h-[160px] md:h-[180px] rounded-md overflow-hidden group cursor-pointer"
      whileHover={{ scale: 1.05, zIndex: 10, y: -10 }}
      transition={{ duration: 0.3 }}
      onClick={() => onSelect(project)}
    >
      <img 
        src={project.image || "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop"} 
        alt={project.title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      
      {/* Dark overlay that appears on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {/* Content that appears on hover */}
      <div className="absolute inset-0 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <h3 className="text-lg font-bold text-white mb-1 shadow-black drop-shadow-md">{project.title}</h3>
        
        <div className="flex gap-2 mb-2">
          <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:bg-gray-300 transition-colors">
            <FaPlay className="text-xs ml-1" />
          </button>
          <button className="w-8 h-8 bg-black/50 border border-gray-400 rounded-full flex items-center justify-center text-white hover:border-white transition-colors">
            <FaInfoCircle />
          </button>
        </div>

        <div className="flex flex-wrap gap-1 mt-auto">
          {project.technologies.slice(0, 3).map((tech, index) => (
            <span key={index} className="text-[10px] font-bold text-gray-300 mr-1">
              {tech} {index < 2 && project.technologies.length > index + 1 && <span className="text-gray-500 ml-1">•</span>}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
