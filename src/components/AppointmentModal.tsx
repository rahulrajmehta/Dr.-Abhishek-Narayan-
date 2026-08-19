import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Phone, MessageCircle } from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AppointmentModal({ isOpen, onClose }: AppointmentModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    patientAge: '',
    patientType: 'child',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // We would normally save to DB here
    }, 1500);
  };

  const getWhatsAppLink = () => {
    const text = `Hello Dr. Avinash Narayan's Clinic, I would like to book an appointment. My name is ${formData.fullName}, preferred date is ${formData.date}, preferred time is ${formData.time}.`;
    return `https://wa.me/917903534693?text=${encodeURIComponent(text)}`;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0B1F33]/80 backdrop-blur-sm"
        ></motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden z-10"
        >
          {/* Header */}
          <div className="bg-[#FAF8F3] px-6 py-5 border-b border-gray-100 flex justify-between items-center sticky top-0 z-20">
            <div>
              <h2 className="text-2xl font-bold text-[#0B1F33]">Book Your Appointment</h2>
              <p className="text-sm text-gray-500 mt-1">Fill out the form below to request a slot.</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-200 transition-colors text-gray-500"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto">
            {isSuccess ? (
              <div className="py-12 text-center flex flex-col items-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold text-[#0B1F33] mb-4">Appointment Request Received</h3>
                <p className="text-gray-600 mb-8 max-w-sm mx-auto leading-relaxed">
                  Thank you, {formData.fullName}. Our clinic team will contact you shortly to confirm your appointment for {formData.date} at {formData.time}.
                </p>
                
                <div className="w-full max-w-sm space-y-4">
                  <a 
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center px-6 py-4 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#20b858] transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Confirm via WhatsApp
                  </a>
                  <a 
                    href="tel:07903534693"
                    className="w-full flex items-center justify-center px-6 py-4 bg-[#F1F8F8] text-[#0B1F33] font-bold rounded-xl hover:bg-[#E0EFEF] transition-colors border border-[#0F8B8D]/20"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call Clinic
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#17212B]">Full Name *</label>
                    <input 
                      required
                      type="text" 
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F8B8D] focus:border-transparent transition-all outline-none"
                      placeholder="e.g. Rahul Kumar"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#17212B]">Phone Number *</label>
                    <input 
                      required
                      type="tel" 
                      name="phone"
                      pattern="[0-9]{10}"
                      title="10 digit mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F8B8D] focus:border-transparent transition-all outline-none"
                      placeholder="10-digit mobile number"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#17212B]">Patient Type</label>
                    <div className="flex space-x-4">
                      <label className="flex-1 cursor-pointer">
                        <input 
                          type="radio" 
                          name="patientType" 
                          value="child"
                          checked={formData.patientType === 'child'}
                          onChange={handleChange}
                          className="peer sr-only"
                        />
                        <div className="px-4 py-3 text-center border border-gray-200 rounded-xl peer-checked:bg-[#0F8B8D] peer-checked:text-white peer-checked:border-[#0F8B8D] transition-all font-medium">
                          Child
                        </div>
                      </label>
                      <label className="flex-1 cursor-pointer">
                        <input 
                          type="radio" 
                          name="patientType" 
                          value="adult"
                          checked={formData.patientType === 'adult'}
                          onChange={handleChange}
                          className="peer sr-only"
                        />
                        <div className="px-4 py-3 text-center border border-gray-200 rounded-xl peer-checked:bg-[#0F8B8D] peer-checked:text-white peer-checked:border-[#0F8B8D] transition-all font-medium">
                          Adult
                        </div>
                      </label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#17212B]">Patient Age</label>
                    <input 
                      type="number" 
                      name="patientAge"
                      value={formData.patientAge}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F8B8D] focus:border-transparent transition-all outline-none"
                      placeholder="e.g. 8"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#17212B]">Select Service *</label>
                  <select 
                    required
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F8B8D] focus:border-transparent transition-all outline-none appearance-none"
                  >
                    <option value="" disabled>Select a treatment/service</option>
                    <option value="First Visit">First Dental Visit</option>
                    <option value="Checkup">General Check-up</option>
                    <option value="Tooth Pain">Tooth Pain</option>
                    <option value="Cavity">Cavity / Filling</option>
                    <option value="Cleaning">Teeth Cleaning</option>
                    <option value="Other">Other Consultation</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#17212B]">Preferred Date *</label>
                    <input 
                      required
                      type="date" 
                      name="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F8B8D] focus:border-transparent transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-[#17212B]">Preferred Time *</label>
                    <select 
                      required
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F8B8D] focus:border-transparent transition-all outline-none appearance-none"
                    >
                      <option value="" disabled>Select time slot</option>
                      <option value="Morning (10 AM - 1 PM)">Morning (10 AM - 1 PM)</option>
                      <option value="Afternoon (1 PM - 4 PM)">Afternoon (1 PM - 4 PM)</option>
                      <option value="Evening (4 PM - 7 PM)">Evening (4 PM - 7 PM)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#17212B]">Message / Concern (Optional)</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0F8B8D] focus:border-transparent transition-all outline-none resize-none"
                    placeholder="Briefly describe the dental issue..."
                  ></textarea>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#0B1F33] text-white font-bold py-4 rounded-xl hover:bg-[#0F8B8D] transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
                  >
                    {isSubmitting ? (
                      <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      "Confirm Appointment Request"
                    )}
                  </button>
                </div>
                
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
