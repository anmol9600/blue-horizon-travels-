import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Globe } from 'lucide-react';

export default function Navbar({ onContactClick }: { onContactClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Packages', href: '#packages' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-4 left-0 right-0 mx-auto w-[calc(100%-2rem)] max-w-7xl z-50 rounded-2xl transition-all duration-300 flex items-center justify-between px-6 py-4 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] border border-blue-600/10 ${
        scrolled ? 'bg-blue-950/95 backdrop-blur-md' : 'bg-blue-950'
      }`}
    >
      <a href="#home" className="flex items-center gap-2 font-serif text-2xl font-bold tracking-tight text-white transition-colors">
        <Globe className="text-white" size={28} />
        Blue Horizon
      </a>

      {/* Desktop Nav */}
      <div className="hidden lg:flex items-center gap-8">
        <ul className="flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href}
                className="text-sm font-medium text-white/90 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        
        <div className="flex items-center gap-4 border-l border-white/20 pl-6 ml-2">
          <a href="tel:+919876543210" className="flex items-center gap-2 font-semibold text-white hover:text-blue-200 transition-colors">
            <Phone size={18} />
            <span className="hidden xl:inline">+91 98765 43210</span>
          </a>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onContactClick}
            className="bg-white text-blue-950 px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:bg-blue-50 transition-all uppercase tracking-wide"
          >
            Contact Us
          </motion.button>
        </div>
      </div>

      {/* Mobile Toggle */}
      <button 
        className="lg:hidden p-2 rounded-md text-white"
        onClick={() => setMobileMenuOpen(true)}
      >
        <Menu size={28} />
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl overflow-hidden border border-blue-600/10 lg:hidden flex flex-col"
          >
            <div className="p-6 pb-2">
              <ul className="flex flex-col gap-4 text-xl font-serif text-blue-950">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="hover:text-blue-600 transition-colors block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-slate-50 mt-auto flex flex-col gap-4 border-t border-slate-100">
              <a href="tel:+919876543210" className="flex items-center gap-3 text-lg text-blue-950 font-medium hover:text-blue-600">
                <Phone size={20} /> +91 98765 43210
              </a>
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  onContactClick();
                }}
                className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold uppercase text-sm hover:bg-blue-700 transition-colors shadow-md"
              >
                Request Callback
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
