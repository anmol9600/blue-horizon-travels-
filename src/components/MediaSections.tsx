import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { caseStudies, galleryImages, reviews } from '../data';
import { Star, Quote, ChevronDown, ChevronUp } from 'lucide-react';

export default function MediaSections() {
  const [activeReview, setActiveReview] = useState(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Reviews Tile */}
      <section id="reviews" className="lg:col-span-4 bg-blue-800 text-white rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4"></div>
        <div>
          <div className="flex gap-1 mb-6 text-gold-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="fill-current" />
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeReview}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="min-h-[140px]"
            >
              <p className="font-serif italic text-blue-50 mb-6 leading-relaxed">
                "{reviews[activeReview].text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white text-blue-800 flex items-center justify-center font-bold text-xs uppercase">
                  {reviews[activeReview].name.charAt(0)}
                </div>
                <div>
                  <strong className="text-white block text-sm">{reviews[activeReview].name}</strong>
                  <small className="text-blue-200">Verified Traveler</small>
                </div>
              </div>
            </motion.div>  
          </AnimatePresence>
        </div>
        <div className="flex gap-2 mt-6">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveReview(idx)}
              className={`h-1.5 rounded-full transition-all ${activeReview === idx ? 'bg-white w-6' : 'bg-white/30 w-1.5'}`}
            />
          ))}
        </div>
      </section>

      {/* Case Studies Tile */}
      <section className="lg:col-span-4 bg-white rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] border border-blue-600/10 p-6 flex flex-col">
          <h3 className="text-xl font-serif font-bold text-blue-950 mb-4">Featured Stories</h3>
          <div className="space-y-4 flex-grow flex flex-col justify-center">
            {caseStudies.slice(0, 2).map((study, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-100 cursor-pointer group"
              >
                <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden">
                  <img 
                    src={study.image} 
                    alt={study.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">{study.metric}</div>
                  <h4 className="text-sm font-bold text-blue-950 group-hover:text-blue-600 transition-colors line-clamp-2">{study.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 border border-blue-200 text-blue-700 bg-blue-50 rounded-lg text-sm font-bold hover:bg-blue-600 hover:text-white transition-colors">
            View All Stories
          </button>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="lg:col-span-4 bg-white rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] border border-blue-600/10 p-4">
        <div className="grid grid-cols-2 grid-rows-2 gap-2 h-full min-h-[250px]">
          {galleryImages.slice(0, 3).map((img, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02, zIndex: 10 }}
              className={`relative rounded-xl overflow-hidden ${idx === 0 ? 'col-span-1 row-span-2' : ''}`}
            >
              <img 
                src={img} 
                alt={`Gallery ${idx}`} 
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
