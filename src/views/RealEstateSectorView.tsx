<<<<<<< HEAD
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
=======
import React from 'react';
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
import {
  Building2,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  TrendingUp,
  Layers,
  MapPin,
  ShieldCheck,
  ChevronRight,
  Phone
} from 'lucide-react';

import { PageView } from '../types';

interface RealEstateSectorViewProps {
  sectorId?: string;
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

interface SectorCompany {
  id: string;
  divisionId: string;
  projectId?: string;
  name: string;
  banglaName: string;
  category: string;
  badge: string;
  logoUrl: string;
  heroImage: string;
  desc: string;
  keyProjects: string[];
  stats: { label: string; value: string }[];
}

const REAL_ESTATE_COMPANIES: SectorCompany[] = [
  {
    id: 'property-development',
    divisionId: 'real-estate',
    name: 'Aasceend Property Development Limited',
<<<<<<< HEAD
    banglaName: '',
    category: '',
    badge: '',
    logoUrl: '/assets/concerns/1_property_development.png',
    heroImage: '/assets/sectors/real_estate_sector.jpg',
    desc: '',
=======
    banglaName: 'আসীন প্রপার্টি ডেভেলপমেন্ট লিমিটেড',
    category: 'Real Estate & Land Development',
    badge: 'Premier Housing',
    logoUrl: '/assets/concerns/1_property_development.png',
    heroImage: '/assets/sectors/property_development.jpg',
    desc: 'Premier residential plots, master-planned living communities, and suburban housing ecosystems designed for modern lifestyles.',
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
    keyProjects: [
      'Purbachal Aasceend Town',
      'AG Dhaka Town',
      'Aasceend Eastern Town',
      'Aasceend River View Town'
    ],
<<<<<<< HEAD
    stats: []
=======
    stats: [
      { label: 'Category', value: 'Residential Plots' },
      { label: 'Status', value: 'Pre-launch & Ready' },
      { label: 'Titles', value: '100% Freehold' }
    ]
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
  },
  {
    id: 'town-development',
    divisionId: 'town-development',
    name: 'Aasceend Town Development Limited',
<<<<<<< HEAD
    banglaName: '',
    category: '',
    badge: '',
    logoUrl: '/assets/concerns/2_town_development.png',
    heroImage: '/assets/sectors/town_development.jpg',
    desc: '',
=======
    banglaName: 'আসীন টাউন ডেভেলপমেন্ট লিমিটেড',
    category: 'Mega Townships & Urban Planning',
    badge: 'Smart Townships',
    logoUrl: '/assets/concerns/2_town_development.png',
    heroImage: '/assets/projects/purbachal_aerial_drone.jpg',
    desc: 'Large-scale integrated smart cities and eco-townships engineered with broad arterial avenues, civic zones, and modern infrastructure.',
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
    keyProjects: [
      'Aasceend Green Town',
      'Purbachal Integrated Hub',
      'Satellite Township Masterplans'
    ],
<<<<<<< HEAD
    stats: []
=======
    stats: [
      { label: 'Category', value: 'Integrated Cities' },
      { label: 'Avenues', value: 'Up to 100ft Roads' },
      { label: 'Design', value: 'Eco-Smart Civic' }
    ]
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
  },
  {
    id: 'holdings',
    divisionId: 'holdings',
    name: 'Aasceend Holdings Limited',
<<<<<<< HEAD
    banglaName: '',
    category: '',
    badge: '',
    logoUrl: '/assets/concerns/3_holdings.png',
    heroImage: '/assets/sectors/investment.jpg',
    desc: '',
=======
    banglaName: 'আসীন হোল্ডিংস লিমিটেড',
    category: 'Strategic Investments & Capital',
    badge: 'Investment Holdings',
    logoUrl: '/assets/concerns/3_holdings.png',
    heroImage: '/assets/sectors/investment.jpg',
    desc: 'Strategic portfolio allocation, real estate investment syndicates, joint ventures, and sustainable corporate capital management.',
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
    keyProjects: [
      'Portfolio Asset Allocation',
      'Joint Ventures & Alliances',
      'Institutional Governance'
    ],
<<<<<<< HEAD
    stats: []
=======
    stats: [
      { label: 'Focus', value: 'Capital Allocation' },
      { label: 'Strategy', value: 'Asset Management' },
      { label: 'Governance', value: 'Institutional' }
    ]
  },
  {
    id: 'ag-six-point',
    divisionId: 'ag-six-point',
    name: 'AG Six Point Limited',
    banglaName: 'এজি সিক্স পয়েন্ট লিমিটেড',
    category: 'Signature Landmarks & Resorts',
    badge: 'Signature Landmarks',
    logoUrl: '/assets/projects/commercial_tower_logo_hd.png',
    heroImage: '/assets/images/asceend_six_point_town.jpg',
    desc: 'Signature commercial towers, grade-A corporate suites, and landmark luxury leisure resorts across prime national growth corridors.',
    keyProjects: [
      'AG Six Point Town ',
      'AG Six Point Resort ',
      'Grade-A Commercial Suites'
    ],
    stats: [
      { label: 'Landmark', value: 'Tejgaon Boulevard' },
      { label: 'Resort', value: '60 Bigha Reserve' },
      { label: 'Standard', value: 'Grade-A Commercial' }
    ]
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
  }
];

const HOTELS_RESORTS_COMPANIES: SectorCompany[] = [
  {
    id: 'hotels-resorts',
    divisionId: 'hotel-resort',
    name: 'Aasceend Hotels & Resorts Limited',
<<<<<<< HEAD
    banglaName: '',
    category: '',
    badge: '',
    logoUrl: '/assets/concerns/11_hotels_resorts.png',
    heroImage: '/assets/images/signature_bay_hotel_featured.jpg',
    desc: '',
=======
    banglaName: 'আসীন হোটেলস অ্যান্ড রিসোর্টস লিমিটেড',
    category: '5-Star Luxury Hospitality',
    badge: '5-Star Luxury',
    logoUrl: '/assets/concerns/11_hotels_resorts.png',
    heroImage: '/assets/images/signature_bay_hotel_featured.jpg',
    desc: 'Signature 5-star hotel accommodations, riverside luxury cottages, and world-class eco-resorts redefining Bangladeshi hospitality.',
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
    keyProjects: [
      'Signature Bay Hotel',
      'Aasceend Riviera Resort',
      'Eden Paradise Resort',
<<<<<<< HEAD
      'Soa Resort'
    ],
    stats: [
      
=======
      'Chhoya Soa Resort'
    ],
    stats: [
      { label: 'Category', value: '5-Star Hospitality' },
      { label: 'Model', value: 'Share Ownership' },
      { label: 'Destinations', value: 'Beach & Riverside' }
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
    ]
  }
];

interface SectorConfig {
  title: string;
  heroImage: string;
  sectionTitle: string;
  companies: SectorCompany[];
}

const SECTOR_CONFIGS: Record<string, SectorConfig> = {
  'real-estate': {
    title: 'Real Estate',
<<<<<<< HEAD
    heroImage: '/assets/sectors/real_estate_sector.jpg',
    sectionTitle: 'OUR THREE REAL ESTATE COMPANIES',
=======
    heroImage: '/assets/sectors/property_development.jpg',
    sectionTitle: 'OUR FOUR REAL ESTATE COMPANIES',
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
    companies: REAL_ESTATE_COMPANIES
  },
  'hotels-resorts': {
    title: 'Hotels & Resorts',
    heroImage: '/assets/sectors/hotels_resorts.jpg',
    sectionTitle: 'OUR TWO HOTELS & RESORTS COMPANIES',
    companies: HOTELS_RESORTS_COMPANIES
  },
  'hotel-resort': {
    title: 'Hotels & Resorts',
    heroImage: '/assets/sectors/hotels_resorts.jpg',
    sectionTitle: 'OUR TWO HOTELS & RESORTS COMPANIES',
    companies: HOTELS_RESORTS_COMPANIES
  }
};

export const RealEstateSectorView: React.FC<RealEstateSectorViewProps> = ({
  sectorId = 'real-estate',
  onNavigate,
  onRequestCall
}) => {
  const currentSector = SECTOR_CONFIGS[sectorId] || SECTOR_CONFIGS['real-estate'];
<<<<<<< HEAD
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const heroY = useTransform(heroScroll, [0, 1], ['0%', '40%']);
  const heroScale = useTransform(heroScroll, [0, 1], [1.02, 1.18]);
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.25]);

  return (
    <div className="pb-16 space-y-12 sm:space-y-16">
      
      {/* 1. Hero Banner with Parallax */}

      <section
        ref={heroRef}
        className="relative min-h-[70vh] sm:min-h-[80vh] lg:min-h-screen flex items-center justify-center pt-28 pb-20 bg-neutral-950 text-white overflow-hidden"
      >
        {/* Parallax Image Layer */}

        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            style={{ y: heroY, scale: heroScale, opacity: heroOpacity }}
            className="absolute top-[-25%] left-[-10%] w-[120%] h-[150%] origin-center"
          >
            <img
              src={currentSector.heroImage}
              alt={currentSector.title}
              className={`w-full h-full object-cover ${
                sectorId === 'real-estate' ? 'object-[center_62%]' : 'object-center'
              }`}
            />
            <div className="absolute inset-0 bg-neutral-950/35" />
            <div className="absolute inset-0 bg-linear-to-t from-neutral-950/85 via-neutral-950/40 to-neutral-950/20" />
            <div className="absolute inset-0 bg-radial from-green-900/30 via-transparent to-transparent" />
          </motion.div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="w-full text-center text-3xl font-bold font-heading leading-tight sm:text-4xl lg:text-8xl tracking-tighter drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
          >
             {currentSector.title}

          </motion.h1>
=======
  return (
    <div className="pb-16 space-y-12 sm:space-y-16">
      
      {/* 1. Hero Banner */}
      <section className="relative pt-28 pb-16 bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={currentSector.heroImage}
            alt={currentSector.title}
            className="w-full h-full object-cover opacity-25 scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-900/85 to-transparent" />
          <div className="absolute inset-0 bg-radial from-green-900/30 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
<h1 className="w-full text-center text-3xl font-extrabold font-heading text-white tracking-tight leading-tight sm:text-4xl lg:text-5xl">
  {currentSector.title}
</h1>
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
        </div>
      </section>

      {/* 2. Companies Card Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<<<<<<< HEAD
        <div className="text-center max-w-5xl mx-auto mb-12">
          <h2 className="text-base sm:text-2xl md:text-3xl lg:text-4xl font-extrabold font-heading text-[#09663a] uppercase tracking-wide whitespace-nowrap">
=======
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className=" text-2xl sm:text-4xl font-extrabold font-heading text-[#09663a] uppercase tracking-wide">
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
            {currentSector.sectionTitle}
          </h2>
          <div className="w-16 h-1 bg-[#0a7040] mx-auto mt-3 rounded-full" />
        </div>

        {/* Companies Cards: Side-by-Side (Image on one side, Text on the other) */}
        <div className="space-y-8">
          {currentSector.companies.map((company, idx) => (
            <div
              key={company.id}
              onClick={() => {
                if (company.projectId) {
                  onNavigate({ type: 'project', projectId: company.projectId });
                } else {
                  onNavigate({ type: 'division', divisionId: company.divisionId });
                }
              }}
<<<<<<< HEAD
              className="relative bg-white rounded-3xl grid grid-cols-1 lg:grid-cols-12 overflow-hidden cursor-pointer lg:min-h-96"
            >
              {/* Card Image: Left Side (5 cols) */}
              <div className="group/img lg:col-span-5 relative min-h-72 sm:min-h-85 lg:min-h-full overflow-hidden bg-neutral-900">
=======
              className="group relative bg-white rounded-3xl border border-neutral-200/90 shadow-md hover:shadow-2xl hover:border-green-600/60 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 overflow-hidden cursor-pointer transform hover:-translate-y-1"
            >
              {/* Card Image: Left Side (5 cols) */}
              <div className="lg:col-span-5 relative min-h-65 sm:min-h-75 lg:min-h-full overflow-hidden bg-neutral-900">
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                <img
                  src={company.heroImage}
                  alt={company.name}
                  loading="lazy"
<<<<<<< HEAD
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/img:scale-105"
                />

                {/* Top Badge */}
                {company.badge && (
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                    <span className="px-3.5 py-1.5 rounded-full text-[11px] font-bold bg-[#075f36] text-white uppercase tracking-wider">
                      {company.badge}
                    </span>
                  </div>
                )}

                {/* Concern Logo Thumbnail Overlay */}
                <div className="absolute top-4 right-4 z-10 w-12 h-12 rounded-2xl bg-white/95 backdrop-blur-md p-1.5 flex items-center justify-center border border-white/40">
=======
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/10" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <span className="px-3.5 py-1.5 rounded-full text-[11px] font-bold bg-[#075f36] text-white shadow-md uppercase tracking-wider">
                    {company.badge}
                  </span>
                </div>

                {/* Concern Logo Thumbnail Overlay */}
                <div className="absolute top-4 right-4 z-10 w-12 h-12 rounded-2xl bg-white/95 backdrop-blur-md p-1.5 shadow-lg flex items-center justify-center border border-white/40">
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                  <img
                    src={company.logoUrl}
                    alt={company.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Card Body: Right Side (7 cols) */}
<<<<<<< HEAD
              <div className="lg:col-span-7 p-7 sm:p-9 lg:p-11 flex flex-col justify-between space-y-8">
                <div className="space-y-6">
=======
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                  <div>
                    {company.category && (
                      <div className="text-[11px] font-bold text-green-700 uppercase tracking-wider mb-1">
                        {company.category}
                      </div>
                    )}
<<<<<<< HEAD
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-neutral-900 leading-tight hover:text-green-700 transition-colors">
=======
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-neutral-900 leading-tight group-hover:text-green-700 transition-colors">
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                      {company.name}
                    </h3>
                    {company.banglaName && (
                      <div className="text-xs sm:text-sm text-neutral-500 font-medium mt-1">
                        {company.banglaName}
                      </div>
                    )}
                  </div>

                  {company.desc && (
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {company.desc}
                    </p>
                  )}

                  {/* Key Highlights */}
<<<<<<< HEAD
                  <div className="space-y-3 pt-4 border-t border-neutral-100">
                    <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Key Developments &amp; Focus
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {company.keyProjects.map((proj, pIdx) => (
                        <li key={pIdx} className="flex items-center gap-2.5 text-sm text-neutral-700 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
=======
                  <div className="space-y-2 pt-3 border-t border-neutral-100">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                      Key Developments &amp; Focus
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {company.keyProjects.map((proj, pIdx) => (
                        <li key={pIdx} className="flex items-center gap-2 text-xs text-neutral-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0" />
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                          <span>{proj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mini Stats Bar */}
<<<<<<< HEAD
                  {company.stats.length > 0 && (
                    <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-neutral-100">
                      {company.stats.map((st, sIdx) => (
                        <div key={sIdx} className="bg-neutral-50 rounded-xl p-2.5 text-center border border-neutral-100">
                          <div className="text-[10px] text-neutral-500 uppercase font-medium">{st.label}</div>
                          <div className="text-xs font-bold text-neutral-800 mt-0.5 truncate">{st.value}</div>
                        </div>
                      ))}
                    </div>
                  )}
=======
                  <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-neutral-100">
                    {company.stats.map((st, sIdx) => (
                      <div key={sIdx} className="bg-neutral-50 rounded-xl p-2.5 text-center border border-neutral-100">
                        <div className="text-[10px] text-neutral-500 uppercase font-medium">{st.label}</div>
                        <div className="text-xs font-bold text-neutral-800 mt-0.5 truncate">{st.value}</div>
                      </div>
                    ))}
                  </div>
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                </div>

                {/* Card Action Button */}
                <div className="pt-2">
<<<<<<< HEAD
                  <div className="group/btn w-full sm:w-auto inline-flex py-3.5 px-6 rounded-xl bg-neutral-900 hover:bg-[#006838] text-white font-semibold text-xs sm:text-sm items-center justify-between gap-3 transition-colors">
                    <span>Explore Company &amp; Projects</span>
                    <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
=======
                  <div className="w-full sm:w-auto inline-flex py-3 px-5 rounded-xl bg-neutral-900 group-hover:bg-[#006838] text-white font-semibold text-xs items-center justify-between gap-3 transition-colors shadow-sm">
                    <span>Explore Company &amp; Projects</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
<<<<<<< HEAD
</div>
=======

      {/* 3. Call To Action Footer Banner */}
      {/* <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-linear-to-r from-emerald-950 via-green-900 to-emerald-950 rounded-3xl p-8 sm:p-12 text-white border border-emerald-800/50 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Safe &amp; Verified Investment</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
              Interested in our Real Estate &amp; Township Projects?
            </h3>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              Connect with our senior property advisors for comprehensive project presentations, plot allotments, and guided site visits to Purbachal Aasceend Town.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
            <button
              onClick={onRequestCall}
              className="bg-[#FFE500] hover:bg-yellow-400 text-neutral-950 font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm shadow-lg flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Request a Call</span>
            </button>

            <button
              onClick={() => onNavigate({ type: 'contact' })}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-xl text-xs sm:text-sm border border-white/20 transition-all cursor-pointer"
            >
              Contact Office
            </button>
          </div>
        </div>
      </section> */}

    </div>
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
  );
};
