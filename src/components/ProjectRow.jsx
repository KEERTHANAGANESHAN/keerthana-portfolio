import React, { useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import ProjectCard from './ProjectCard';

const ProjectRow = ({ title, projects, onSelectProject }) => {
  const rowRef = useRef(null);

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth + 50 : scrollLeft + clientWidth - 50;
      
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-12 px-4 md:px-12 relative group z-10">
      <h2 className="text-xl md:text-2xl font-bold mb-4 text-gray-300 group-hover:text-white transition-colors flex items-center gap-2">
        {title}
      </h2>
      
      <div className="relative">
        <button 
          onClick={() => handleScroll('left')}
          className="absolute left-0 top-0 bottom-0 z-40 bg-black/70 hover:bg-black/90 w-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-l-md"
        >
          <FaChevronLeft className="text-3xl text-white" />
        </button>
        
        <div 
          ref={rowRef}
          className="flex gap-4 overflow-x-scroll scrollbar-hide scroll-smooth py-6 px-2 -mx-2"
        >
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} onSelect={onSelectProject} />
          ))}
        </div>

        <button 
          onClick={() => handleScroll('right')}
          className="absolute right-0 top-0 bottom-0 z-40 bg-black/70 hover:bg-black/90 w-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-r-md"
        >
          <FaChevronRight className="text-3xl text-white" />
        </button>
      </div>
    </div>
  );
};

export default ProjectRow;
