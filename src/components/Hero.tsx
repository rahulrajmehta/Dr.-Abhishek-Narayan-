import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Phone } from 'lucide-react';

interface HeroProps {
  onBookAppointment: () => void;
}

export function Hero({ onBookAppointment }: HeroProps) {
  // Title Animation (word by word)
  const title = "Gentle Dental Care for Your Child.";
  const words = title.split(" ");
  
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#FAF8F3]">
      {/* Background Image with low opacity overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#FAF8F3]/90 backdrop-blur-[2px] z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
          alt="Clinic Background" 
          className="w-full h-full object-cover opacity-30" 
        />
      </div>
      
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#F1F8F8] rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3 pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#EAF3F3] rounded-full blur-3xl opacity-50 translate-y-1/3 -translate-x-1/4 pointer-events-none z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left"
          >
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-gray-100 shadow-sm mb-6 mx-auto lg:mx-0">
              <div className="w-2 h-2 rounded-full bg-[#C9A45C]"></div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0B1F33]">
                EX DENTAL SURGEON • AIIMS
              </span>
            </div>
            
            <motion.h1 
              variants={container}
              initial="hidden"
              animate="visible"
              className="text-5xl md:text-6xl lg:text-[4rem] font-bold text-[#0B1F33] leading-[1.1] mb-6 text-balance flex flex-wrap justify-center lg:justify-start"
            >
              {words.map((word, index) => (
                <motion.span variants={child} key={index} className="mr-3 mb-2">
                  {word}
                </motion.span>
              ))}
              <motion.span 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-[#0F8B8D] block w-full mt-2"
              >
                Expertise You Can Trust.
              </motion.span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="text-lg text-gray-700 mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0"
            >
              Specialized dental care for children and families by Dr. Avinash Narayan, BDS, MDS, Ex Dental Surgeon, AIIMS — right in the heart of Ranchi.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-5 mb-12"
            >
              <button 
                onClick={onBookAppointment}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-[#0B1F33] text-white font-medium rounded-full hover:bg-[#0F8B8D] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                <Calendar className="mr-2" size={20} />
                Book an Appointment
              </button>
              <a 
                href="tel:07903534693"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-white text-[#0B1F33] border border-gray-200 font-medium rounded-full hover:border-[#0F8B8D] hover:bg-[#F1F8F8] transition-all duration-300 shadow-md"
              >
                <Phone className="mr-2" size={20} />
                Call 079035 34693
              </a>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="flex items-center justify-center lg:justify-start space-x-4"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#FAF8F3] bg-gray-200 overflow-hidden flex-shrink-0">
                    <img src={`https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80`} alt="Reviewer" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="flex text-[#C9A45C] text-sm mb-0.5">
                  {'★★★★★'}
                </div>
                <div className="text-sm font-medium text-[#17212B]">
                  <span className="font-bold">5.0</span> Google Rating <span className="hidden sm:inline">(25+ Reviews)</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="relative lg:ml-auto w-full max-w-lg mx-auto mt-10 lg:mt-0"
          >
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl group">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Dr. Avinash Narayan treating a child patient" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/40 to-transparent pointer-events-none"></div>
            </div>
            
            {/* Floating UI Cards */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
              transition={{ opacity: { duration: 0.8, delay: 1 }, x: { duration: 0.8, delay: 1 }, y: { repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1.8 } }}
              className="absolute -left-4 sm:-left-8 top-1/4 bg-white/90 backdrop-blur-md p-3 sm:p-4 rounded-2xl shadow-xl border border-white/20 flex items-center space-x-3 z-10"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#EAF3F3] rounded-full flex items-center justify-center text-[#0F8B8D]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-gray-500 font-medium">Specialized</p>
                <p className="text-xs sm:text-sm font-bold text-[#0B1F33]">Child-Friendly Care</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
              transition={{ opacity: { duration: 0.8, delay: 1.3 }, x: { duration: 0.8, delay: 1.3 }, y: { repeat: Infinity, duration: 5, ease: "easeInOut", delay: 2.1 } }}
              className="absolute -right-2 sm:-right-6 bottom-1/4 bg-white/90 backdrop-blur-md p-3 sm:p-4 rounded-2xl shadow-xl border border-white/20 flex items-center space-x-3 z-10"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#0B1F33] rounded-full flex items-center justify-center text-white font-bold text-[10px] sm:text-xs">
                AIIMS
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-gray-500 font-medium">Ex Dental Surgeon</p>
                <p className="text-xs sm:text-sm font-bold text-[#0B1F33]">AIIMS Experience</p>
              </div>
            </motion.div>
            
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
