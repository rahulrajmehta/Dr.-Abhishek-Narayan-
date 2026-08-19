import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-24 bg-[#FAF8F3] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative group mx-auto lg:mx-0 w-full max-w-md lg:max-w-none"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
                src="/Images/clinic1.jpg" 
                alt="Dr. Avinash Narayan" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-8 -left-8 w-64 h-64 bg-[#F1F8F8] rounded-full -z-10 border border-[#E0EFEF]"
            ></motion.div>
            <div className="absolute top-12 -right-8 w-32 h-32 bg-[#C9A45C]/10 rounded-full -z-10 blur-xl"></div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <div className="mb-4">
              <span className="text-[#0F8B8D] font-bold tracking-widest text-xs uppercase inline-block bg-[#0F8B8D]/10 px-3 py-1 rounded-full">
                Meet Your Dentist
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F33] mb-6 leading-tight">
              Experienced Care. <br className="hidden lg:block"/>
              Gentle Approach. <br className="hidden lg:block"/>
              Trusted Expertise.
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Dr. Avinash Narayan, BDS, MDS, Ex Dental Surgeon, AIIMS, provides thoughtful and patient-focused dental care with special attention to children's dental needs.
            </p>

            <ul className="space-y-4 mb-10 inline-block text-left">
              {[
                "BDS, MDS Qualified Professional",
                "Ex Dental Surgeon, AIIMS",
                "Child-focused & Gentle Approach",
                "Patient-first Care Philosophy"
              ].map((item, index) => (
                <motion.li 
                  key={index} 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (index * 0.1) }}
                  className="flex items-start"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#0F8B8D] mr-3 flex-shrink-0" />
                  <span className="text-[#17212B] font-medium">{item}</span>
                </motion.li>
              ))}
            </ul>
            
            <br />

            <button className="inline-flex items-center text-[#0B1F33] font-bold uppercase tracking-wider text-sm hover:text-[#0F8B8D] transition-colors group">
              <span className="border-b-2 border-[#0B1F33] group-hover:border-[#0F8B8D] pb-1 mr-2 transition-colors">
                Know More About Dr. Avinash
              </span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
