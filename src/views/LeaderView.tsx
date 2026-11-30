import React from 'react';
import { Mail, Phone, Facebook } from 'lucide-react';
import { PageView, LeaderData } from '../types';
import { LEADERS } from '../data/mockData';

interface LeaderViewProps {
  leaderId: string;
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

export const LeaderView: React.FC<LeaderViewProps> = ({
  leaderId,
  onNavigate,
  onRequestCall
}) => {
  const currentLeader = LEADERS.find((l) => l.id === leaderId) || LEADERS[0];
  const displayedPhoto = currentLeader.photoUrl;

  return (
    <div className="pb-16 space-y-12">
      
      {/* 1. Header Hero Banner */}
      <section className="relative pt-28 pb-16 bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
            alt="Corporate Banner"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-900/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-2">
        
          <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-white">
            {currentLeader.title}
          </h1>
          {/* <p className="text-sm sm:text-base  font-medium">
            {currentLeader.roleDescription}
          </p> */}
        </div>
        
      </section>

      {/* 2. Leader Selector Tabs */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 bg-neutral-100 dark:bg-neutral-800/80 rounded-2xl border border-neutral-200 dark:border-neutral-700">
          {LEADERS.map((leader) => (
            <button
              key={leader.id}
              onClick={() => onNavigate({ type: 'leader', leaderId: leader.id })}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-semibold transition-all cursor-pointer ${
                leader.id === currentLeader.id
                  ? 'bg-green-600 text-white shadow-md'
                  : 'text-neutral-600 dark:text-neutral-300 hover:text-green-600'
              }`}
            >
              {leader.name}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Main Leader Profile Content */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Portrait, Title & Social Links */}
          <div className="lg:col-span-4 bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm lg:sticky lg:top-28 space-y-6">
            <div className="relative rounded-2xl overflow-hidden aspect-4/5 shadow-inner bg-neutral-100 dark:bg-neutral-800">
              <img
                src={displayedPhoto}
                alt={currentLeader.name}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xl font-extrabold font-heading text-neutral-900 dark:text-white">
                {currentLeader.name}
              </h2>
              <p className="text-xs font-bold text-green-600 dark:text-green-400 leading-snug">
                {currentLeader.title}
              </p>
              <p className="text-xs text-neutral-500 font-medium">
                {currentLeader.roleDescription}
              </p>
            </div>

            {/* Social / Connect icons */}
            <div className="flex items-center gap-2 pt-2 border-t border-neutral-100 dark:border-neutral-800">
              <a
                href={currentLeader.socialLinks?.facebook && currentLeader.socialLinks.facebook !== '#' ? currentLeader.socialLinks.facebook : "https://www.facebook.com/AasceendGroup/"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-[#1877F2] hover:text-white flex items-center justify-center text-neutral-600 dark:text-neutral-300 transition-colors"
                aria-label="Aasceend Group on Facebook"
                title="Aasceend Group on Facebook"
              >
                <Facebook className="w-4 h-4 fill-current" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-green-600 hover:text-white flex items-center justify-center text-neutral-600 dark:text-neutral-300 text-xs font-bold transition-colors"
                aria-label="X"
              >
                X
              </a>
              <a
                href="https://wa.me/8801896006310"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-green-600 hover:text-white flex items-center justify-center text-neutral-600 dark:text-neutral-300 text-xs font-bold transition-colors"
                aria-label="WhatsApp"
              >
                WA
              </a>
              <a
                href="mailto:info@aasceend.com"
                className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-green-600 hover:text-white flex items-center justify-center text-neutral-600 dark:text-neutral-300 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>

            <button
              onClick={onRequestCall}
              className="w-full bg-green-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-xs transition-colors shadow-md"
            >
              Schedule Executive Consultation
            </button>
          </div>

          {/* Right Column: Full Biography Prose */}
          <div className="lg:col-span-8 bg-white dark:bg-neutral-900 rounded-3xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4 text-neutral-700 dark:text-neutral-300 text-xs sm:text-sm leading-relaxed">
            {currentLeader.bioParagraphs.map((para, idx) => (
              <p
                key={idx}
                dangerouslySetInnerHTML={{ __html: para }}
              />
            ))}
          </div>

        </div>
      </section>

    </div>
  );
};