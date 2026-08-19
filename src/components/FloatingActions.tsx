import React from 'react';
import { MessageCircle, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FloatingActionsProps {
  onBookAppointment: () => void;
}

export function FloatingActions({ onBookAppointment }: FloatingActionsProps) {
  return (
    <>
      {/* Desktop Floating WhatsApp */}
      <div className="hidden lg:flex fixed bottom-8 right-8 z-50 flex-col space-y-4">
        <a 
          href="https://wa.me/917903534693" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform hover:shadow-xl group relative"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={28} />
          {/* Tooltip */}
          <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-gray-800 text-sm font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md">
            Chat with us
            <div className="absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 border-8 border-transparent border-l-white"></div>
          </div>
        </a>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full z-50 bg-white border-t border-gray-200 shadow-[0_-5px_15px_-10px_rgba(0,0,0,0.1)] pb-safe">
        <div className="flex px-2 py-2 gap-2 max-w-md mx-auto">
          <a 
            href="tel:07903534693"
            className="flex-1 flex flex-col items-center justify-center py-2 bg-[#F1F8F8] text-[#0B1F33] rounded-xl font-medium text-[11px]"
          >
            <Phone size={20} className="mb-1" />
            Call Now
          </a>
          <a 
            href="https://wa.me/917903534693"
            target="_blank" 
            rel="noopener noreferrer"
            className="flex-1 flex flex-col items-center justify-center py-2 bg-[#E8F8F0] text-[#1E9F56] rounded-xl font-medium text-[11px]"
          >
            <MessageCircle size={20} className="mb-1" />
            WhatsApp
          </a>
          <button 
            onClick={onBookAppointment}
            className="flex-[1.5] flex flex-col items-center justify-center py-2 bg-[#0B1F33] text-white rounded-xl font-medium text-[11px]"
          >
            <Calendar size={20} className="mb-1" />
            Book Visit
          </button>
        </div>
      </div>
    </>
  );
}
