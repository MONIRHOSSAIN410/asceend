import React from 'react';
import { Phone, Mail, MapPin, ArrowRight, Facebook, Instagram, Youtube } from 'lucide-react';
import { PageView } from '../types';

interface FooterProps {
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onRequestCall }) => {
  return (
    <footer className="bg-green-950 text-white pt-12 pb-0 border-t border-green-900/60 overflow-hidden relative">
      {/* Pre-Footer Action Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-linear-to-r from-green-900 via-green-800 to-green-900 rounded-2xl p-5 sm:p-8 shadow-xl border border-emerald-700/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-white mb-1">
              Ready to Build Your Dream? Let’s Start the Conversation
            </h3>
            {/* <p className="text-emerald-200 text-sm">
              Connect with our senior property advisors for exclusive project briefings and site visits.
            </p> */}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href="tel:+8801896006310"
              className="flex items-center gap-2 bg-green-700/80 hover:bg-green-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold border border-green-500/40 transition-colors"
            >
              <Phone className="w-4 h-4 text-green-300" />
              <span className="font-mono">+880 1896-006310</span>
            </a>

         
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-green-900">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <button
              onClick={() => onNavigate({ type: 'home' })}
              className="inline-block text-left cursor-pointer group"
              aria-label="Aasceend Group Home"
            >
              {/* White background container removed */}
              <img
                src="/assets/images/aasceend_logo_official_green_dark_bg.png"
                alt="Aasceend Group"
                className="h-10 sm:h-11 w-auto object-contain group-hover:scale-105 transition-transform"
              />
            </button>

            <p className="text-emerald-100 font-serif italic text-base leading-snug">
              "Your Dreams, Our Commitment.<br />
              Building Structures, Creating Ecosystems."
            </p>

            <p className="text-xs text-green-300/80 leading-relaxed max-w-sm">
              A forward-looking conglomerate driving sustainable urban development, technology infrastructure, academic consultancy, and high-impact industrial ventures across Bangladesh.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/AasceendGroup/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-green-900/80 hover:bg-[#1877F2] flex items-center justify-center text-green-200 hover:text-white transition-colors"
                aria-label="Aasceend Group on Facebook"
                title="Aasceend Group on Facebook"
              >
                <Facebook className="w-4 h-4 fill-current" />
              </a>
<<<<<<< HEAD
              <a
                href="https://www.youtube.com/@AasceendGreenTown"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-green-900/80 hover:bg-[#FF0000] flex items-center justify-center text-green-200 hover:text-white transition-colors"
                aria-label="Aasceend Green Town on YouTube"
                title="Aasceend Green Town on YouTube"
              >
=======

              <a
                href="https://www.instagram.com/purbachal_aasceend_town/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-green-900/80 hover:bg-[#E4405F] flex items-center justify-center text-green-200 hover:text-white transition-colors"
                aria-label="Purbachal Aasceend Town on Instagram"
                title="Purbachal Aasceend Town on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="https://www.youtube.com/@AasceendGreenTown"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-green-900/80 hover:bg-[#FF0000] flex items-center justify-center text-green-200 hover:text-white transition-colors"
                aria-label="Aasceend Green Town on YouTube"
                title="Aasceend Green Town on YouTube"
              >
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                <Youtube className="w-4 h-4" />
              </a>

              <a
                href="https://www.instagram.com/aasceendgroup/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-green-900/80 hover:bg-[#E4405F] flex items-center justify-center text-green-200 hover:text-white transition-colors"
                aria-label="Aasceend Group on Instagram"
                title="Aasceend Group on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Get In Touch - Offices Column */}
          <div className="lg:col-span-8 space-y-6">
            <h4 className="text-lg font-bold font-heading text-white border-b border-green-800 pb-2">
              Get In Touch
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Corporate Office */}
              <div className="bg-green-900/40 p-4 rounded-xl border border-green-800/60 space-y-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-green-400 mt-1 shrink-0" />
                  <div>
                    <span className="font-semibold text-xs text-white uppercase tracking-wider block">
                      Corporate, Marketing & Sales Office
                    </span>
                    <p className="text-xs text-green-200 mt-1 leading-relaxed">
                      House No - 531, Level - 03, Road No - 11, Baridhara DOHS, Dhaka - 1206, Bangladesh.
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-green-800/40 flex flex-col gap-1 text-xs">
                  <a
                    href="tel:+8801896006310"
                    className="flex items-center gap-2 text-green-300 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-green-400" />
                    <span className="font-mono">+880 1896-006310</span>
                  </a>
                 </div>
              </div>

              {/* Branch Offices */}
              <div className="space-y-4">
                {/* Business Development */}
                <div className="bg-green-900/40 p-3.5 rounded-xl border border-green-800/60">
                  <span className="font-semibold text-xs text-white uppercase tracking-wider block">
                    Business Development, Marketing & Sales Office
                  </span>
                  <p className="text-xs text-emerald-200 mt-1 leading-relaxed">
                    House No - 531, Level - 03, Road No - 11, Baridhara DOHS, Dhaka - 1206, Bangladesh.
                  </p>
                </div>

                {/* Estate Legal Office */}
                <div className="bg-green-900/40 p-3.5 rounded-xl border border-green-800/60">
                  <span className="font-semibold text-xs text-white uppercase tracking-wider block">
                    Estate, Legal, Marketing & Sales Office
                  </span>
                  <p className="text-xs text-emerald-200 mt-1 leading-relaxed">
                    House No - 531, Level - 03, Road No - 11, Baridhara DOHS, Dhaka - 1206, Bangladesh.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Notice */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-green-300 text-center sm:text-left">
          <div>
            © 2026 <span className="font-semibold text-white">Aasceend Group</span> | All rights reserved
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={() => onNavigate({ type: 'about' })}
              className="hover:text-white transition-colors"
            >
              About Us
            </button>
            <button
              onClick={() => onNavigate({ type: 'privacy' })}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onNavigate({ type: 'contact' })}
              className="hover:text-white transition-colors"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
<<<<<<< HEAD
</footer>
=======

      {/* Giant Bottom Brand Watermark */}
      {/* <div className="relative w-full overflow-hidden select-none pointer-events-none mt-8 sm:mt-12 flex justify-center items-end"> */}
        {/* Ambient Center Spotlight Glow */}
        {/* <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-150 sm:w-225 lg:w-300 h-80 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 50% 60% at 50% 100%, rgba(16, 185, 129, 0.28) 0%, rgba(5, 150, 105, 0.12) 45%, rgba(5, 46, 22, 0) 75%)',
          }}
        />

        <span
          className="relative text-center font-black tracking-[-0.035em] leading-none whitespace-nowrap block"
          style={{
            fontSize: 'clamp(2.75rem, 11.5vw, 12.5rem)',
            background: 'linear-gradient(90deg, rgba(8, 138, 26, 0.12) 0%, rgba(255,255,255,0.35) 24%, rgba(255,255,255,1) 50%, rgba(255,255,255,0.35) 76%, rgba(255,255,255,0.12) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '-0.15em',
          }}
        >
          Aasceend Group
        </span> */}
      {/* </div> */}
    </footer>
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
  );
};