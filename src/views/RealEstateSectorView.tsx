import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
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
    banglaName: '',
    category: '',
    badge: '',
    logoUrl: '/assets/concerns/1_property_development.png',
    heroImage: '/assets/sectors/real_estate_sector.jpg',
    desc: '',
    keyProjects: [
      'Purbachal Aasceend Town',
      'AG Dhaka Town',
      'Aasceend Eastern Town',
      'Aasceend River View Town'
    ],
    stats: []
  },
  {
    id: 'town-development',
    divisionId: 'town-development',
    name: 'Aasceend Town Development Limited',
    banglaName: '',
    category: '',
    badge: '',
    logoUrl: '/assets/concerns/2_town_development.png',
    heroImage: '/assets/sectors/town_development.jpg',
    desc: '',
    keyProjects: [
      'Aasceend Green Town',
      'Purbachal Integrated Hub',
      'Satellite Township Masterplans'
    ],
    stats: []
  },
  {
    id: 'holdings',
    divisionId: 'holdings',
    name: 'Aasceend Holdings Limited',
    banglaName: '',
    category: '',
    badge: '',
    logoUrl: '/assets/concerns/3_holdings.png',
    heroImage: '/assets/sectors/investment.jpg',
    desc: '',
    keyProjects: [
      'Portfolio Asset Allocation',
      'Joint Ventures & Alliances',
      'Institutional Governance'
    ],
    stats: []
  }
];

const HOTELS_RESORTS_COMPANIES: SectorCompany[] = [
  {
    id: 'hotels-resorts',
    divisionId: 'hotel-resort',
    name: 'Aasceend Hotels & Resorts Limited',
    banglaName: '',
    category: '',
    badge: '',
    logoUrl: '/assets/concerns/11_hotels_resorts.png',
    heroImage: '/assets/images/signature_bay_hotel_featured.jpg',
    desc: '',
    keyProjects: [
      'Signature Bay Hotel',
      'Aasceend Riviera Resort',
      'Eden Paradise Resort',
      'Soa Resort'
    ],
    stats: [
      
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
    heroImage: '/assets/sectors/real_estate_sector.jpg',
    sectionTitle: 'OUR THREE REAL ESTATE COMPANIES',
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
        </div>
      </section>

      {/* 2. Companies Card Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-5xl mx-auto mb-12">
          <h2 className="text-base sm:text-2xl md:text-3xl lg:text-4xl font-extrabold font-heading text-[#09663a] uppercase tracking-wide whitespace-nowrap">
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
              className="relative bg-white rounded-3xl grid grid-cols-1 lg:grid-cols-12 overflow-hidden cursor-pointer lg:min-h-96"
            >
              {/* Card Image: Left Side (5 cols) */}
              <div className="group/img lg:col-span-5 relative min-h-72 sm:min-h-85 lg:min-h-full overflow-hidden bg-neutral-900">
                <img
                  src={company.heroImage}
                  alt={company.name}
                  loading="lazy"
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
                  <img
                    src={company.logoUrl}
                    alt={company.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Card Body: Right Side (7 cols) */}
              <div className="lg:col-span-7 p-7 sm:p-9 lg:p-11 flex flex-col justify-between space-y-8">
                <div className="space-y-6">
                  <div>
                    {company.category && (
                      <div className="text-[11px] font-bold text-green-700 uppercase tracking-wider mb-1">
                        {company.category}
                      </div>
                    )}
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-neutral-900 leading-tight hover:text-green-700 transition-colors">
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
                  <div className="space-y-3 pt-4 border-t border-neutral-100">
                    <div className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Key Developments &amp; Focus
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {company.keyProjects.map((proj, pIdx) => (
                        <li key={pIdx} className="flex items-center gap-2.5 text-sm text-neutral-700 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                          <span>{proj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mini Stats Bar */}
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
                </div>

                {/* Card Action Button */}
                <div className="pt-2">
                  <div className="group/btn w-full sm:w-auto inline-flex py-3.5 px-6 rounded-xl bg-neutral-900 hover:bg-[#006838] text-white font-semibold text-xs sm:text-sm items-center justify-between gap-3 transition-colors">
                    <span>Explore Company &amp; Projects</span>
                    <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
</div>
  );
};
