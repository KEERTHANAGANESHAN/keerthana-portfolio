import React from 'react';
import { motion } from 'framer-motion';

const Internship = () => {
  return (
    <section className="py-20 px-4 md:px-12 bg-netflixDark">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-netflixRed/20 to-transparent border border-netflixRed/30 p-8 md:p-12 rounded-xl relative overflow-hidden"
        >
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-netflixRed/10 rounded-full blur-3xl -mr-20 -mt-20"></div>

          <div className="relative z-10">
            <h2 className="text-sm font-bold tracking-widest text-netflixRed mb-2 uppercase">Recently Added</h2>
            <h3 className="text-3xl md:text-4xl font-black mb-2 text-white">Full Stack Development Intern</h3>
            <h4 className="text-xl text-gray-300 mb-6 font-medium">ETHER INFOTECH</h4>
            
            <div className="mb-4">
              <h5 className="text-lg font-bold text-gray-200 mb-2">Key Responsibilities:</h5>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li>Developed responsive web applications</li>
                <li>Built REST APIs</li>
                <li>MongoDB integration</li>
                <li>Authentication systems</li>
                <li>Frontend-backend integration</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Internship;
