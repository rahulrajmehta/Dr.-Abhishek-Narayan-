import React from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar } from 'lucide-react';

export function FinalCTA({ onBookAppointment }: { onBookAppointment: () => void }) {
  return (
    <section className="py-24 bg-[#0B1F33] relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#0F8B8D] rounded-full blur-[100px] opacity-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C9A45C] rounded-full blur-[100px] opacity-10 translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Give Your Child a <br/>
            <span className="text-[#0F8B8D]">Healthier, Happier Smile</span>
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Schedule a dental visit with Dr. Avinash Narayan today.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button 
              onClick={onBookAppointment}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-[#0F8B8D] text-white font-bold rounded-full hover:bg-white hover:text-[#0B1F33] transition-colors duration-300 shadow-xl"
            >
              <Calendar className="mr-2" size={20} />
              Book an Appointment
            </button>
            <a 
              href="tel:07903534693"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-[#0F8B8D] text-white font-bold rounded-full hover:bg-[#0F8B8D] transition-colors duration-300"
            >
              <Phone className="mr-2" size={20} />
              Call 079035 34693
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
