import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Building2,
  ShieldCheck,
  Award,
  Phone
} from 'lucide-react';
import { PageView } from '../types';
import { PROJECTS, DIVISIONS } from '../data/mockData';

const PROPERTY_DEV_PROJECTS = [
  { id: 'purbachal-aasceend-town', name: 'Purbachal Aasceend Town' },
  { id: 'ag-dhaka-town', name: 'AG Dhaka Town' },
  { id: 'aasceend-eastern-town', name: 'Aasceend Eastern Town' },
  { id: 'aasceend-town', name: 'Aasceend Town' },
  { id: 'aasceend-river-view-town', name: 'Aasceend River View Town' },
];

const TOWN_DEV_PROJECTS = [
  { id: 'aasceend-green-town', name: 'Aasceend Green Town' },
];

const HOTEL_RESORT_PROJECTS = [
  { id: 'eden-paradise-resort', name: 'EDEN Paradise Resort' },
  { id: 'aasceend-riviera-resort', name: 'Aasceend Rivera Resort' },
  { id: 'signature-bay-hotel', name: 'Signature Bay Hotel' },
  { id: 'chhoya-soa-resort', name: 'Soa Resort' },
];

<<<<<<< HEAD
const NAVBAR_DIVISIONS = DIVISIONS.filter(
  (div) => div.id !== 'ag-six-point' && div.id !== 'ag-media-communications'
);

const NAVBAR_PROJECTS = PROJECTS.filter(
  (proj) => proj.id !== 'ag-six-point-town' && proj.id !== 'ag-six-point-resort'
);
=======
const AG_SIX_POINT_PROJECTS = [
  { id: 'ag-six-point-town', name: 'AG Six Point Town' },
  { id: 'ag-six-point-resort', name: 'AG Six Point Resort' },
];
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28

