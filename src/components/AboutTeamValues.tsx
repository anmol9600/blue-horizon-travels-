import { motion } from 'motion/react';
import { valueProps } from '../data';
import { Compass, Headphones, BadgeCheck, ShieldCheck } from 'lucide-react';

const icons = {
  Compass,
  Headphones,
  BadgeCheck,
  ShieldCheck
};

export default function AboutTeamValues() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* About Us Tile */}
      <motion.section 
        id="about" 
        className="lg:col-span-8 bg-blue-100 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] border border-blue-600/10 p-6 md:p-10 flex flex-col justify-center overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 w-64 h-x64 bg-blue-200 rounded-full mix-blend-multiply opacity-50 blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 space-y-4">
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-blue-950">Why Choose Us?</h3>
            <p className="text-blue-900/80 leading-relaxed">
              Founded in 2005, Blue Horizon Travels has curated over 10,000 memories. We specialize in culturally immersive journeys with certified local guides for both national luxury tours and bespoke international holidays.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-white/60 backdrop-blur rounded-xl p-4 border border-white">
                <strong className="text-2xl font-bold text-blue-950 block">100%</strong>
                <small className="text-blue-800 font-medium whitespace-nowrap">Tailor-Made Packages</small>
              </div>
              <div className="bg-white/60 backdrop-blur rounded-xl p-4 border border-white">
                <strong className="text-2xl font-bold text-blue-950 block">24/7</strong>
                <small className="text-blue-800 font-medium">Premium Support</small>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/3 shrink-0 rounded-xl overflow-hidden shadow-lg border-2 border-white rotate-2 hover:rotate-0 transition-transform">
            <img 
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=400&auto=format&fit=crop" 
              alt="About Us"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </motion.section>

      {/* Value Propositions Grid inside a col */}
      <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
        {valueProps.slice(0, 2).map((item, idx) => {
          const Icon = icons[item.icon as keyof typeof icons];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white p-6 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] border border-blue-600/10 flex flex-col items-start min-h-[160px]"
            >
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-3">
                <Icon size={20} />
              </div>
              <h3 className="font-bold text-blue-950 mb-1">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
