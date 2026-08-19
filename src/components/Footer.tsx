import React from 'react';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#17212B] text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="font-playfair text-2xl font-bold text-white mb-2 tracking-tight">
              DR. AVINASH <br className="hidden lg:block"/> NARAYAN
            </div>
            <p className="text-[#0F8B8D] font-medium text-sm mb-6">BDS, MDS<br/>Ex Dental Surgeon, AIIMS</p>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Providing premium, child-friendly, and expert dental care in the heart of Ranchi.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About Doctor', href: '#about' },
                { name: 'Treatments', href: '#services' },
                { name: 'Child Dental Care', href: '#child-care' },
                { name: 'Reviews', href: '#reviews' },
                { name: 'Gallery', href: '#gallery' },
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-[#0F8B8D] transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Contact Information</h3>
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-[#0F8B8D] flex-shrink-0 mt-0.5" />
                <div className="ml-3">
                  <p className="text-sm text-gray-400 leading-relaxed">
                    102, 1st Floor, Rimal Enclave, Karam Toli Chowk, beside Punjab National Bank, Ranchi, Jharkhand 834008
                  </p>
                  <a href="https://maps.google.com/?q=102,+1st+Floor,+Rimal+Enclave,+Karam+Toli+Chowk,+beside+Punjab+National+Bank,+Ranchi,+Jharkhand+834008" target="_blank" rel="noopener noreferrer" className="text-[#0F8B8D] text-xs font-semibold mt-2 inline-block hover:underline uppercase tracking-wider">Open in Google Maps</a>
                </div>
              </div>
              
              <div>
                <div className="flex items-center mb-4">
                  <Phone className="w-5 h-5 text-[#0F8B8D] flex-shrink-0" />
                  <div className="ml-3">
                    <p className="text-lg font-semibold text-white">079035 34693</p>
                  </div>
                </div>
                
                <div className="flex space-x-3 mt-6">
                  <a href="tel:07903534693" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#0F8B8D] transition-colors" aria-label="Call">
                    <Phone className="w-4 h-4" />
                  </a>
                  <a href="https://wa.me/917903534693?text=Hello%20Dr.%20Avinash%20Narayan's%20Clinic,%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#25D366] transition-colors" aria-label="WhatsApp">
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Dr. Avinash Narayan Dental Clinic. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
