import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSlider from './components/Hero';
import AboutTeamValues from './components/AboutTeamValues';
import Packages from './components/Packages';
import MediaSections from './components/MediaSections';
import FooterContactFAQ from './components/FooterContactFAQ';
import FloatingActions from './components/FloatingActions';
import PopupModal from './components/PopupModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState('');

  const handleOpenContact = () => {
    setModalContext('contact');
    setModalOpen(true);
  };

  const handleOpenBooking = (pkgName: string = '') => {
    setModalContext(`package: ${pkgName}`);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F0F7FF] font-sans selection:bg-blue-200">
      <Navbar onContactClick={handleOpenContact} />
      
      <main className="pt-28 pb-10 px-4 md:px-6 max-w-7xl mx-auto flex flex-col gap-5">
        <HeroSlider onBookClick={() => handleOpenBooking('Custom Trip')} />
        <Packages onBookClick={handleOpenBooking} />
        <AboutTeamValues />
        <MediaSections />
        <FooterContactFAQ />
      </main>

      <FloatingActions />
      <PopupModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        context={modalContext} 
      />
    </div>
  );
}
