import React from 'react';
import { motion } from 'motion/react';
import { Activity, Shield, SmilePlus, Stethoscope, Syringe, Sparkles, Droplet, UserCheck } from 'lucide-react';

export function Services({ onBookAppointment }: { onBookAppointment: () => void }) {
  const services = [
    {
      icon: <SmilePlus className="w-8 h-8" />,
      title: "Pediatric Dental Care",
      desc: "Specialized, gentle treatments designed to keep children comfortable."
    },
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: "Children's Check-ups",
      desc: "Routine examinations to monitor dental development and oral health."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Dental Cleaning",
      desc: "Professional cleaning to remove plaque and prevent decay."
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Cavity Treatment",
      desc: "Painless fillings and restorative care for childhood cavities."
    },
    {
      icon: <Syringe className="w-8 h-8" />,
      title: "Tooth Pain Management",
      desc: "Quick, effective relief and treatment for dental discomfort."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Preventive Care",
      desc: "Sealants and strategies to protect young teeth from future issues."
    },
    {
      icon: <Droplet className="w-8 h-8" />,
      title: "Fluoride Care",
      desc: "Strengthening enamel to naturally resist tooth decay."
    },
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: "Adult Consultation",
      desc: "Expert dental consultation and guidance for parents and adults."
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#F1F8F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0B1F33] font-bold tracking-widest text-xs uppercase mb-4 block">
            Our Treatments
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F33] mb-6">
            Complete Dental Care for Growing Smiles
          </h2>
          <div className="w-20 h-1 bg-[#C9A45C] mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#0F8B8D]/30 hover:-translate-y-1 transition-all duration-300 group flex flex-col"
            >
              <div className="w-14 h-14 bg-[#FAF8F3] rounded-xl flex items-center justify-center text-[#0F8B8D] mb-6 group-hover:bg-[#0F8B8D] group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-[#0B1F33] mb-3">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{service.desc}</p>
              <button 
                onClick={onBookAppointment}
                className="text-left text-sm font-semibold text-[#0F8B8D] uppercase tracking-wider hover:text-[#0B1F33] transition-colors mt-auto flex items-center"
              >
                Book Appointment <span className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">→</span>
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
