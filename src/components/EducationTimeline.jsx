import React from 'react';
import { motion } from 'framer-motion';

const EducationTimeline = () => {
  return (
    <section className="py-20 px-4 md:px-12 bg-netflixDark">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-12 flex items-center gap-4 text-white"
        >
          <span className="w-2 h-8 bg-netflixRed inline-block"></span>
          Education
        </motion.h2>

        <div className="relative border-l border-white/20 ml-3 md:ml-6 space-y-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative pl-8 md:pl-12"
          >
            {/* Timeline dot */}
            <div className="absolute w-6 h-6 bg-netflixRed rounded-full -left-[13px] top-1 border-4 border-netflixDark shadow-[0_0_10px_rgba(229,9,20,0.8)]"></div>
            
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-lg hover:bg-white/10 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-1">B.E Computer Science Engineering</h3>
              <h4 className="text-lg text-netflixRed font-medium mb-3">Dr. N.G.P Institute of Technology</h4>
              <p className="text-gray-300 font-bold bg-white/10 inline-block px-3 py-1 rounded">CGPA: 8.54</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative pl-8 md:pl-12"
          >
            {/* Timeline dot */}
            <div className="absolute w-6 h-6 bg-gray-600 rounded-full -left-[13px] top-1 border-4 border-netflixDark"></div>
            
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-lg hover:bg-white/10 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-1">Higher Secondary Certificate (HSC)</h3>
              <h4 className="text-lg text-gray-400 font-medium mb-3">School</h4>
              <p className="text-gray-300 font-bold bg-white/10 inline-block px-3 py-1 rounded">Score: 83%</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default EducationTimeline;
