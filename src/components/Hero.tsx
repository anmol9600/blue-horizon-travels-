import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { sliderImages } from '../data';

export default function HeroSlider({ onBookClick }: { onBookClick: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slideNext = () => setCurrentIndex((prev) => (prev + 1) % sliderImages.length);
  const slidePrev = () => setCurrentIndex((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);

  return (
    <div id="home" className="relative h-[600px] md:h-[500px] w-full bg-blue-950 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] border border-blue-600/10 overflow-hidden flex flex-col justify-end">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-blue-950/30 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent z-10" />
          <img 
            src={sliderImages[currentIndex].url} 
            alt={sliderImages[currentIndex].title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-20 pb-16 px-8 md:px-12 w-full flex flex-col md:flex-row md:items-end justify-between">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-4">
                {sliderImages[currentIndex].title}
              </h1>
              <p className="text-white/90 text-lg md:text-xl font-medium tracking-wide mb-8 max-w-lg">
                {sliderImages[currentIndex].subtitle}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-blue-950 px-6 py-3 rounded-xl font-bold uppercase text-sm shadow-lg hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
          >
            National Tours
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBookClick}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold uppercase text-sm shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
          >
            View International
          </motion.button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-8 right-8 z-30 flex gap-3 hidden md:flex">
        <button 
          onClick={slidePrev}
          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-blue-900 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={slideNext}
          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-blue-900 transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>
      
      {/* Dots */}
      <div className="absolute top-8 right-8 z-30 flex gap-2">
        {sliderImages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'bg-white w-8' : 'bg-white/50 hover:bg-white/80 w-2'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
