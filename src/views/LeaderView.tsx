import React from 'react';
<<<<<<< HEAD
import { PageView } from '../types';
=======
import { Mail, Phone, Facebook } from 'lucide-react';
import { PageView, LeaderData } from '../types';
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
import { LEADERS } from '../data/mockData';

interface LeaderViewProps {
  leaderId: string;
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

const LEADER_HEADINGS: Record<string, string> = {
  ceo: 'MESSAGE FROM MD & CEO',
  'co-chairman': 'MESSAGE FROM CHAIRMAN & COO',
  'vice-chairman': 'MESSAGE FROM VICE CHAIRMAN',
  'deputy-md': 'MESSAGE FROM DEPUTY MD',
};

export const LeaderView: React.FC<LeaderViewProps> = ({
  leaderId,
  onNavigate,
}) => {
  const currentLeader = LEADERS.find((l) => l.id === leaderId) || LEADERS[0];
  const displayedPhoto = currentLeader.photoUrl;
<<<<<<< HEAD
  const headingText = LEADER_HEADINGS[currentLeader.id] || `MESSAGE FROM ${currentLeader.name}`;

  return (
    <div className="bg-white">
      {/* Top Dark Hero Banner */}
      <section className="relative pt-28 pb-16 bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 ">
=======

  return (
    <div className="pb-16 space-y-12">
      
      {/* 1. Header Hero Banner */}
      <section className="relative pt-28 pb-16 bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
            alt={currentLeader.title}
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-900/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold font-heading text-white leading-tight">
            {currentLeader.title}
          </h1>
        </div>
      </section>

<<<<<<< HEAD
      {/* Leadership Switcher Pill Tabs */}
      <section className="bg-white py-6 sm:py-8 border-b border-neutral-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Leadership Team"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-neutral-100 border border-neutral-200/80 shadow-xs"
          >
            {LEADERS.map((leader) => {
              const isActive = leader.id === currentLeader.id;
              return (
                <button
                  key={leader.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onNavigate({ type: 'leader', leaderId: leader.id })}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#00a63e] text-white shadow-sm'
                      : 'text-neutral-600 hover:text-neutral-900 hover:bg-white/70'
                  }`}
                >
                  {leader.name}
                </button>
              );
            })}
          </div>
=======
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
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
        </div>
      </section>

<<<<<<< HEAD
      {/* Leader Portrait & Message Section */}
      <section className="py-10 sm:py-14 pb-16 sm:pb-20 bg-white lg:bg-[#f7f7f7]">
        <div className="max-w-xl lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-14 items-stretch bg-[#f7f7f7]">

            {/* Left / Top Column: Clean Portrait */}
            <div className="lg:col-span-5 w-full aspect-[4/4.4] lg:aspect-auto lg:h-145 overflow-hidden bg-neutral-200">
=======
      {/* 3. Main Leader Profile Content */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Portrait, Title & Social Links */}
          <div className="lg:col-span-4 bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm lg:sticky lg:top-28 space-y-6">
            <div className="relative rounded-2xl overflow-hidden aspect-4/5 shadow-inner bg-neutral-100 dark:bg-neutral-800">
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
              <img
                src={displayedPhoto}
                alt={currentLeader.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

<<<<<<< HEAD
            {/* Right / Bottom Column: Fixed Heading, Scrollable Message Body, Fixed Signature */}
            <div className="lg:col-span-7 lg:h-145 flex flex-col justify-between p-6 sm:p-8 lg:p-0 lg:py-3">
              <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-light tracking-wide text-neutral-800 uppercase leading-tight mb-4 sm:mb-5 lg:mb-6 shrink-0">
                {headingText}
              </h2>

              <div className="h-40 sm:h-48 lg:h-auto lg:flex-1 lg:min-h-0 overflow-y-auto overscroll-contain touch-pan-y leader-message-scroll pr-3 sm:pr-5 lg:pr-6 space-y-4 text-sm sm:text-[15px] leading-[1.8] text-neutral-600">
                {currentLeader.bioParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    dangerouslySetInnerHTML={{ __html: para }}
                  />
                ))}
              </div>

              <div className="pt-5 lg:pt-6 shrink-0">
                <div className="w-8 h-px bg-neutral-400 mb-3" />
                <div className="text-sm sm:text-base font-medium tracking-wide text-neutral-800 uppercase">
                  {currentLeader.name}
                </div>
                <div className="text-xs tracking-wider text-neutral-500 uppercase mt-1">
                  {currentLeader.title}
                </div>
                <div className="text-xs tracking-wider text-neutral-500 uppercase mt-0.5">
                  {currentLeader.roleDescription}
                </div>
              </div>
=======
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
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
            </div>

          </div>
<<<<<<< HEAD
=======

          {/* Right Column: Full Biography Prose */}
          <div className="lg:col-span-8 bg-white dark:bg-neutral-900 rounded-3xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4 text-neutral-700 dark:text-neutral-300 text-xs sm:text-sm leading-relaxed">
            {currentLeader.bioParagraphs.map((para, idx) => (
              <p
                key={idx}
                dangerouslySetInnerHTML={{ __html: para }}
              />
            ))}
          </div>

>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
        </div>
      </section>
    </div>
  );
};