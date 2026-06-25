import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaJava, FaPython } from 'react-icons/fa';
import { SiMongodb } from 'react-icons/si';

const TechCard = ({ icon, name, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay, type: "spring", stiffness: 100 }}
      whileHover={{ y: -10 }}
      className="flex flex-col items-center justify-center bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 aspect-square hover:bg-white/10 hover:border-white/30 transition-all group shadow-lg"
    >
      <div className="text-5xl md:text-6xl mb-4 text-gray-400 group-hover:text-netflixRed transition-colors duration-300">
        {icon}
      </div>
      <h3 className="text-white font-semibold tracking-wide">{name}</h3>
    </motion.div>
  );
};

const FeaturedTechnologies = () => {
  const technologies = [
    { name: 'React.js', icon: <FaReact />, delay: 0.1 },
    { name: 'Node.js', icon: <FaNodeJs />, delay: 0.2 },
    { name: 'MongoDB', icon: <SiMongodb />, delay: 0.3 },
    { name: 'Java', icon: <FaJava />, delay: 0.4 },
    { name: 'Python', icon: <FaPython />, delay: 0.5 },
  ];

  return (
    <section className="py-16 px-4 md:px-12 bg-netflixDark relative z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-sm font-bold tracking-widest text-gray-400 uppercase mb-2">My Arsenal</h2>
          <h3 className="text-3xl font-black text-white uppercase tracking-tight">Featured Technologies</h3>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {technologies.map((tech, index) => (
            <TechCard 
              key={tech.name} 
              name={tech.name} 
              icon={tech.icon} 
              delay={tech.delay} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedTechnologies;
