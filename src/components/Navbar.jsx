import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, HardHat, Shield, Phone } from 'lucide-react';

const Navbar = ({ onOpenAdmin }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Owner', href: '#about' },
    { name: 'Machinery', href: '#machinery' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-construction-dark/95 backdrop-blur-md border-b border-construction-yellow/20 py-3 shadow-lg'
            : 'bg-gradient-to-b from-construction-dark/80 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center space-x-2 group">
              <div className="bg-construction-yellow p-1.5 rounded-lg text-construction-dark font-black transition-transform group-hover:scale-105">
                <HardHat size={24} strokeWidth={2.5} />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-wider text-white block leading-none">
                  RK
                </span>
                <span className="text-xs font-bold text-construction-yellow tracking-widest block uppercase">
                  CONSTRUCTION
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-construction-yellow font-semibold text-sm tracking-wide transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-4 ">
              <button
                onClick={onOpenAdmin}
                className="bg-transparent border border-construction-yellow/40 hover:border-construction-yellow hover:bg-construction-yellow/10 text-construction-yellow font-bold text-xs tracking-wider uppercase px-4 py-2 rounded-md transition-all duration-200"
              >
                Owner Portal
              </button>
              <a
                href="tel:9657750560"
                className="bg-construction-yellow hover:bg-construction-yellowHover text-construction-dark font-extrabold text-sm px-5 py-2.5 rounded-md flex items-center gap-2 shadow-md hover:shadow-construction-yellow/20 shadow-transparent transition-all duration-200"
              >
                <Phone size={16} />
                <span>Call 9657750560</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center space-x-3">
              <button
                onClick={onOpenAdmin}
                className="bg-transparent border border-construction-yellow/30 text-construction-yellow text-xs font-bold px-3 py-1.5 rounded transition-all"
              >
                Owner
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white hover:text-construction-yellow p-1 transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-construction-dark/98 border-b border-construction-yellow/20 backdrop-blur-lg"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block text-gray-300 hover:text-construction-yellow hover:bg-construction-lightGray/50 px-4 py-3 rounded-md font-bold tracking-wide transition-all"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-4 border-t border-gray-800 flex flex-col gap-3 px-4">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onOpenAdmin();
                    }}
                    className="w-full text-center bg-transparent border border-construction-yellow text-construction-yellow font-bold py-2.5 rounded-md transition-all"
                  >
                    Owner Portal Login
                  </button>
                  <a
                    href="tel:9657750560"
                    className="w-full text-center bg-construction-yellow text-construction-dark font-extrabold py-2.5 rounded-md flex items-center justify-center gap-2"
                  >
                    <Phone size={18} />
                    <span>Call Rohit Karle</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
