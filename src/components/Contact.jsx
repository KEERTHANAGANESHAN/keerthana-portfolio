import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 md:px-12 bg-netflixDark relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-netflixRed/50 to-transparent"></div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12">
        <div className="flex-1">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-6"
          >
            Let's <span className="text-netflixRed">Connect.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mb-8 text-lg max-w-md"
          >
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-netflixRed transition-colors">
                <FaEnvelope className="text-xl" />
              </div>
              <a href="mailto:keerthanagaeshan49@gmail.com" className="text-lg">keerthanagaeshan49@gmail.com</a>
            </div>

            <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-netflixRed transition-colors">
                <FaGithub className="text-xl" />
              </div>
              <a href="https://github.com/KEERTHANAGANESHAN" target="_blank" rel="noopener noreferrer" className="text-lg">github.com/KEERTHANAGANESHAN</a>
            </div>

            <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors group">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-netflixRed transition-colors">
                <FaLinkedin className="text-xl" />
              </div>
              <a href="https://linkedin.com/in/keerthana-ganeshan" target="_blank" rel="noopener noreferrer" className="text-lg">linkedin.com/in/keerthana-ganeshan</a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-10"
          >
            <a href="/assets/resume/KeerthanaRESUME.pdf" download className="inline-flex items-center gap-2 bg-netflixRed text-white px-8 py-3 rounded font-bold hover:bg-red-700 transition-colors">
              <FaDownload /> Download Resume
            </a>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-1 bg-white/5 p-8 rounded-xl border border-white/10"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
              <input 
                type="text" 
                className="w-full bg-black/50 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-netflixRed transition-colors"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <input 
                type="email" 
                className="w-full bg-black/50 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-netflixRed transition-colors"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea 
                rows="4"
                className="w-full bg-black/50 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-netflixRed transition-colors resize-none"
                placeholder="Your message here..."
              ></textarea>
            </div>
            <button className="w-full bg-white text-black font-bold py-3 rounded hover:bg-gray-200 transition-colors">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
