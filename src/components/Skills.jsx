import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  {
    category: 'Programming Languages',
    skills: ['Java', 'JavaScript', 'Python'],
  },
  {
    category: 'Frontend',
    skills: ['HTML', 'CSS', 'React.js'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js'],
  },
  {
    category: 'Database',
    skills: ['MongoDB'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 md:px-12 bg-netflixDark">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-12 flex items-center gap-4 text-white"
        >
          <span className="w-2 h-8 bg-netflixRed inline-block"></span>
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-lg hover:border-netflixRed/50 transition-colors group"
            >
              <h3 className="text-xl font-bold mb-4 text-gray-200 group-hover:text-netflixRed transition-colors">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1 bg-white/10 text-gray-300 rounded text-sm group-hover:bg-netflixRed/20 group-hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
