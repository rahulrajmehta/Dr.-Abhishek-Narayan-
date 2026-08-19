import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function ChildCare({ onBookAppointment }: { onBookAppointment: () => void }) {
  const cards = [
    {
      title: "First Dental Visit",
      desc: "Comfortable and friendly introduction to dental care.",
      img: "/Images/clinic3.jpg"
    },
    {
      title: "Preventive Care",
      desc: "Helping children develop healthy oral habits early.",
      img: "/Images/clinic4.jpg"
    },
    {
      title: "Tooth Pain & Cavities",
      desc: "Gentle evaluation and appropriate treatment for dental problems.",
      img: "/Images/clinic5.jpg"
    },
    {
      title: "Growing Smiles",
      desc: "Monitoring dental development and helping parents make informed decisions.",
      img: "/Images/clinic6.jpg"
    }
  ];

  return (
    <section id="child-care" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0F8B8D] font-bold tracking-widest text-xs uppercase mb-4 block">
            Pediatric Excellence
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F33] mb-6">
            A Positive Dental Experience Starts Young
          </h2>
          <p className="text-lg text-gray-600">
            From a child's first dental visit to preventive care and treatment, our approach focuses on comfort, patience and building healthy habits for life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-[#FAF8F3] border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={card.img} 
                  alt={card.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-[#0B1F33] mb-3">{card.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <button 
            onClick={onBookAppointment}
            className="inline-flex items-center justify-center px-8 py-4 bg-[#0F8B8D] text-white font-medium rounded-full hover:bg-[#0B1F33] transition-colors duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            Schedule a Child's Visit
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
