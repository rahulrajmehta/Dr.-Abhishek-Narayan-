import React from 'react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { motion } from 'motion/react';

export function Location() {
  return (
    <section id="contact" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <span className="text-[#0F8B8D] font-bold tracking-widest text-xs uppercase mb-4 block">
              Contact & Location
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F33] mb-8 leading-tight">
              Visit Our Dental Clinic in Ranchi
            </h2>

            <div className="space-y-8 inline-block text-left">
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                <div className="flex-shrink-0 mt-1 mb-3 sm:mb-0 bg-[#F1F8F8] p-3 rounded-full text-[#0F8B8D]">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="sm:ml-5">
                  <h3 className="text-lg font-bold text-[#0B1F33] mb-2">Clinic Address</h3>
                  <p className="text-gray-600 leading-relaxed max-w-sm">
                    102, 1st Floor, Rimal Enclave, Karam Toli Chowk, beside Punjab National Bank, Ranchi, Jharkhand 834008
                  </p>
                  <p className="text-sm text-gray-500 mt-2">Plus Code: 98QJ+5H Ranchi, Jharkhand</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                <div className="flex-shrink-0 mt-1 mb-3 sm:mb-0 bg-[#F1F8F8] p-3 rounded-full text-[#0F8B8D]">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="sm:ml-5">
                  <h3 className="text-lg font-bold text-[#0B1F33] mb-2">Phone Number</h3>
                  <p className="text-gray-600 text-lg">079035 34693</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                <div className="flex-shrink-0 mt-1 mb-3 sm:mb-0 bg-[#F1F8F8] p-3 rounded-full text-[#0F8B8D]">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="sm:ml-5">
                  <h3 className="text-lg font-bold text-[#0B1F33] mb-2">Clinic Hours</h3>
                  <p className="text-gray-600">Open • Closes 7 PM</p>
                  <p className="text-sm text-gray-400 mt-1 italic">Please call to confirm timings.</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <a 
                href="https://maps.google.com/?q=102,+1st+Floor,+Rimal+Enclave,+Karam+Toli+Chowk,+beside+Punjab+National+Bank,+Ranchi,+Jharkhand+834008"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#0B1F33] text-white font-bold rounded-full hover:bg-[#0F8B8D] transition-colors shadow-lg group"
              >
                <Navigation className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                Get Directions
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl relative bg-gray-200 mt-10 lg:mt-0"
          >
            {/* Embed Google Maps */}
            <iframe 
              src="https://www.google.com/maps?q=Dr.+Avinash+Narayan,+102,+1st+Floor,+Rimal+Enclave,+Karam+Toli+Chowk,+beside+Punjab+National+Bank,+Ranchi,+Jharkhand+834008&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              title="Dr. Avinash Narayan Dental Clinic Location"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
