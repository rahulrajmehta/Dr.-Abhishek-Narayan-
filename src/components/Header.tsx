import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onBookAppointment: () => void;
}

export function Header({ onBookAppointment }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Doctor', href: '#about' },
    { name: 'Treatments', href: '#services' },
    { name: 'Child Dental Care', href: '#child-care' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-gray-100 py-3'
          : 'bg-[#FAF8F3] border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="group flex flex-col items-start">
          <span className="font-playfair text-xl md:text-2xl font-bold text-[#0B1F33] tracking-tight group-hover:text-[#0F8B8D] transition-colors">
            DR. AVINASH NARAYAN
          </span>
          <span className="text-xs md:text-sm font-medium text-[#0F8B8D] tracking-wide uppercase mt-0.5">
            Dental & Pediatric Dental Care
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          <ul className="flex space-x-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-[#17212B] hover:text-[#0F8B8D] transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#0F8B8D] hover:after:w-full after:transition-all after:duration-300 py-1"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={onBookAppointment}
            className="hidden xl:inline-flex items-center justify-center px-6 py-2.5 bg-[#0B1F33] text-white font-medium rounded-full hover:bg-[#0F8B8D] transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200"
          >
            Book Appointment
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-[#0B1F33] hover:bg-[#F1F8F8] rounded-md transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl absolute top-full left-0 w-full"
          >
            <div className="px-4 py-6 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-medium text-[#17212B] hover:text-[#0F8B8D] py-2 border-b border-gray-50 last:border-0"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex flex-col space-y-3">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBookAppointment();
                  }}
                  className="w-full flex items-center justify-center space-x-2 bg-[#0B1F33] text-white px-5 py-3 rounded-xl font-medium"
                >
                  <Calendar size={18} />
                  <span>Book Appointment</span>
                </button>
                <a
                  href="tel:07903534693"
                  className="w-full flex items-center justify-center space-x-2 bg-[#F1F8F8] text-[#0B1F33] px-5 py-3 rounded-xl font-medium border border-[#E0EFEF]"
                >
                  <Phone size={18} />
                  <span>Call 079035 34693</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
