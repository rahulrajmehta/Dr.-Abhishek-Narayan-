import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Stethoscope, ClipboardList } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: <Calendar className="w-8 h-8" />,
      title: "Book Your Visit",
      desc: "Choose your preferred appointment date and time."
    },
    {
      num: "02",
      icon: <Stethoscope className="w-8 h-8" />,
      title: "Meet the Doctor",
      desc: "Get a personalized dental consultation."
    },
    {
      num: "03",
      icon: <ClipboardList className="w-8 h-8" />,
      title: "Plan the Right Care",
      desc: "Understand the recommended next steps for your dental health."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B1F33] mb-4">
            How It Works
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Simple steps to ensure your child receives the best dental care.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-1/3 left-[15%] right-[15%] h-0.5 bg-gray-100 -z-10"></div>
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative text-center"
            >
              <div className="w-24 h-24 mx-auto bg-white border-4 border-[#F1F8F8] rounded-full flex items-center justify-center text-[#0F8B8D] shadow-xl relative z-10 mb-6 group hover:border-[#0F8B8D] transition-colors duration-300">
                {step.icon}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#0B1F33] rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md">
                  {step.num}
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#0B1F33] mb-3">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