interface HeaderProps {
  currentView: PageView;
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onRequestCall
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordions, setMobileAccordions] = useState<
    Record<string, boolean>
  >({
    about: false,
    divisions: false,
    projects: false,
    media: false,
    sustainability: false,
  });

  const [mobileSubmenus, setMobileSubmenus] = useState<Record<string, boolean>>({
    'real-estate': false,
    'town-development': false,
    'hotel-resort': false,
<<<<<<< HEAD
=======
    'ag-six-point': false,
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
  });

  const toggleMobileAccordion = (section: string) => {
    setMobileAccordions(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const toggleMobileSubmenu = (key: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    setMobileSubmenus(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [propertySubmenuOpen, setPropertySubmenuOpen] = useState(false);
  const [townSubmenuOpen, setTownSubmenuOpen] = useState(false);
  const [hotelSubmenuOpen, setHotelSubmenuOpen] = useState(false);
<<<<<<< HEAD
=======
  const [agSixPointSubmenuOpen, setAgSixPointSubmenuOpen] = useState(false);
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [isPastHero, setIsPastHero] = useState(false);
  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const closeAllSubmenus = () => {
    setPropertySubmenuOpen(false);
    setTownSubmenuOpen(false);
    setHotelSubmenuOpen(false);
<<<<<<< HEAD
=======
    setAgSixPointSubmenuOpen(false);
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
        closeAllSubmenus();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Smart Navbar Scroll & Cursor Logic (Auto-hide on scroll down past hero, show on scroll up or mouse up)
  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const checkHeroBoundary = () => {
      const hero = document.getElementById('hero-section');
      if (hero) {
        const heroBottom = hero.getBoundingClientRect().bottom;
        return heroBottom <= 80;
      }
      return window.scrollY > 80;
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const pastHero = checkHeroBoundary();
      setIsPastHero(pastHero);

      if (currentScrollY <= 10) {
        setIsNavbarVisible(true);
      } else if (!pastHero) {
        // Inside hero section / top of page: always visible
        setIsNavbarVisible(true);
      } else {
        const diff = currentScrollY - lastScrollY.current;
        if (diff > 4) {
          // Scrolling down: hide navbar
          setIsNavbarVisible(false);
          setActiveDropdown(null);
          closeAllSubmenus();
        } else if (diff < -4) {
          // Scrolling up: show navbar
          setIsNavbarVisible(true);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    const handleWheel = (event: WheelEvent) => {
      if (window.scrollY <= 10) {
        setIsNavbarVisible(true);
        return;
      }
      const pastHero = checkHeroBoundary();
      if (!pastHero) {
        setIsNavbarVisible(true);
        return;
      }

      if (event.deltaY > 4) {
        // Mouse wheel scrolled down: hide navbar
        setIsNavbarVisible(false);
        setActiveDropdown(null);
        closeAllSubmenus();
      } else if (event.deltaY < -4) {
        // Mouse wheel scrolled up: show navbar
        setIsNavbarVisible(true);
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      // If cursor moves near the top of viewport (within 70px)
      if (event.clientY <= 70) {
        setIsNavbarVisible(true);
      }
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleScroll);
    };
  }, [currentView.type]);

  // Lock body scroll & handle Escape/resize when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1280) setMobileMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleNav = (view: PageView) => {
    onNavigate(view);
    setActiveDropdown(null);
    closeAllSubmenus();
    setMobileMenuOpen(false);
    setIsNavbarVisible(true);
    setIsPastHero(false);
  };

  const showHeader = !isPastHero || isNavbarVisible || Boolean(activeDropdown) || mobileMenuOpen;

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => {
          setActiveDropdown(null);
          closeAllSubmenus();
        }}
        className={`w-full z-50 transition-all duration-300 ease-in-out bg-black border-b border-neutral-800 shadow-md py-3.5 fixed top-0 left-0 right-0 ${
          showHeader
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo Lockup */}
          <a 
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNav({ type: 'home' });
            }}
            className="flex items-center group text-left cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
            aria-label="Aasceend Group"
          >
            <div className="flex items-center">
              <img 
                src="/assets/images/aasceend_logo_official_green_dark_bg.png" 
                alt="Aasceend Group" 
                className="h-8 sm:h-10 w-auto object-contain"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src !== '/assets/images/aasceend_logo_white.png') {
                    target.src = '/assets/images/aasceend_logo_white.png';
                  }
                }}
              />
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav ref={dropdownRef} className="hidden xl:flex items-center gap-0.5 2xl:gap-1 font-medium text-[15px]">
            
            {/* Home */}
            <button
              type="button"
              onClick={() => handleNav({ type: 'home' })}
<<<<<<< HEAD
              className={`px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
=======
              className={`px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                currentView.type === 'home'
                  ? 'text-emerald-400 font-bold'
                  : 'text-neutral-200 hover:text-emerald-400 font-medium'
              }`}
            >
              Home
            </button>

            {/* About Aasceend Dropdown */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'about' ? null : 'about')}
                onMouseEnter={() => setActiveDropdown('about')}
<<<<<<< HEAD
                className={`flex items-center gap-1 px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
=======
                className={`flex items-center gap-1 px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                  ['about', 'leader', 'investor', 'privacy', 'accreditations'].includes(currentView.type)
                    ? 'text-green-400 font-bold'
                    : 'text-neutral-200 hover:text-green-400 font-medium'
                }`}
              >
                <span>About Aasceend</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200" />
              </button>

              {activeDropdown === 'about' && (
                <div 
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="absolute left-0 top-full w-80 bg-white backdrop-blur-md rounded-xl shadow-2xl border border-neutral-200 py-2.5 z-50 text-neutral-800 text-sm"
                >
                  <button
                    type="button"
                    onClick={() => handleNav({ type: 'about' })}
                    className="w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 flex items-center gap-2.5 transition-colors text-neutral-800 cursor-pointer"
                  >
                    <Building2 className="w-4 h-4 text-green-700" />
                    <span>About Us</span>
                  </button>
                  <div className="h-px bg-neutral-200 my-1" />
                  
                  <div className="px-4 py-1 text-[11px] font-semibold text-neutral-600 uppercase tracking-wider">
                    Leadership Team
                  </div>

                  <button
                    type="button"
                    onClick={() => handleNav({ type: 'leader', leaderId: 'ceo' })}
                    className="w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 flex flex-col transition-colors cursor-pointer"
                  >
<<<<<<< HEAD
                    <span className="font-bold text-xs text-neutral-800">Founder, Senior Chief Advisor, MD &amp; CEO</span>
=======
                    <span className="font-bold text-xs text-neutral-800">Founder, Senior Chief Advisor, MD & CEO</span>
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                    <span className="text-[11px] text-neutral-700 font-semibold">Khondokar Mohibur Rahman</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNav({ type: 'leader', leaderId: 'co-chairman' })}
                    className="w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 flex flex-col transition-colors cursor-pointer"
                  >
                    <span className="font-bold text-xs text-neutral-800">Founder, Chief Advisor, Chairman &amp; COO</span>
                    <span className="text-[11px] text-neutral-700 font-semibold">Khandoker Asadur Rahman</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNav({ type: 'leader', leaderId: 'vice-chairman' })}
                    className="w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 flex flex-col transition-colors cursor-pointer"
                  >
                    <span className="font-bold text-xs text-neutral-800">Founder, Vice Chief Advisor, Vice Chairman</span>
                    <span className="text-[11px] text-neutral-700 font-semibold">Md. Mahafuzur Rahaman</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNav({ type: 'leader', leaderId: 'deputy-md' })}
                    className="w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 flex flex-col transition-colors cursor-pointer"
                  >
<<<<<<< HEAD
                    <span className="font-bold text-xs text-neutral-800">Founder, Chief Advisor, Deputy Managing Director</span>
=======
                    <span className="font-bold text-xs text-neutral-800">Founder, Chief Advisor, Deputy Managing Director  </span>
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                    <span className="text-[11px] text-neutral-700 font-semibold">Khandoker Moinur Rahman</span>
                  </button>

                  <div className="h-px bg-neutral-200 my-1" />

                  <button
<<<<<<< HEAD
                    type="button"
                    onClick={() => handleNav({ type: 'privacy' })}
                    className="w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 flex items-center gap-2.5 transition-colors text-neutral-800 cursor-pointer"
=======
                    onClick={() => handleNav({ type: 'privacy' })}
                    className="w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 flex items-center gap-2.5 transition-colors text-neutral-800"
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                  >
                    <ShieldCheck className="w-4 h-4 text-green-700" />
                    <span>Privacy Policy</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleNav({ type: 'accreditations' })}
                    className="w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 flex items-center gap-2.5 transition-colors text-neutral-800 cursor-pointer"
                  >
                    <Award className="w-4 h-4 text-green-700" />
                    <span>Accreditations &amp; Awards</span>
                  </button>
                </div>
              )}
            </div>

            {/* Divisions Dropdown */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'divisions' ? null : 'divisions')}
                onMouseEnter={() => setActiveDropdown('divisions')}
<<<<<<< HEAD
                className={`flex items-center gap-1 px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
=======
                className={`flex items-center gap-1 px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                  currentView.type === 'division' || currentView.type === 'sector'
                    ? 'text-green-400 font-bold'
                    : 'text-neutral-200 hover:text-green-400 font-medium'
                }`}
              >
                <span>Sister Concerns</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200" />
              </button>

              {activeDropdown === 'divisions' && (
                <div 
                  onMouseLeave={() => {
                    setActiveDropdown(null);
                    closeAllSubmenus();
                  }}
                  className="absolute left-0 top-full w-80 bg-white backdrop-blur-md rounded-xl shadow-2xl border border-neutral-200 py-2 z-50 text-neutral-800 text-sm overflow-visible"
                >
<<<<<<< HEAD
                  {NAVBAR_DIVISIONS.map((div) => {
                    const isPropertyDev = div.id === 'real-estate';
                    const isTownDev = div.id === 'town-development';
                    const isHotelResort = div.id === 'hotel-resort';
=======
                  {DIVISIONS.map((div) => {
                    const isPropertyDev = div.id === 'real-estate';
                    const isTownDev = div.id === 'town-development';
                    const isHotelResort = div.id === 'hotel-resort';
                    const isAgSixPoint = div.id === 'ag-six-point';
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28

                    if (isPropertyDev) {
                      return (
                        <div
                          key={div.id}
                          className="relative group/prop"
                          onMouseEnter={() => {
                            setPropertySubmenuOpen(true);
                            setTownSubmenuOpen(false);
                            setHotelSubmenuOpen(false);
<<<<<<< HEAD
=======
                            setAgSixPointSubmenuOpen(false);
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                          }}
                        >
                          <button
                            onClick={() => handleNav({ type: 'division', divisionId: div.id })}
                            className={`w-full text-left px-3.5 py-1.5 hover:bg-neutral-100 hover:text-green-700 flex items-center justify-between transition-colors ${
                              propertySubmenuOpen ? 'bg-neutral-100 text-green-700 font-semibold' : 'text-neutral-800'
                            }`}
                          >
                            <span className="font-medium text-xs pr-2 leading-tight">{div.name}</span>
                            <ChevronRight className={`w-3.5 h-3.5 shrink-0 transition-transform ${propertySubmenuOpen ? 'text-green-600 translate-x-0.5' : 'text-neutral-500'}`} />
                          </button>

                          {/* Flyout Submenu for Property Dev Projects */}
                          <div
                            onMouseEnter={() => {
                              setPropertySubmenuOpen(true);
                              setTownSubmenuOpen(false);
                              setHotelSubmenuOpen(false);
<<<<<<< HEAD
=======
                              setAgSixPointSubmenuOpen(false);
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                            }}
                            className={`absolute left-full top-0 ml-1.5 w-64 bg-white backdrop-blur-md rounded-xl shadow-2xl border border-neutral-200 py-2 z-50 text-neutral-800 text-sm before:absolute before:-left-3 before:top-0 before:bottom-0 before:w-3 before:content-[''] transition-all duration-150 ${
                              propertySubmenuOpen
                                ? 'opacity-100 visible pointer-events-auto'
                                : 'opacity-0 invisible pointer-events-none'
                            }`}
                          >
                            <div className="px-3.5 py-1 text-[11px] font-bold text-green-700 uppercase tracking-wider border-b border-neutral-100 mb-1">
                              Township Projects
                            </div>
                            {PROPERTY_DEV_PROJECTS.map((proj) => (
                              <button
                                key={proj.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleNav({ type: 'project', projectId: proj.id });
                                }}
                                className="w-full text-left px-3.5 py-2 hover:bg-green-50 hover:text-green-700 flex items-center justify-between transition-colors text-neutral-700 group/sub"
                              >
                                <span className="font-medium text-xs group-hover/sub:translate-x-0.5 transition-transform">{proj.name}</span>
                                <ChevronRight className="w-3 h-3 text-neutral-400 group-hover/sub:text-green-600" />
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    if (isTownDev) {
                      return (
                        <div
                          key={div.id}
                          className="relative group/town"
                          onMouseEnter={() => {
                            setTownSubmenuOpen(true);
                            setPropertySubmenuOpen(false);
                            setHotelSubmenuOpen(false);
<<<<<<< HEAD
=======
                            setAgSixPointSubmenuOpen(false);
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                          }}
                        >
                          <button
                            onClick={() => handleNav({ type: 'division', divisionId: div.id })}
                            className={`w-full text-left px-3.5 py-1.5 hover:bg-neutral-100 hover:text-green-700 flex items-center justify-between transition-colors ${
                              townSubmenuOpen ? 'bg-neutral-100 text-green-700 font-semibold' : 'text-neutral-800'
                            }`}
                          >
                            <span className="font-medium text-xs pr-2 leading-tight">{div.name}</span>
                            <ChevronRight className={`w-3.5 h-3.5 shrink-0 transition-transform ${townSubmenuOpen ? 'text-green-600 translate-x-0.5' : 'text-neutral-500'}`} />
                          </button>

                          {/* Flyout Submenu for Aasceend Green Town */}
                          <div
                            onMouseEnter={() => {
                              setTownSubmenuOpen(true);
                              setPropertySubmenuOpen(false);
                              setHotelSubmenuOpen(false);
<<<<<<< HEAD
=======
                              setAgSixPointSubmenuOpen(false);
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                            }}
                            className={`absolute left-full top-0 ml-1.5 w-64 bg-white backdrop-blur-md rounded-xl shadow-2xl border border-neutral-200 py-2 z-50 text-neutral-800 text-sm before:absolute before:-left-3 before:top-0 before:bottom-0 before:w-3 before:content-[''] transition-all duration-150 ${
                              townSubmenuOpen
                                ? 'opacity-100 visible pointer-events-auto'
                                : 'opacity-0 invisible pointer-events-none'
                            }`}
                          >
                            <div className="px-3.5 py-1 text-[11px] font-bold text-green-700 uppercase tracking-wider border-b border-neutral-100 mb-1">
                              Township Projects
                            </div>
                            {TOWN_DEV_PROJECTS.map((proj) => (
                              <button
                                key={proj.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleNav({ type: 'project', projectId: proj.id });
                                }}
                                className="w-full text-left px-3.5 py-2 hover:bg-green-50 hover:text-green-700 flex items-center justify-between transition-colors text-neutral-700 group/sub"
                              >
                                <span className="font-medium text-xs group-hover/sub:translate-x-0.5 transition-transform">{proj.name}</span>
                                <ChevronRight className="w-3 h-3 text-neutral-400 group-hover/sub:text-green-600" />
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    if (isHotelResort) {
                      return (
                        <div
                          key={div.id}
                          className="relative group/hotel"
                          onMouseEnter={() => {
                            setHotelSubmenuOpen(true);
                            setPropertySubmenuOpen(false);
                            setTownSubmenuOpen(false);
<<<<<<< HEAD
=======
                            setAgSixPointSubmenuOpen(false);
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                          }}
                        >
                          <button
                            onClick={() => handleNav({ type: 'division', divisionId: div.id })}
                            className={`w-full text-left px-3.5 py-1.5 hover:bg-neutral-100 hover:text-green-700 flex items-center justify-between transition-colors ${
                              hotelSubmenuOpen ? 'bg-neutral-100 text-green-700 font-semibold' : 'text-neutral-800'
                            }`}
                          >
                            <span className="font-medium text-xs pr-2 leading-tight">{div.name}</span>
                            <ChevronRight className={`w-3.5 h-3.5 flex-shrink-0 transition-transform ${hotelSubmenuOpen ? 'text-green-600 translate-x-0.5' : 'text-neutral-500'}`} />
                          </button>

                          {/* Flyout Submenu for Hotels & Resorts */}
                          <div
                            onMouseEnter={() => {
                              setHotelSubmenuOpen(true);
                              setPropertySubmenuOpen(false);
                              setTownSubmenuOpen(false);
<<<<<<< HEAD
=======
                              setAgSixPointSubmenuOpen(false);
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                            }}
                            className={`absolute left-full top-0 ml-1.5 w-64 bg-white backdrop-blur-md rounded-xl shadow-2xl border border-neutral-200 py-2 z-50 text-neutral-800 text-sm before:absolute before:-left-3 before:top-0 before:bottom-0 before:w-3 before:content-[''] transition-all duration-150 ${
                              hotelSubmenuOpen
                                ? 'opacity-100 visible pointer-events-auto'
                                : 'opacity-0 invisible pointer-events-none'
                            }`}
                          >
                            <div className="px-3.5 py-1 text-[11px] font-bold text-green-700 uppercase tracking-wider border-b border-neutral-100 mb-1">
                              Hotels & Resorts
                            </div>
                            {HOTEL_RESORT_PROJECTS.map((proj) => (
                              <button
                                key={proj.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleNav({ type: 'project', projectId: proj.id });
                                }}
                                className="w-full text-left px-3.5 py-2 hover:bg-green-50 hover:text-green-700 flex items-center justify-between transition-colors text-neutral-700 group/sub"
                              >
                                <span className="font-medium text-xs group-hover/sub:translate-x-0.5 transition-transform">{proj.name}</span>
                                <ChevronRight className="w-3 h-3 text-neutral-400 group-hover/sub:text-green-600" />
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    }

<<<<<<< HEAD
=======
                    if (isAgSixPoint) {
                      return (
                        <div
                          key={div.id}
                          className="relative group/agsix"
                          onMouseEnter={() => {
                            setAgSixPointSubmenuOpen(true);
                            setPropertySubmenuOpen(false);
                            setTownSubmenuOpen(false);
                            setHotelSubmenuOpen(false);
                          }}
                        >
                          <button
                            onClick={() => handleNav({ type: 'division', divisionId: div.id })}
                            className={`w-full text-left px-3.5 py-1.5 hover:bg-neutral-100 hover:text-green-700 flex items-center justify-between transition-colors ${
                              agSixPointSubmenuOpen ? 'bg-neutral-100 text-green-700 font-semibold' : 'text-neutral-800'
                            }`}
                          >
                            <span className="font-medium text-xs pr-2 leading-tight">{div.name}</span>
                            <ChevronRight className={`w-3.5 h-3.5 shrink-0 transition-transform ${agSixPointSubmenuOpen ? 'text-green-600 translate-x-0.5' : 'text-neutral-500'}`} />
                          </button>

                          {/* Flyout Submenu for AG Six Point Limited */}
                          <div
                            onMouseEnter={() => {
                              setAgSixPointSubmenuOpen(true);
                              setPropertySubmenuOpen(false);
                              setTownSubmenuOpen(false);
                              setHotelSubmenuOpen(false);
                            }}
                            className={`absolute left-full top-0 ml-1.5 w-64 bg-white backdrop-blur-md rounded-xl shadow-2xl border border-neutral-200 py-2 z-50 text-neutral-800 text-sm before:absolute before:-left-3 before:top-0 before:bottom-0 before:w-3 before:content-[''] transition-all duration-150 ${
                              agSixPointSubmenuOpen
                                ? 'opacity-100 visible pointer-events-auto'
                                : 'opacity-0 invisible pointer-events-none'
                            }`}
                          >
                            <div className="px-3.5 py-1 text-[11px] font-bold text-green-700 uppercase tracking-wider border-b border-neutral-100 mb-1">
                              Signature Projects
                            </div>
                            {AG_SIX_POINT_PROJECTS.map((proj) => (
                              <button
                                key={proj.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleNav({ type: 'project', projectId: proj.id });
                                }}
                                className="w-full text-left px-3.5 py-2 hover:bg-green-50 hover:text-green-700 flex items-center justify-between transition-colors text-neutral-700 group/sub"
                              >
                                <span className="font-medium text-xs group-hover/sub:translate-x-0.5 transition-transform">{proj.name}</span>
                                <ChevronRight className="w-3 h-3 text-neutral-400 group-hover/sub:text-green-600" />
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    }

>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                    return (
                      <button
                        key={div.id}
                        onMouseEnter={() => {
                          closeAllSubmenus();
                        }}
                        onClick={() => handleNav({ type: 'division', divisionId: div.id })}
                        className="w-full text-left px-3.5 py-1.5 hover:bg-neutral-100 hover:text-green-700 flex items-center justify-between transition-colors text-neutral-800"
                      >
                        <span className="font-medium text-xs leading-tight">{div.name}</span>
                        <ChevronRight className="w-3 h-3 text-neutral-400" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Projects Dropdown */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'projects' ? null : 'projects')}
                onMouseEnter={() => setActiveDropdown('projects')}
<<<<<<< HEAD
                className={`flex items-center gap-1 px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
=======
                className={`flex items-center gap-1 px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                  currentView.type === 'project'
                    ? 'text-emerald-400 font-bold'
                    : 'text-neutral-200 hover:text-green-400 font-medium'
                }`}
              >
                <span>Projects</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200" />
              </button>

              {activeDropdown === 'projects' && (
                <div 
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="absolute left-0 top-full w-80 bg-white backdrop-blur-md rounded-xl shadow-2xl border border-neutral-200 py-2.5 z-50 text-neutral-800 text-sm"
                >
                  <div className="px-4 py-1 text-[11px] font-semibold text-neutral-600 uppercase tracking-wider">
                    Mega Townships
                  </div>
                  {NAVBAR_PROJECTS.filter(p => p.category === 'township').map((proj) => (
                    <a
                      key={proj.id}
                      href={`#project-${proj.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav({ type: 'project', projectId: proj.id });
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 flex items-center justify-between transition-colors text-neutral-800 cursor-pointer"
                    >
                      <div>
                        <div className="font-medium text-xs text-neutral-800">{proj.name}</div>
                        <div className="text-[10px] text-neutral-600">{proj.totalLandArea} · {proj.totalPlots} Plots</div>
                      </div>
                      <ChevronRight className="w-3 h-3 text-neutral-500" />
                    </a>
                  ))}

                  <div className="h-px bg-neutral-200 my-1" />
                  <div className="px-4 py-1 text-[11px] font-semibold text-neutral-600 uppercase tracking-wider">
                    Hospitality & Resorts
                  </div>
                  {NAVBAR_PROJECTS.filter(p => p.category !== 'township').map((proj) => (
                    <a
                      key={proj.id}
                      href={`#project-${proj.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav({ type: 'project', projectId: proj.id });
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 flex items-center justify-between transition-colors text-neutral-800 cursor-pointer"
                    >
                      <div>
                        <div className="font-medium text-xs text-neutral-800">{proj.name}</div>
                        <div className="text-[10px] text-neutral-600">{proj.tagline}</div>
                      </div>
                      <ChevronRight className="w-3 h-3 text-neutral-500" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Media Center Dropdown */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'media' ? null : 'media')}
                onMouseEnter={() => setActiveDropdown('media')}
<<<<<<< HEAD
                className={`flex items-center gap-1 px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
=======
                className={`flex items-center gap-1 px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                  currentView.type === 'media'
                    ? 'text-green-400 font-bold'
                    : 'text-neutral-200 hover:text-green-400 font-medium'
                }`}
              >
                <span>Media Center</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200" />
              </button>

              {activeDropdown === 'media' && (
                <div 
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="absolute left-0 top-full w-52 bg-white backdrop-blur-md rounded-xl shadow-2xl border border-neutral-200 py-2 z-50 text-neutral-800 text-sm"
                >
                  <a
                    href="#media-news"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav({ type: 'media', tab: 'news' });
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 transition-colors text-neutral-800 cursor-pointer"
                  >
                    News & Events
                  </a>
                  <a
                    href="#media-photos"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav({ type: 'media', tab: 'photos' });
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 transition-colors text-neutral-800 cursor-pointer"
                  >
                    Photo Gallery
                  </a>
                  <a
                    href="#media-videos"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav({ type: 'media', tab: 'videos' });
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 transition-colors text-neutral-800 cursor-pointer"
                  >
                    Video Gallery
                  </a>
                </div>
              )}
            </div>

            {/* Sustainability Dropdown */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => setActiveDropdown(activeDropdown === 'sustainability' ? null : 'sustainability')}
                onMouseEnter={() => setActiveDropdown('sustainability')}
<<<<<<< HEAD
                className={`flex items-center gap-1 px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
=======
                className={`flex items-center gap-1 px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                  currentView.type === 'sustainability'
                    ? 'text-green-500 font-bold'
                    : 'text-neutral-200 hover:text-green-500 font-medium'
                }`}
              >
                <span>Sustainability</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200" />
              </button>

              {activeDropdown === 'sustainability' && (
                <div 
                  onMouseLeave={() => setActiveDropdown(null)}
                  className="absolute left-0 top-full w-60 bg-white backdrop-blur-md rounded-xl shadow-2xl border border-neutral-200 py-2 z-50 text-neutral-800 text-sm"
                >
                  <a
                    href="#sustainability-environment"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav({ type: 'sustainability', tab: 'environment' });
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 transition-colors text-neutral-800 cursor-pointer"
                  >
                    Environment & Ecology
                  </a>
                  <a
                    href="#sustainability-csr"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav({ type: 'sustainability', tab: 'csr' });
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-neutral-100 hover:text-green-700 transition-colors text-neutral-800 cursor-pointer"
                  >
                    Corporate Social Responsibility (CSR)
                  </a>
                </div>
              )}
            </div>

            {/* Contact */}
            <button
              type="button"
              onClick={() => handleNav({ type: 'contact' })}
<<<<<<< HEAD
              className={`px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap cursor-pointer ${
=======
              className={`px-2.5 2xl:px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                currentView.type === 'contact'
                  ? 'text-green-400 font-bold'
                  : 'text-neutral-200 hover:text-green-400 font-medium'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Right Action Tools: Call button & Mobile Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="https://wa.me/8801896006310"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-green-900 hover:bg-green-800 text-white px-3.5 xl:px-4 py-2 rounded-lg text-sm font-bold tracking-wide shadow-sm transition-transform active:scale-95 whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              <span className="font-mono text-sm font-bold">01896-006310</span>
            </a>

         {/* Mobile Hamburger Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              className="xl:hidden p-2 rounded-lg transition-colors text-neutral-200 hover:text-white hover:bg-neutral-800"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

    </header>

      {/* Mobile Drawer Menu */}
{mobileMenuOpen && (
  <div className="fixed inset-0 z-[9999] xl:hidden">

    {/* Background Overlay */}
    <button
      type="button"
      aria-label="Close menu"
      onClick={() => setMobileMenuOpen(false)}
      className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
    />

    {/* Drawer */}
    <div className="absolute top-0 right-0 h-full w-[min(100%,380px)] bg-white text-neutral-800 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-300">

      {/* Top Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100 bg-neutral-50/50">

        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav({ type: 'home' });
          }}
          aria-label="Aasceend Home"
          className="flex items-center cursor-pointer"
        >
          <img
            src="/assets/images/aasceend_logo_official_green.png"
            alt="Aasceend Group"
            className="h-9 w-auto object-contain"
            onError={(e) => {
              e.currentTarget.src =
                '/assets/aistudio/10._Aasceend_Group_2-01_1444aef8.png';
            }}
          />
        </a>

        {/* Close Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="w-9 h-9 flex items-center justify-center rounded-lg text-neutral-600 hover:text-green-700 hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div> 
      </div>

      {/* Menu Content */}
      <div className="flex-1 overflow-y-auto px-5 py-2">

        {/* Phone Button */}
        <div className="py-3 border-b border-neutral-100">
          <a
            href="https://wa.me/8801896006310"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#006838] hover:bg-green-800 text-white px-4 py-2.5 rounded-xl text-sm font-bold tracking-wide shadow-sm transition-colors w-full justify-center"
          >
            <Phone className="w-4 h-4" />
            <span className="font-mono">01896-006310</span>
          </a>
        </div>

        {/* Home */}
        <button
          type="button"
          onClick={() => handleNav({ type: 'home' })}
          className={`w-full flex items-center py-3.5 text-left text-sm border-b border-neutral-100 transition-colors cursor-pointer ${
            currentView.type === 'home'
              ? 'text-green-700 font-bold'
              : 'text-neutral-700 hover:text-green-700 font-medium'
          }`}
        >
          Home
        </button>

        {/* 1. ABOUT AASCEEND Accordion */}
        <div className="border-b border-neutral-100">
          <button
<<<<<<< HEAD
            type="button"
=======
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
            onClick={() => toggleMobileAccordion('about')}
            aria-expanded={mobileAccordions.about}
            className="w-full flex items-center justify-between py-4 text-left text-xs font-bold tracking-wide text-green-700 cursor-pointer"
          >
            <span>ABOUT AASCEEND</span>
            <ChevronDown
              className={`w-4 h-4 text-neutral-400 transition-transform duration-300 ${
                mobileAccordions.about ? 'rotate-180 text-green-700' : ''
              }`}
            />
          </button>

          {mobileAccordions.about && (
            <div className="pb-3 pt-1 space-y-1 animate-in fade-in duration-200">
              <button
                onClick={() => handleNav({ type: 'about' })}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-green-50 flex items-center gap-2.5 text-sm font-semibold text-neutral-800 hover:text-green-700 transition-colors cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-green-700" />
                <span>About Us Overview</span>
              </button>

              <div className="px-3 pt-3 pb-1 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
                Leadership Team
              </div>

              <button
                onClick={() => handleNav({ type: 'leader', leaderId: 'ceo' })}
                className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-green-50 flex flex-col transition-colors cursor-pointer group"
              >
                <span className="font-semibold text-xs text-neutral-800 group-hover:text-green-700">Founder, Senior Chief Advisor, MD &amp; CEO</span>
                <span className="text-[11px] text-green-700 font-medium">Khondokar Mohibur Rahman</span>
              </button>

              <button
                onClick={() => handleNav({ type: 'leader', leaderId: 'co-chairman' })}
                className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-green-50 flex flex-col transition-colors cursor-pointer group"
              >
                <span className="font-semibold text-xs text-neutral-800 group-hover:text-green-700">Founder, Chief Advisor, Chairman &amp; COO</span>
                <span className="text-[11px] text-green-700 font-medium">Khandoker Asadur Rahman</span>
              </button>

              <button
                onClick={() => handleNav({ type: 'leader', leaderId: 'vice-chairman' })}
                className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-green-50 flex flex-col transition-colors cursor-pointer group"
              >
                <span className="font-semibold text-xs text-neutral-800 group-hover:text-green-700">Founder, Vice Chief Advisor, Vice Chairman</span>
                <span className="text-[11px] text-green-700 font-medium">Md. Mahafuzur Rahaman</span>
              </button>

              <button
                onClick={() => handleNav({ type: 'leader', leaderId: 'deputy-md' })}
                className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-green-50 flex flex-col transition-colors cursor-pointer group"
              >
                <span className="font-semibold text-xs text-neutral-800 group-hover:text-green-700">Founder, Chief Advisor, Deputy Managing Director</span>
                <span className="text-[11px] text-green-700 font-medium">Khandoker Moinur Rahman</span>
              </button>

              <div className="h-px bg-neutral-100 my-1.5" />

              <button
<<<<<<< HEAD
                type="button"
=======
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                onClick={() => handleNav({ type: 'privacy' })}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-green-50 flex items-center gap-2.5 text-xs font-medium text-neutral-700 hover:text-green-700 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-green-700" />
                <span>Privacy Policy</span>
              </button>

              <button
                onClick={() => handleNav({ type: 'accreditations' })}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-green-50 flex items-center gap-2.5 text-xs font-medium text-neutral-700 hover:text-green-700 transition-colors cursor-pointer"
              >
                <Award className="w-4 h-4 text-green-700" />
                <span>Accreditations &amp; Awards</span>
              </button>
            </div>
          )}
        </div>

        {/* 2. SISTER CONCERNS Accordion */}
        <div className="border-b border-neutral-100">
          <button
            onClick={() => toggleMobileAccordion('divisions')}
            aria-expanded={mobileAccordions.divisions}
            className="w-full flex items-center justify-between py-4 text-left text-xs font-bold tracking-wide text-green-700 cursor-pointer"
          >
            <span>SISTER CONCERNS</span>
            <ChevronDown
              className={`w-4 h-4 text-neutral-400 transition-transform duration-300 ${
                mobileAccordions.divisions ? 'rotate-180 text-green-700' : ''
              }`}
            />
          </button>

          {mobileAccordions.divisions && (
            <div className="pb-3 pt-1 space-y-1 animate-in fade-in duration-200">
<<<<<<< HEAD
              {NAVBAR_DIVISIONS.map((div) => {
                const hasSubmenu = ['real-estate', 'town-development', 'hotel-resort'].includes(div.id);
=======
              {DIVISIONS.map((div) => {
                const hasSubmenu = ['real-estate', 'town-development', 'hotel-resort', 'ag-six-point'].includes(div.id);
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                const isSubOpen = Boolean(mobileSubmenus[div.id]);

                return (
                  <div key={div.id} className="rounded-xl overflow-hidden">
                    <div className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg transition-colors ${
                      isSubOpen ? 'bg-neutral-100' : 'hover:bg-neutral-50'
                    }`}>
                      <button
                        onClick={() => handleNav({ type: 'division', divisionId: div.id })}
                        className="flex-1 text-left text-xs sm:text-sm font-semibold text-neutral-800 hover:text-green-700 transition-colors leading-tight cursor-pointer"
                      >
                        {div.name}
                      </button>

                      {hasSubmenu && (
                        <button
                          type="button"
                          onClick={(e) => toggleMobileSubmenu(div.id, e)}
                          aria-label={`Toggle ${div.name} submenu`}
                          className="p-1.5 rounded-md hover:bg-neutral-200 text-neutral-500 hover:text-green-700 transition-colors cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              isSubOpen ? 'rotate-180 text-green-700' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {/* Nested Submenu */}
                    {hasSubmenu && isSubOpen && (
                      <div className="pl-3.5 pr-2 py-2 my-1 space-y-2 bg-neutral-50/90 rounded-xl border-l-2 border-green-600 ml-2 animate-in fade-in duration-200">
                        {div.id === 'real-estate' && (
                          <>
                            {/* <button
                              onClick={() => handleNav({ type: 'sector', sectorId: 'real-estate' })}
                              className="w-full text-left py-2 px-2.5 text-xs font-bold text-green-800 hover:text-green-900 bg-green-100/80 hover:bg-green-100 rounded-lg flex items-center justify-between transition-colors shadow-xs cursor-pointer"
                            >
                              <span>Real Estate Sector (All 4 Companies)</span>
                              <ChevronRight className="w-3.5 h-3.5 text-green-700" />
                            </button> */}

                            <div className="text-[10px] uppercase font-bold text-neutral-500 px-2 pt-1 tracking-wider">
                              Township Projects
                            </div>
                            <div className="space-y-0.5">
                              {PROPERTY_DEV_PROJECTS.map((proj) => (
                                <button
                                  key={proj.id}
                                  onClick={() => handleNav({ type: 'project', projectId: proj.id })}
                                  className="w-full text-left py-1.5 px-2 text-xs text-neutral-700 hover:text-green-700 hover:bg-white rounded-md transition-colors flex items-center justify-between cursor-pointer"
                                >
                                  <span>{proj.name}</span>
                                  <ChevronRight className="w-3 h-3 text-neutral-400" />
                                </button>
                              ))}
                            </div>
                          </>
                        )}

                        {div.id === 'town-development' && (
                          <>
                            <div className="text-[10px] uppercase font-bold text-neutral-500 px-2 pt-0.5 tracking-wider">
                              Township Projects
                            </div>
                            <div className="space-y-0.5">
                              {TOWN_DEV_PROJECTS.map((proj) => (
                                <button
                                  key={proj.id}
                                  onClick={() => handleNav({ type: 'project', projectId: proj.id })}
                                  className="w-full text-left py-1.5 px-2 text-xs text-neutral-700 hover:text-green-700 hover:bg-white rounded-md transition-colors flex items-center justify-between cursor-pointer"
                                >
                                  <span>{proj.name}</span>
                                  <ChevronRight className="w-3 h-3 text-neutral-400" />
                                </button>
                              ))}
                            </div>
                          </>
                        )}

                        {div.id === 'hotel-resort' && (
                          <>
                            <div className="text-[10px] uppercase font-bold text-neutral-500 px-2 pt-0.5 tracking-wider">
                              Hotels &amp; Resorts 
                            </div>
                            <div className="space-y-0.5">
                              {HOTEL_RESORT_PROJECTS.map((proj) => (
                                <button
                                  key={proj.id}
                                  onClick={() => handleNav({ type: 'project', projectId: proj.id })}
                                  className="w-full text-left py-1.5 px-2 text-xs text-neutral-700 hover:text-green-700 hover:bg-white rounded-md transition-colors flex items-center justify-between cursor-pointer"
                                >
                                  <span>{proj.name}</span>
                                  <ChevronRight className="w-3 h-3 text-neutral-400" />
                                </button>
                              ))}
                            </div>
                          </>
                        )}
<<<<<<< HEAD
=======

                        {div.id === 'ag-six-point' && (
                          <>
                            <div className="text-[10px] uppercase font-bold text-neutral-500 px-2 pt-0.5 tracking-wider">
                              Signature Projects
                            </div>
                            <div className="space-y-0.5">
                              {AG_SIX_POINT_PROJECTS.map((proj) => (
                                <button
                                  key={proj.id}
                                  onClick={() => handleNav({ type: 'project', projectId: proj.id })}
                                  className="w-full text-left py-1.5 px-2 text-xs text-neutral-700 hover:text-green-700 hover:bg-white rounded-md transition-colors flex items-center justify-between cursor-pointer"
                                >
                                  <span>{proj.name}</span>
                                  <ChevronRight className="w-3 h-3 text-neutral-400" />
                                </button>
                              ))}
                            </div>
                          </>
                        )}
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 3. PROJECTS Accordion */}
        <div className="border-b border-neutral-100">
          <button
            onClick={() => toggleMobileAccordion('projects')}
            aria-expanded={mobileAccordions.projects}
            className="w-full flex items-center justify-between py-4 text-left text-xs font-bold tracking-wide text-green-700 cursor-pointer"
          >
            <span>PROJECTS</span>
            <ChevronDown
              className={`w-4 h-4 text-neutral-400 transition-transform duration-300 ${
                mobileAccordions.projects ? 'rotate-180 text-green-700' : ''
              }`}
            />
          </button>

          {mobileAccordions.projects && (
            <div className="pb-3 pt-1 space-y-2 animate-in fade-in duration-200">
              <div className="text-[10px] uppercase font-bold text-neutral-400 px-2 pt-1 tracking-wider">
                Mega Townships
              </div>
              <div className="space-y-0.5">
<<<<<<< HEAD
                {NAVBAR_PROJECTS.filter(p => p.category === 'township').map((proj) => (
=======
                {PROJECTS.filter(p => p.category === 'township').map((proj) => (
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                  <button
                    key={proj.id}
                    onClick={() => handleNav({ type: 'project', projectId: proj.id })}
                    className="w-full text-left py-1.5 px-2 text-xs text-neutral-700 hover:text-green-700 hover:bg-neutral-50 rounded-md flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="font-semibold text-neutral-800">{proj.name}</div>
                      <div className="text-[10px] text-neutral-500">{proj.totalLandArea}</div>
                    </div>
                    <ChevronRight className="w-3 h-3 text-neutral-400" />
                  </button>
                ))}
              </div>

              <div className="h-px bg-neutral-100 my-1" />

              <div className="text-[10px] uppercase font-bold text-neutral-400 px-2 pt-1 tracking-wider">
                Hospitality &amp; Resorts
              </div>
              <div className="space-y-0.5">
<<<<<<< HEAD
                {NAVBAR_PROJECTS.filter(p => p.category !== 'township').map((proj) => (
=======
                {PROJECTS.filter(p => p.category !== 'township').map((proj) => (
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                  <button
                    key={proj.id}
                    onClick={() => handleNav({ type: 'project', projectId: proj.id })}
                    className="w-full text-left py-1.5 px-2 text-xs text-neutral-700 hover:text-green-700 hover:bg-neutral-50 rounded-md flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="font-semibold text-neutral-800">{proj.name}</div>
                      <div className="text-[10px] text-neutral-500">{proj.location}</div>
                    </div>
                    <ChevronRight className="w-3 h-3 text-neutral-400" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 4. MEDIA Accordion */}
        <div className="border-b border-neutral-100">
          <button
            onClick={() => toggleMobileAccordion('media')}
            aria-expanded={mobileAccordions.media}
            className="w-full flex items-center justify-between py-4 text-left text-xs font-bold tracking-wide text-green-700 cursor-pointer"
          >
            <span>MEDIA CENTER</span>
            <ChevronDown
              className={`w-4 h-4 text-neutral-400 transition-transform duration-300 ${
                mobileAccordions.media ? 'rotate-180 text-green-700' : ''
              }`}
            />
          </button>

          {mobileAccordions.media && (
            <div className="pb-3 pt-1 space-y-1 animate-in fade-in duration-200">
              <button
                onClick={() => handleNav({ type: 'media', tab: 'news' })}
                className="block w-full text-left py-2 px-2 text-xs font-medium text-neutral-700 hover:text-green-700 hover:bg-neutral-50 rounded-lg transition-colors cursor-pointer"
              >
                News &amp; Events
              </button>
              <button
                onClick={() => handleNav({ type: 'media', tab: 'photos' })}
                className="block w-full text-left py-2 px-2 text-xs font-medium text-neutral-700 hover:text-green-700 hover:bg-neutral-50 rounded-lg transition-colors cursor-pointer"
              >
                Photo Gallery
              </button>
              <button
                onClick={() => handleNav({ type: 'media', tab: 'videos' })}
                className="block w-full text-left py-2 px-2 text-xs font-medium text-neutral-700 hover:text-green-700 hover:bg-neutral-50 rounded-lg transition-colors cursor-pointer"
              >
                Video Gallery
              </button>
            </div>
          )}
        </div>

        {/* 5. SUSTAINABILITY Accordion */}
        <div className="border-b border-neutral-100">
          <button
            onClick={() => toggleMobileAccordion('sustainability')}
            aria-expanded={mobileAccordions.sustainability}
            className="w-full flex items-center justify-between py-4 text-left text-xs font-bold tracking-wide text-green-700 cursor-pointer"
          >
            <span>SUSTAINABILITY</span>
            <ChevronDown
              className={`w-4 h-4 text-neutral-400 transition-transform duration-300 ${
                mobileAccordions.sustainability ? 'rotate-180 text-green-700' : ''
              }`}
            />
          </button>

          {mobileAccordions.sustainability && (
            <div className="pb-3 pt-1 space-y-1 animate-in fade-in duration-200">
              <button
                onClick={() => handleNav({ type: 'sustainability', tab: 'environment' })}
                className="block w-full text-left py-2 px-2 text-xs font-medium text-neutral-700 hover:text-green-700 hover:bg-neutral-50 rounded-lg transition-colors cursor-pointer"
              >
                Environment &amp; Ecology
              </button>
              <button
                onClick={() => handleNav({ type: 'sustainability', tab: 'csr' })}
                className="block w-full text-left py-2 px-2 text-xs font-medium text-neutral-700 hover:text-green-700 hover:bg-neutral-50 rounded-lg transition-colors cursor-pointer"
              >
                Corporate Social Responsibility (CSR)
              </button>
            </div>
          )}
        </div>

        {/* Contact Us */}
        <button
          type="button"
          onClick={() => handleNav({ type: 'contact' })}
          className="w-full text-left py-5 text-sm font-semibold text-neutral-700 hover:text-green-700 transition-colors cursor-pointer"
        >
          Contact Us
        </button>

      </div>

    </div>
  </div>
)}

    </>
  );
};