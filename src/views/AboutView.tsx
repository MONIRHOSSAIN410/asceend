<<<<<<< HEAD
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
=======
import React from 'react';
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
import {  Building2, Users, ShieldCheck, Award,  Globe2, Sparkles, Heart,TrendingUp,} from 'lucide-react';
import { PageView } from '../types';


interface AboutViewProps {
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate, onRequestCall }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroY = useTransform(heroScroll, [0, 1], ['0%', '35%']);

  const whyChooseRef = useRef<HTMLElement>(null);
  const { scrollYProgress: whyChooseScroll } = useScroll({
    target: whyChooseRef,
    offset: ['start end', 'end start'],
  });

  const whyChooseY = useTransform(whyChooseScroll, [0, 1], ['-20%', '20%']);

  return (
    <div className="pb-16 space-y-16">
      
<<<<<<< HEAD
      {/* 1. Header Banner with Parallax */}
      <section
        ref={heroRef}
        className="relative min-h-120 sm:min-h-140 lg:min-h-195 pt-16 flex items-center bg-neutral-900 text-white overflow-hidden"
      >
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            style={{ y: heroY }}
            className="absolute inset-0"
          >
            <img
              src="/assets/images/aboutus.jpeg"
              alt="About Aasceend Group"
              className="w-full h-full object-cover object-right"
            />
          </motion.div>
=======
      {/* 1. Header Banner */}
      <section className="relative pt-28 pb-16 bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
            alt="About Aasceend Group"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-900/80 to-transparent" />
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white leading-tight drop-shadow-md">
            <span className="block text-white font-extralight ">About</span>
            <span className="block">Aasceend Group</span>
          </h1>
<<<<<<< HEAD
=======
          {/* <p className="text-lg sm:text-xl text-green-300 font-light">
            Building Dreams, Delivering Excellence
          </p> */}
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
        </div>
      </section>

      {/* 2. Overview Prose */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white dark:bg-neutral-900 rounded-3xl p-6 sm:p-10 lg:p-12 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6 text-neutral-700 dark:text-neutral-300 leading-relaxed text-base sm:text-lg">
          <p>
            <strong className="text-neutral-900 dark:text-white font-semibold">Aasceend Group</strong> is a diversified Bangladeshi business group headquartered in Baridhara DOHS, Dhaka. Real estate and urban development are at the centre of our business. Our portfolio also spans hospitality, education, information technology, garments and textiles, agriculture and fisheries, logistics, media, and international trade. Across these sectors, we aim to serve the everyday needs of people and businesses in Bangladesh.
          </p>
          <p>
            Through developments such as Purbachal Aasceend Town, Aasceend Eastern Town, Aasceend Green Town, and Aasceend River View Town, we focus on turning land into thoughtfully planned places for people to live and communities to grow. Our approach combines long-term planning, engineering expertise, and attention to what customers need when choosing a place to build a home.
          </p>
        </div>
      </section>

      {/* 3. Why Choose Aasceend? (4 Cards from video) */}
<<<<<<< HEAD
      <section
        ref={whyChooseRef}
        className="relative py-16 sm:py-20 lg:py-24 overflow-hidden bg-green-950 text-white border-y border-green-800/60"
      >
        {/* Green Parallax Background Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            style={{ y: whyChooseY, scale: 1.15 }}
            className="absolute top-[-25%] left-[-10%] w-[120%] h-[150%] origin-center"
          >
            <img
              src="/assets/images/nature3.jpg"
              alt="Why Choose Aasceend"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
          <div className="absolute inset-0 bg-[#006838]/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-linear-to-br from-green-950/55 via-[#006838]/45 to-green-900/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
=======
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl text-green-600 sm:text-3xl font-extrabold font-heading  dark:text-white">
            Why Choose Aasceend?
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-2 max-w-xl mx-auto">
            Investing in property or a project is a big decision. We want you to feel confident in your choice. Here is how we ensure your investment is in safe hands:
          </p>
          
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="bg-white dark:bg-neutral-900 p-5 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-heading text-neutral-900 dark:text-white mb-2">
                Customer-First Approach
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Your needs drive our designs. Whether it’s a home or a commercial space, we focus on delivering real value for your money and long-term peace of mind.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 p-5 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-heading text-neutral-900 dark:text-white mb-2">
                Expert Engineering
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Our team of qualified engineers uses cutting-edge technology and innovative methods to ensure every project is built to last for generations.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 p-5 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-heading text-neutral-900 dark:text-white mb-2">
                Strong Management
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                With a solid reputation and professional leadership, we handle every detail so you don’t have to worry about execution risks.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 p-5 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-heading text-neutral-900 dark:text-white mb-2">
                Uncompromising Integrity
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                We believe in absolute transparency and timely delivery. If we promise it, we deliver it with complete documentation.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Our Core Values (5 Promises from video) */}
      <section className="bg-neutral-100/70 dark:bg-neutral-900/40 py-16 border-y border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
          <div className="text-center mb-12">
            <h2 className="text-2xl pb-3.5 sm:text-3xl lg:text-4xl font-extrabold font-heading text-white tracking-tight drop-shadow-sm">
              Why Choose Aasceend?
            </h2>
            {/* <div className="w-16 h-1 bg-green-400 mx-auto mt-3 rounded-full" /> */}
          </div>

<<<<<<< HEAD
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                Icon: Users,
                title: 'Customer-First Approach',
                description:
                  'Your needs drive our designs. Whether it’s a home or a commercial space, we focus on delivering real value for your money and long-term peace of mind.',
              },
              {
                Icon: Building2,
                title: 'Expert Engineering',
                description:
                  'Our team of qualified engineers uses cutting-edge technology and innovative methods to ensure every project is built to last for generations.',
              },
              {
                Icon: ShieldCheck,
                title: 'Strong Management',
                description:
                  'With a solid reputation and professional leadership, we handle every detail so you don’t have to worry about execution risks.',
              },
              {
                Icon: Award,
                title: 'Uncompromising Integrity',
                description:
                  'We believe in absolute transparency and timely delivery. If we promise it, we deliver it with complete documentation.',
              },
            ].map(({ Icon, title, description }) => (
              <div
                key={title}
                className="group relative p-5 sm:p-8  rounded-2xl backdrop-blur-md  hover:bg-white/60 border border-white/50 border-t-white/80 hover:border-green-300 shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex items-start gap-4"
              >
                {/* Glass Door Shine / Reflection Highlight */}
                <div className="absolute inset-0 bg-linear-to-br from-white/30 via-transparent to-transparent pointer-events-none rounded-2xl" />
=======
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            
            <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm text-center">
              <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-neutral-900 dark:text-white mb-2">
                Humble
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                We are dedicated to our clients and never forget that our success is built on your trust.
              </p>
            </div>
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28

                <div className="relative z-10 w-12 h-12 rounded-xl bg-white/80 border border-green-600/25 backdrop-blur-sm text-[#006838] group-hover:scale-110 group-hover:bg-[#006838] group-hover:text-white group-hover:border-[#006838] flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>

                <div className="relative  z-10">
                  <h3 className="text-lg text-white  font-bold font-heading  group-hover:text-[#006838] transition-colors mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-white group-hover:text-black font-medium  leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

<<<<<<< HEAD

     {/* 6. Our Footprint & Quote */}
=======
      {/* 6. Our Footprint & Quote */}
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-green-900 text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl border border-green-700/50 text-center space-y-6">
          <Globe2 className="w-12 h-12 text-green-300 mx-auto" />
          <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">
            Our Footprint
          </h3>
          <p className="text-sm sm:text-base text-emerald-100 max-w-2xl mx-auto leading-relaxed">
           Rooted in Bangladesh’s growing economic landscape, Aasceend is expanding its horizons beyond borders. With a vision for sustainable growth and global opportunities, we are committed to creating meaningful developments that connect local potential with international aspirations. While our ambitions reach across the globe, our values and commitment remain firmly grounded in Bangladesh.
          </p>
          <div className="pt-4 border-t border-green-800/80">
            <blockquote className="font-serif italic text-lg sm:text-xl text-green-200 max-w-xl mx-auto">
              "At Aasceend, we don’t just develop land; we create opportunities, build lasting value, and turn your dreams into reality."
            </blockquote>
          </div>
        </div>
      </section>

{/* 4. Our Core Values (5 Promises from video) */}
     
<section className=" bg-linear-to-r from-[#003B25] via-[#006838] to-[#008F52] py-16 border-y border-green-700">
  <div className="max-w-7xl mx-auto  px-4 sm:px-6 lg:px-8">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="text-center mb-12"
    >
      <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white dark:text-white">
        Our Core Values
      </h2>
    </motion.div>

    {/* Cards */}
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.25,
          },
        },
      }}
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6"
    >

      {/* Card 1 */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50, backgroundColor: "#bbf7d0" },
          visible: {
            opacity: 1,
            y: 0,
            backgroundColor: "#ffffff",
            transition: { duration: 0.8 },
          },
        }}
        whileHover={{
          y: -10,
          scale: 1.04,
          backgroundColor: "#bbf7d0",
        }}
        className="dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm text-center hover:shadow-xl transition-colors"
      >
        <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center mx-auto mb-3">
          <Heart className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-base text-neutral-900 dark:text-white mb-2">Humble</h3>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
          We are dedicated to our clients and never forget that our success is built on your trust.
        </p>
      </motion.div>

      {/* Card 2 */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50, backgroundColor: "#bbf7d0" },
          visible: {
            opacity: 1,
            y: 0,
            backgroundColor: "#ffffff",
            transition: { duration: 0.8 },
          },
        }}
        whileHover={{
          y: -10,
          scale: 1.04,
          backgroundColor: "#bbf7d0",
        }}
        className="dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm text-center hover:shadow-xl transition-colors"
      >
        <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center mx-auto mb-3">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-base text-neutral-900 dark:text-white mb-2">Integrity</h3>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
          We hold ourselves to the highest standards of honesty and professionalism at all times.
        </p>
      </motion.div>

      {/* Card 3 */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50, backgroundColor: "#bbf7d0" },
          visible: {
            opacity: 1,
            y: 0,
            backgroundColor: "#ffffff",
            transition: { duration: 0.8 },
          },
        }}
        whileHover={{
          y: -10,
          scale: 1.04,
          backgroundColor: "#bbf7d0",
        }}
        className="dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm text-center hover:shadow-xl transition-colors"
      >
        <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center mx-auto mb-3">
          <Sparkles className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-base text-neutral-900 dark:text-white mb-2">Innovative</h3>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
          We don’t just follow trends; we set them by constantly improving our methods.
        </p>
      </motion.div>

      {/* Card 4 */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50, backgroundColor: "#bbf7d0" },
          visible: {
            opacity: 1,
            y: 0,
            backgroundColor: "#ffffff",
            transition: { duration: 0.8 },
          },
        }}
        whileHover={{
          y: -10,
          scale: 1.04,
          backgroundColor: "#bbf7d0",
        }}
        className="dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm text-center hover:shadow-xl transition-colors"
      >
        <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center mx-auto mb-3">
          <TrendingUp className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-base text-neutral-900 dark:text-white mb-2">Solution-Based</h3>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
          We focus on delivering your "dream project" exactly as promised, on time and on budget.
        </p>
      </motion.div>

      {/* Card 5 */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 50, backgroundColor: "#bbf7d0" },
          visible: {
            opacity: 1,
            y: 0,
            backgroundColor: "#ffffff",
            transition: { duration: 0.8 },
          },
        }}
        whileHover={{
          y: -10,
          scale: 1.04,
          backgroundColor: "#bbf7d0",
        }}
        className="dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm text-center hover:shadow-xl transition-colors"
      >
        <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center mx-auto mb-3">
          <Users className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-base text-neutral-900 dark:text-white mb-2">Servant Leadership</h3>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
          We care about our team. When our employees grow, they provide better service to you.
        </p>
      </motion.div>

    </motion.div>
  </div>
</section>

 </div>
  );
};
