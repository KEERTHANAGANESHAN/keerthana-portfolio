import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-netflixDark/95 backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-netflixRed font-black text-2xl tracking-widest cursor-pointer">
          KEERTHANA
        </div>
        <div className="hidden md:flex space-x-6 text-sm font-medium">
          <a href="#home" className="hover:text-netflixRed transition-colors">Home</a>
          <a href="#about" className="hover:text-netflixRed transition-colors">About</a>
          <a href="#projects" className="hover:text-netflixRed transition-colors">Projects</a>
          <a href="#skills" className="hover:text-netflixRed transition-colors">Skills</a>
          <a href="#contact" className="hover:text-netflixRed transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
