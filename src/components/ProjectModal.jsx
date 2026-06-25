import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
        ></motion.div>

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-zinc-900 rounded-xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/50 hover:bg-black text-white rounded-full flex items-center justify-center transition-colors"
          >
            <FaTimes />
          </button>

          {/* Banner Image */}
          <div className="relative w-full h-64 sm:h-80 shrink-0">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 p-6 sm:p-10 w-full">
              <h2 className="text-3xl sm:text-5xl font-black text-white mb-2">{project.title}</h2>
              <div className="flex flex-wrap gap-2 mb-2">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="text-xs font-bold px-2 py-1 bg-white/10 rounded text-gray-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-6 sm:p-10 overflow-y-auto">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1">
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  {project.description}
                </p>
                {project.features && (
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-white mb-3">Key Features</h3>
                    <ul className="list-disc list-inside text-gray-400 space-y-2">
                      {project.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              
              <div className="w-full md:w-64 shrink-0 flex flex-col gap-4">
                <a 
                  href={project.githubUrl || "https://github.com/KEERTHANAGANESHAN"} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-white text-black rounded font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
                >
                  <FaGithub className="text-xl" /> View Source
                </a>
                
                {project.demoUrl && project.demoUrl !== "#" && (
                  <a 
                    href={project.demoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-zinc-800 text-white rounded font-bold flex items-center justify-center gap-2 hover:bg-zinc-700 transition-colors border border-zinc-700"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
