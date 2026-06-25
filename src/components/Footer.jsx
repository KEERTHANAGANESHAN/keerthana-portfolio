import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black py-8 text-center text-gray-500 border-t border-white/10">
      <div className="container mx-auto px-4">
        <p className="mb-2">Designed and Developed by Keerthana G</p>
        <p className="text-sm">© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
