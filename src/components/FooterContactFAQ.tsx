import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { faqs, team } from '../data';
import { ChevronDown, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export default function FooterContactFAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5">

      {/* FAQ Section */}
      <section id="faq" className="lg:col-span-6 bg-white rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] border border-blue-600/10 p-6 md:p-8 flex flex-col">
        <div className="mb-6">
          <h2 className="text-2xl font-serif font-bold text-blue-950 mb-2">Travel FAQs</h2>
          <p className="text-sm text-slate-500">Common questions from our travelers.</p>
        </div>

        <div className="space-y-3 flex-grow">
          {faqs.slice(0, 3).map((faq, idx) => (
            <div 
              key={idx}
              className="border-b border-slate-100 pb-2 last:border-0"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full py-2 flex items-center justify-between font-bold text-left text-blue-950 text-sm hover:text-blue-600 transition-colors focus:outline-none"
              >
                <span>{faq.question}</span>
                <motion.div
                  animate={{ rotate: openFaq === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={16} className="text-blue-600" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openFaq === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-3 text-slate-600 text-xs leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="lg:col-span-6 bg-blue-100 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] border border-blue-600/10 p-6 md:p-8 flex flex-col justify-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply opacity-50 blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 flex flex-col h-full justify-between items-start">
          <div>
            <h2 className="text-3xl font-serif font-bold text-blue-950 mb-3">Ready to Start Your Journey?</h2>
            <p className="text-blue-900/80 mb-6 max-w-sm">Contact our expert travel curators today to get a personalized itinerary for your next unforgettable holiday.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold uppercase text-sm shadow-md hover:bg-blue-700 transition-all text-center">
              Request a Callback
            </button>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold uppercase text-sm shadow-md hover:bg-[#1ebd5a] transition-all flex items-center justify-center gap-2">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="lg:col-span-12 bg-blue-950 text-blue-100 rounded-2xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] p-8 flex flex-col md:flex-row items-center justify-between">
        <div className="flex flex-col items-center md:items-start mb-6 md:mb-0 gap-4">
          <h3 className="font-serif text-xl font-bold text-white">Blue Horizon Tours</h3>
          <div className="flex gap-4 text-xs font-medium text-blue-300">
            <span className="flex items-center gap-1"><MapPin size={14}/> Gurugram, India</span>
            <span className="flex items-center gap-1"><Phone size={14}/> +91 98765 43210</span>
            <span className="hidden sm:flex items-center gap-1"><Mail size={14}/> hello@bluehorizon.in</span>
          </div>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 rounded-full bg-blue-900 flex items-center justify-center hover:bg-gold-500 hover:text-blue-950 transition-colors">
                <Icon size={14} />
              </a>
            ))}
          </div>
          <span className="text-xs text-blue-400">© 2026 Blue Horizon Travels Ltd.</span>
        </div>
      </footer>
    </div>
  );
}
