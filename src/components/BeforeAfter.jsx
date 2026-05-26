import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, ChevronsLeftRight, PlayCircle } from 'lucide-react';

const BeforeAfter = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  // Before & After Image pairs
  const projects = [
    {
      title: "Shet Tale (Farm Pond) Project",
      location: "Arangaon Site",
      before: "https://i.ytimg.com/vi/8ws7HIMQhgo/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AG-B4AC0AWKAgwIABABGHIgWyhAMA8=&rs=AOn4CLDRJyCdhiTF9Y5UmXbOK3RdsQharA", // Dry plain agricultural land
      after: "https://i.ytimg.com/vi/_8gfdP8ZzjM/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGGUgVChNMA8=&rs=AOn4CLDJw4mby5yd63ZdpBndO9BrdrjOnA",  // Fully excavated flat farm pond
      beforeLabel: "Before Excavation",
      afterLabel: "Completed Pond"
    }
  ];

  const currentProject = projects[0];

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => {
      setIsDragging(false);
    };
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <section className="py-20 bg-construction-dark relative overflow-hidden">
      
      {/* Decorative ambient elements */}
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-construction-yellow/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-construction-yellow uppercase tracking-widest flex items-center justify-center gap-2">
            <Eye size={16} />
            <span>Interactive Transformations</span>
          </h2>
          <h3 className="text-3xl sm:text-5xl font-black text-white uppercase mt-2 tracking-tight">
            BEFORE & AFTER PROJECTS
          </h3>
          <div className="w-20 h-1 bg-construction-yellow mx-auto mt-4 rounded-full" />
          <p className="text-sm sm:text-base text-gray-400 mt-4 leading-relaxed max-w-xl mx-auto">
            Drag the heavy yellow slider horizontally to see the incredible transformation from barren terrain to premium finished earthwork.
          </p>
        </div>

        {/* Before After Slider Container */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs sm:text-sm font-black uppercase tracking-wider text-gray-400">
            <span>{currentProject.title}</span>
            <span className="text-construction-yellow">{currentProject.location}</span>
          </div>

          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            className="before-after-container relative w-full aspect-[16/9] rounded-2xl overflow-hidden border-4 border-construction-lightGray shadow-2xl cursor-ew-resize select-none"
          >
            {/* After Image (Background) */}
            <img
              src={currentProject.after}
              alt="After completed work"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <span className="absolute bottom-4 right-4 z-10 bg-construction-yellow text-construction-dark font-black text-xs px-3 py-1.5 rounded uppercase tracking-wider shadow">
              {currentProject.afterLabel}
            </span>

            {/* Before Image (Foreground overlay) */}
            <div
              className="before-after-overlay"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={currentProject.before}
                alt="Before starting work"
                className="absolute inset-0 w-full h-full object-cover max-w-none pointer-events-none"
                style={{ width: containerRef.current ? containerRef.current.offsetWidth : '100%' }}
              />
              <span className="absolute bottom-4 left-4 z-10 bg-construction-dark text-white font-black text-xs px-3 py-1.5 border border-gray-800 rounded uppercase tracking-wider shadow">
                {currentProject.beforeLabel}
              </span>
            </div>

            {/* Draggable Vertical line bar */}
            <div
              className="absolute top-0 bottom-0 z-20 w-1 bg-construction-yellow cursor-ew-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Drag Handle Button */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-construction-yellow hover:bg-construction-yellowHover text-construction-dark p-3.5 rounded-full shadow-2xl border-4 border-construction-lightGray transition-all flex items-center justify-center scale-95 hover:scale-105 active:scale-95">
                <ChevronsLeftRight size={20} strokeWidth={3} />
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center text-xs text-gray-500 font-extrabold uppercase tracking-widest pt-2">
            <span>← Slide Left to see After</span>
            <span className="text-construction-yellow flex items-center gap-1">
              <PlayCircle size={14} />
              <span>Interactive Slider</span>
            </span>
            <span>Slide Right to see Before →</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BeforeAfter;
