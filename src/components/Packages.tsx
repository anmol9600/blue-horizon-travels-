import { motion } from 'motion/react';
import { packagesData } from '../data';
import { MapPin, Clock, CalendarDays } from 'lucide-react';

export default function Packages({ onBookClick }: { onBookClick: (pkgName: string) => void }) {
  return (
    <section id="packages" className="bg-white rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] border border-blue-600/10 p-6 md:p-10 relative overflow-hidden">
      <div className="relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4"
        >
          <div>
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Our Destinations</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-blue-950">Hot Deals This Season</h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold uppercase text-sm shadow-md hover:bg-blue-700 transition-all whitespace-nowrap"
          >
            Explore All 150+ Packages
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packagesData.slice(0, 6).map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5, borderColor: '#2563eb' }}
              className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-xl hover:bg-blue-50 transition-all duration-300 group flex flex-col cursor-pointer"
              onClick={() => onBookClick(pkg.title)}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide shadow-sm">
                  {pkg.type}
                </div>
              </div>
              
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex items-center gap-2 text-slate-500 text-xs mb-2">
                  <MapPin size={14} className="text-blue-500" /> {pkg.destination}
                </div>
                <h3 className="text-lg font-serif font-bold text-blue-950 mb-2 group-hover:text-blue-600 transition-colors">
                  {pkg.title}
                </h3>
                
                <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium mb-4">
                  <Clock size={14} className="text-slate-400" /> {pkg.duration}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 relative">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookClick(pkg.title);
                    }}
                    className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold uppercase text-xs shadow-md hover:bg-blue-700 transition-all text-center border-none"
                  >
                    Book Now
                  </motion.button>
                  <a
                    href={`https://wa.me/919876543210?text=Hi, I am interested in the ${pkg.title} package.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex shrink-0 w-12 h-12 bg-[#25D366] text-white rounded-xl items-center justify-center hover:bg-[#1ebd5a] transition-all shadow-md group-hover:scale-110"
                    title="WhatsApp Us"
                  >
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
