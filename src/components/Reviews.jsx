import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { reviews } from '../data/reviews';
import { MessageSquare, Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Reviews = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(slideTimer);
  }, []);

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const currentReview = reviews[activeIdx];

  return (
    <section id="reviews" className="py-20 bg-construction-dark relative overflow-hidden">
      
      {/* Visual background lights */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-construction-yellow/3 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-construction-yellow uppercase tracking-widest flex items-center justify-center gap-2">
            <MessageSquare size={16} />
            <span>Client Endorsements</span>
          </h2>
          <h3 className="text-3xl sm:text-5xl font-black text-white uppercase mt-2 tracking-tight">
            CUSTOMER REVIEWS
          </h3>
          <div className="w-20 h-1 bg-construction-yellow mx-auto mt-4 rounded-full" />
        </div>

        {/* Testimonials Auto-sliding Box */}
        <div className="relative bg-construction-lightGray rounded-3xl p-8 sm:p-12 border border-gray-800 shadow-2xl flex flex-col md:flex-row items-center gap-8 md:gap-12 min-h-[320px]">
          
          {/* Quote icon banner background */}
          <div className="absolute top-6 right-8 text-construction-yellow/10 pointer-events-none select-none">
            <Quote size={120} strokeWidth={1} />
          </div>

          {/* Customer Avatar Frame */}
          <div className="shrink-0 relative">
            {/* Styled border box */}
            <div className="absolute inset-0 border-2 border-construction-yellow rounded-full scale-105 animate-pulse" />
            <img
              src={currentReview.image}
              alt={currentReview.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover relative z-10 border-4 border-construction-lightGray shadow-xl"
            />
          </div>

          {/* Testimonial Core Details */}
          <div className="flex-grow space-y-4 text-center md:text-left relative z-10">
            {/* Star ratings */}
            <div className="flex items-center justify-center md:justify-start gap-1">
              {[...Array(currentReview.rating)].map((_, i) => (
                <Star key={i} className="text-construction-yellow fill-construction-yellow" size={16} />
              ))}
            </div>

            {/* Testimonial Quote */}
            <p className="text-base sm:text-lg text-gray-200 leading-relaxed font-medium italic">
              "{currentReview.text}"
            </p>

            {/* Customer metadata */}
            <div>
              <h4 className="text-lg font-black text-white uppercase tracking-wide">
                {currentReview.name}
              </h4>
              <p className="text-xs sm:text-sm text-construction-yellow font-extrabold tracking-widest uppercase">
                {currentReview.location}
              </p>
            </div>
          </div>

          {/* Carousel Manual Controls */}
          <div className="absolute bottom-6 right-6 md:bottom-8 md:right-12 flex gap-2">
            <button
              onClick={handlePrev}
              className="bg-construction-dark hover:bg-construction-yellow hover:text-construction-dark text-white p-2.5 rounded-lg border border-gray-800 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleNext}
              className="bg-construction-dark hover:bg-construction-yellow hover:text-construction-dark text-white p-2.5 rounded-lg border border-gray-800 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Auto indicator dots */}
        <div className="flex justify-center gap-1.5 mt-8">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIdx === i ? 'w-8 bg-construction-yellow' : 'w-2 bg-gray-700 hover:bg-gray-500'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Reviews;
