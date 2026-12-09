import React, { useState, useEffect } from 'react';
import { ArrowUp, Facebook } from 'lucide-react';

interface FloatingActionsProps {
  onRequestCall: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onRequestCall }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed right-3 sm:right-5 bottom-4 sm:bottom-6 z-40 flex flex-col items-center gap-3 sm:gap-3.5">
      
      {/* Facebook Quick Link */}
      <a
        href="https://www.facebook.com/AasceendGroup/"
        target="_blank"
        rel="noopener noreferrer"
<<<<<<< HEAD
        className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white flex items-center justify-center shadow-xl transition-transform hover:scale-110 active:scale-95"
=======
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white flex items-center justify-center shadow-xl transition-transform hover:scale-110 active:scale-95"
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
        title="Visit Aasceend Group on Facebook"
        aria-label="Facebook Page"
        style={{ width: '52px', height: '52px' }}
      >
<<<<<<< HEAD
        <Facebook className="w-6 h-6 fill-white" />
=======
        <Facebook className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
      </a>

      {/* WhatsApp Quick Chat */}
      <a
        href="https://wa.me/8801896006310"
        target="_blank"
        rel="noreferrer"
<<<<<<< HEAD
        className="rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center shadow-xl transition-transform hover:scale-110 active:scale-95"
=======
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#138b3f] hover:bg-[#07973e] text-white flex items-center justify-center shadow-xl transition-transform hover:scale-110 active:scale-95"
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
        title="Chat with Aasceend Group on WhatsApp"
        aria-label="WhatsApp"
        style={{ width: '52px', height: '52px' }}
      >
<<<<<<< HEAD
        {/* Official WhatsApp SVG Icon */}
        <svg viewBox="0 0 32 32" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 2C8.268 2 2 8.268 2 16c0 2.44.655 4.73 1.8 6.71L2 30l7.52-1.77A13.94 13.94 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.5a11.44 11.44 0 01-5.84-1.6l-.42-.25-4.46 1.05 1.08-4.34-.27-.44A11.46 11.46 0 014.5 16C4.5 9.596 9.596 4.5 16 4.5S27.5 9.596 27.5 16 22.404 27.5 16 27.5z"
            fill="white"
          />
          <path
            d="M21.9 18.98c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.51-.16-.73.16-.21.32-.83 1.04-1.02 1.26-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55-.19-.01-.4-.01-.62-.01-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.69s1.16 3.12 1.32 3.33c.16.21 2.28 3.48 5.53 4.88.77.33 1.37.53 1.84.68.77.24 1.48.21 2.03.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37z"
            fill="white"
          />
        </svg>
      </a>

=======
        <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
      </a>

      {/* Floating Call Back Request button */}
      <button
        onClick={onRequestCall}
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-green-700 hover:bg-green-800 text-white flex items-center justify-center shadow-xl transition-transform hover:scale-110 active:scale-95"
        title="Request Call Back"
        aria-label="Request Call Back"
      >
        <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
<<<<<<< HEAD
          className="rounded-full bg-neutral-900/90 dark:bg-white/90 hover:bg-neutral-900 dark:hover:bg-white text-white dark:text-neutral-900 flex items-center justify-center shadow-xl transition-all hover:scale-110 active:scale-95 animate-in fade-in"
=======
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-neutral-900/90 dark:bg-white/90 hover:bg-neutral-900 dark:hover:bg-white text-white dark:text-neutral-900 flex items-center justify-center shadow-xl transition-all hover:scale-110 active:scale-95 animate-in fade-in"
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
          title="Back to Top"
          aria-label="Scroll to Top"
          style={{ width: '52px', height: '52px' }}
        >
<<<<<<< HEAD
          <ArrowUp className="w-6 h-6" />
=======
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
        </button>
      )}
    </div>
  );
};
