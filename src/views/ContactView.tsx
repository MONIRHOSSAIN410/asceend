<<<<<<< HEAD
import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
=======
import React, { useState } from 'react';
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageSquare, ExternalLink, Facebook, Instagram, Youtube } from 'lucide-react';
import { PageView } from '../types';

interface ContactViewProps {
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onNavigate, onRequestCall }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [mapViewMode, setMapViewMode] = useState<'roadmap' | 'satellite'>('roadmap');

  const mapEmbedUrl =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1000.0!2d90.4128959!3d23.8104611!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c70037d2b6d3%3A0x2f78cb0586f781b4!2sAasceend%20Group!5e0!3m2!1sen!2sbd!4v1710000000000!5m2!1sen!2sbd';
  const satelliteEmbedUrl =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1000.0!2d90.4128959!3d23.8104611!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c70037d2b6d3%3A0x2f78cb0586f781b4!2sAasceend%20Group!5e1!3m2!1sen!2sbd!4v1710000000000!5m2!1sen!2sbd';
  const googleMapsUrl =
    'https://www.google.com/maps/place/Aasceend+Group/@23.8108213,90.4120118,238m/data=!3m1!1e3!4m10!1m2!2m1!1saasceend+group!3m6!1s0x3755c70037d2b6d3:0x2f78cb0586f781b4!8m2!3d23.8104611!4d90.4128959!15sCg5hYXNjZWVuZCBncm91cFoQIg5hYXNjZWVuZCBncm91cJIBEGNvcnBvcmF0ZV9vZmZpY2XgAQA!16s%2Fg%2F11wn5b99pk?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D';

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const heroY = useTransform(heroScroll, [0, 1], ['0%', '40%']);
  const heroScale = useTransform(heroScroll, [0, 1], [1.02, 1.18]);
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.25]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="space-y-12 sm:space-y-16">
      
<<<<<<< HEAD
      {/* 1. Header Hero Banner with Parallax */}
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
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
              alt="Contact"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-neutral-950/35" />
            <div className="absolute inset-0 bg-linear-to-t from-neutral-950/85 via-neutral-950/40 to-neutral-950/20" />
            <div className="absolute inset-0 bg-radial from-green-900/30 via-transparent to-transparent" />
          </motion.div>
=======
      {/* 1. Header Hero Banner */}
      <section className="relative pt-28 pb-16 bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
            alt="Contact"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-900/80 to-transparent" />
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="w-full text-center text-4xl sm:text-6xl lg:text-8xl font-bold font-heading leading-tight tracking-tighter text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
          >
            Get In Touch
          </motion.h1>
        </div>
      </section>

      {/* 2. Main Contact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Form */}
          <div className="lg:col-span-6 bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6">
            <div>
              <h3 className="text-2xl font-semibold font-heading text-green-900 dark:text-white">
                Send Us a Direct Message
              </h3>
              {/* <p className="text-xs text-neutral-500 mt-1">
                Our team responds within one business day.
              </p> */}
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-lg text-neutral-900 dark:text-white">Message Sent Successfully!</h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-300 max-w-sm mx-auto">
                  Thank you, <span className="font-semibold">{fullName}</span>. We have forwarded your note to the relevant corporate division at Aasceend Group and will contact you at <span className="font-semibold">{phone}</span> or <span className="font-semibold">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="text-xs font-semibold text-green-600 underline mt-2 cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 1XXX-XXXXXX"
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-300 mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Message"
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md bg-linear-to-r from-green-900 via-green-800 to-green-700 hover:from-green-800 hover:via-green-700 hover:to-green-600 text-white cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Direct Communication & Offices */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Direct Communication */}
            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
<<<<<<< HEAD
              <h3 className="text-lg font-bold font-heading text-green-700 dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-3">
=======
              <h3 className="text-lg font-bold font-heading text-green-600 dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-3">
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                Direct Communication
              </h3>
              
              <div className="space-y-3 text-xs sm:text-sm">
                <a 
                  href="tel:+88028417084" 
                  className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300 hover:text-green-600 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-emerald-950/60 text-green-600 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="font-mono font-bold">+88 02 8417084</span>
                </a>

                <a 
                  href="tel:+8801896006310" 
                  className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300 hover:text-green-600 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="font-mono font-bold text-green-700 dark:text-green-400">+88 01896 006310</span>
                </a>

                <a 
                  href="mailto:info@aasceend.com" 
                  className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300 hover:text-green-600 transition-colors"
                >
<<<<<<< HEAD
                  {/* <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center shrink-0">
=======
                  <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center shrink-0">
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                    <Mail className="w-4 h-4" />
                  </div> */}
                  {/* <span>info@aasceend.com</span> */}
                </a>

                <a 
                  href="https://www.facebook.com/AasceendGroup/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300 hover:text-[#1877F2] transition-colors min-w-0"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center shrink-0">
                    <Facebook className="w-4 h-4 fill-current" />
                  </div>
<<<<<<< HEAD
                  <span className="font-semibold text-[#1877F2] break-all">Aasceend Group facebook</span>
