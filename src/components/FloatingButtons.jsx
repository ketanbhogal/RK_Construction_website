import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ArrowUp } from 'lucide-react';

const FloatingButtons = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScrollVisibility = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScrollVisibility);
    return () => window.removeEventListener('scroll', handleScrollVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
      
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={scrollToTop}
            className="bg-construction-lightGray hover:bg-construction-yellow text-white hover:text-construction-dark p-3.5 rounded-full border border-gray-800 shadow-2xl transition-colors active:scale-90"
            aria-label="Scroll back to top"
          >
            <ArrowUp size={20} strokeWidth={2.5} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Sticky Call Button (Visible on mobile/tablet) */}
      <a
        href="tel:9657750560"
        className="bg-construction-yellow text-construction-dark hover:scale-105 active:scale-95 p-4 rounded-full shadow-2xl transition-transform flex items-center justify-center border-2 border-construction-lightGray"
        aria-label="Call Owner Rohit Karle"
      >
        <Phone size={22} strokeWidth={2.5} />
      </a>

      {/* Sticky WhatsApp Inquiry Button */}
      <a
        href="https://wa.me/919657750560?text=Hello%20RK%20Construction,%20I%20have%20an%20excavation/machinery%20requirement."
        target="_blank"
        rel="noopener noreferrer"
        className="bg-emerald-600 hover:scale-105 active:scale-95 text-white p-4 rounded-full shadow-2xl transition-transform flex items-center justify-center border-2 border-construction-lightGray"
        aria-label="WhatsApp Owner Rohit Karle"
      >
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.387 1.948 13.92 .922 11.297.92 5.858.92 1.438 5.292 1.435 10.722c-.001 1.705.452 3.37 1.31 4.846l-1.001 3.656 3.75-1.002z" />
        </svg>
      </a>
      
    </div>
  );
};

export default FloatingButtons;
