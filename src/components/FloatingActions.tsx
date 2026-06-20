import { motion } from 'motion/react';
import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <motion.a
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        href="tel:+919876543210"
        className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-blue-500/50 transition-shadow relative group"
      >
        <span className="absolute right-full mr-4 bg-white text-blue-900 px-3 py-1 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg pointer-events-none">
          Call Now
        </span>
        <Phone size={24} className="fill-current" />
      </motion.a>
      
      <motion.a
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-[#25D366]/50 transition-shadow relative group"
      >
        <span className="absolute right-full mr-4 bg-white text-green-700 px-3 py-1 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg pointer-events-none">
          WhatsApp Us
        </span>
        <MessageCircle size={28} className="fill-current" />
      </motion.a>
    </div>
  );
}
