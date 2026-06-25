import React from 'react';
import { motion } from 'framer-motion';

const certs = [
  "NPTEL Cloud Computing",
  "NPTEL Introduction to Internet of Things",
  "NPTEL Responsible and Safe AI",
  "Bentley",
  "MathWorks",
  "CIT Workshop",
  "Rathinam Hackathon",
  "KIT Paper Presentation"
];

const Certifications = () => {
  return (
    <section className="py-20 px-4 md:px-12 bg-netflixDark">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-12 flex items-center gap-4 text-white"
        >
          <span className="w-2 h-8 bg-netflixRed inline-block"></span>
          Certifications & Participations
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {certs.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white/5 border border-white/10 p-6 rounded-lg text-center hover:bg-netflixRed/90 hover:scale-105 transition-all cursor-pointer group flex items-center justify-center min-h-[120px]"
            >
              <h3 className="font-medium text-gray-300 group-hover:text-white transition-colors">
                {cert}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
