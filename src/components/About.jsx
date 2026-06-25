import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaProjectDiagram, FaCertificate, FaBriefcase } from 'react-icons/fa';

const StatCard = ({ icon, title, value, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
    className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-xl text-center hover:bg-white/10 hover:border-netflixRed/50 transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.1)] group"
  >
    <div className="text-netflixRed text-4xl mb-4 flex justify-center transform group-hover:scale-110 transition-transform duration-300">{icon}</div>
    <div className="text-3xl font-black mb-2 text-white">{value}</div>
    <div className="text-gray-400 text-xs tracking-widest uppercase font-semibold">{title}</div>
  </motion.div>
);

const About = () => {
  return (
    <section id="about" className="py-24 px-4 md:px-12 bg-netflixDark relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-netflixRed/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-netflixRed/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="w-2 h-10 bg-netflixRed inline-block rounded-full"></span>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">About Me</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-lg text-gray-300 leading-relaxed space-y-6"
          >
            <p className="text-xl md:text-2xl font-light text-white leading-snug">
              I am a Computer Science Engineering student at <span className="font-bold text-netflixRed">Dr. N.G.P Institute of Technology</span> with a CGPA of <span className="font-bold text-white">8.54</span>.
            </p>
            <p>
              I enjoy developing scalable applications and solving real-world problems using technology. I am passionate about writing clean, efficient code and creating engaging user experiences.
            </p>
            <div>
              <p className="font-semibold text-white mb-3 tracking-wide uppercase text-sm">My Core Interests:</p>
              <div className="flex flex-wrap gap-3">
                {['Full Stack Development', 'Machine Learning', 'Artificial Intelligence', 'Internet of Things'].map((interest, idx) => (
                  <span key={idx} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm hover:bg-netflixRed/20 hover:border-netflixRed/50 transition-colors cursor-default">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            <StatCard icon={<FaGraduationCap />} title="CGPA" value="8.54" delay={0.1} />
            <StatCard icon={<FaProjectDiagram />} title="Projects" value="5+" delay={0.2} />
            <StatCard icon={<FaCertificate />} title="Certifications" value="8+" delay={0.3} />
            <StatCard icon={<FaBriefcase />} title="Internship" value="1" delay={0.4} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