=======
                  <span className="font-semibold text-[#1877F2] break-all">facebook.com/AasceendGroup</span>
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                </a>

                <a 
                  href="https://www.instagram.com/purbachal_aasceend_town/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300 hover:text-[#E4405F] transition-colors min-w-0"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#E4405F]/10 text-[#E4405F] flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4" />
                  </div>
<<<<<<< HEAD
                  <span className="font-semibold text-[#E4405F] break-all">Aasceend Group youtube</span>
=======
                  <span className="font-semibold text-[#E4405F] break-all">instagram.com/purbachal_aasceend_town</span>
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                </a>

                <a 
                  href="https://www.youtube.com/@AasceendGreenTown" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300 hover:text-[#FF0000] transition-colors min-w-0"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#FF0000]/10 text-[#FF0000] flex items-center justify-center shrink-0">
                    <Youtube className="w-4 h-4" />
                  </div>
<<<<<<< HEAD
                  <span className="font-semibold text-[#FF0000] break-all">Aasceend Group Instagram</span>
=======
                  <span className="font-semibold text-[#FF0000] break-all">youtube.com/@AasceendGreenTown</span>
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                </a>
              </div>
            </div>

            {/* Corporate Office */}
            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-950/60 text-green-600 flex items-center justify-center shrink-0 mt-1">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-neutral-900 dark:text-white">
                    Corporate, Marketing & Sales Office
                  </h4>
                  <p className="text-xs text-neutral-600 dark:text-neutral-300 mt-1 leading-relaxed">
                    House No - 531, Level - 03, Road No - 11, Baridhara DOHS, Dhaka - 1206, Bangladesh.
                  </p>
                </div>
              </div>
            </div>

            {/* Business Development & Legal Offices */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-neutral-900 rounded-2xl p-5 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-1.5">
                <h4 className="font-bold text-xs uppercase tracking-wider text-neutral-900 dark:text-white">
                  Business Development, Marketing & Sales Office
                </h4>
                <p className="text-[11px] text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  House No - 531, Level - 03, Road No - 11, Baridhara DOHS, Dhaka - 1206, Bangladesh.
                </p>
              </div>

              <div className="bg-white dark:bg-neutral-900 rounded-2xl p-5 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-1.5">
                <h4 className="font-bold text-xs uppercase tracking-wider text-neutral-900 dark:text-white">
                  Estate, Legal, Marketing & Sales Office
                </h4>
                <p className="text-[11px] text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  House No - 531, Level - 03, Road No - 11, Baridhara DOHS, Dhaka - 1206, Bangladesh.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

<<<<<<< HEAD
      {/* 3. FULL-WIDTH INTERACTIVE MAP (ZERO LEFT/RIGHT EMPTY SPACE) */}
      <section className="w-full bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* <div>
            <h3 className="text-lg font-bold font-heading text-neutral-900 dark:text-white">
              Corporate Headquarters Location
            </h3>
            <p className="text-xs text-neutral-500">
              Aasceend Group, Baridhara DOHS, Dhaka - 1206, Bangladesh
            </p>
          </div> */}
          <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto shrink-0">
            <div className="inline-flex p-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 text-xs">
              <button
                type="button"
                onClick={() => setMapViewMode('roadmap')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                  mapViewMode === 'roadmap'
                    ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-xs font-semibold'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                Map View
              </button>
              <button
                type="button"
                onClick={() => setMapViewMode('satellite')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                  mapViewMode === 'satellite'
                    ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-xs font-semibold'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                Satellite
              </button>
=======
      {/* 3. Interactive Map (Aasceend Group Custom Coordinates Location) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold font-heading text-neutral-900 dark:text-white">
                Corporate Headquarters Location
              </h3>
              <p className="text-xs text-neutral-500">
                Aasceend Group, Baridhara DOHS, Dhaka - 1206, Bangladesh
              </p>
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
            </div>

            {/* <a
              href={googleMapsUrl}
              target="_blank"
<<<<<<< HEAD
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400 font-semibold hover:underline shrink-0"
=======
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400 font-semibold hover:underline self-start sm:self-auto shrink-0"
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a> */}
          </div>
        </div>

<<<<<<< HEAD
        <div className="w-full h-80 sm:h-104 md:h-128 bg-neutral-100 dark:bg-neutral-800 border-t border-neutral-200 dark:border-neutral-800">
          <iframe
            title="Aasceend Group Google Maps Location"
            src={mapViewMode === 'satellite' ? satelliteEmbedUrl : mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
=======
          <div className="rounded-2xl overflow-hidden h-64 sm:h-80 border border-neutral-200 dark:border-neutral-700">
            <iframe
              title="Aasceend Group Google Maps Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.1704251703!2d90.4135564!3d23.8140853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDQ4JzUwLjciTiA5MMKwMjQnNDguOCJF!5e0!3m2!1sen!2sbd!4v1710000000000!5m2!1sen!2sbd"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
        </div>
      </section>

    </div>
  );
};