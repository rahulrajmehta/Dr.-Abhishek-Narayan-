import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function WhyChooseUs() {
  const reasons = [
    {
      title: "AIIMS Experience",
      desc: "Ex Dental Surgeon, AIIMS."
    },
    {
      title: "Child-Friendly Approach",
      desc: "A calm and reassuring experience designed to make children comfortable."
    },
    {
      title: "Personalized Attention",
      desc: "Every patient receives care based on individual dental needs."
    },
    {
      title: "Modern Dental Environment",
      desc: "Clean, professional and welcoming clinical experience."
    },
    {
      title: "Parent-Centered Guidance",
      desc: "Clear explanations so parents understand the child's dental needs and treatment options."
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-[#0B1F33] text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#0F8B8D]/10 transform skew-x-12 translate-x-1/4"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-10 leading-tight text-white">
              Why Parents Trust <br className="hidden lg:block"/>
              <span className="text-[#C9A45C]">Dr. Avinash Narayan</span>
            </h2>
            
            <div className="space-y-8 inline-block text-left">
              {reasons.map((reason, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left"
                >
                  <div className="flex-shrink-0 mt-1 mb-3 sm:mb-0">
                    <CheckCircle2 className="w-6 h-6 text-[#0F8B8D]" />
                  </div>
                  <div className="sm:ml-4">
                    <h3 className="text-xl font-semibold mb-1 text-white">{reason.title}</h3>
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base max-w-sm mx-auto sm:mx-0">
                      {reason.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto lg:mx-0 w-full max-w-md lg:max-w-none mt-10 lg:mt-0 group"
          >
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8 }}
                src="/Images/clinic8.jpg" 
                alt="Child happy at dentist" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0B1F33]/20 mix-blend-multiply pointer-events-none"></div>
            </div>
            
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-10 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:-left-10 bg-white p-6 rounded-2xl shadow-xl w-[90%] lg:w-auto lg:max-w-xs text-center lg:text-left z-10"
            >
              <div className="flex justify-center lg:justify-start text-[#C9A45C] mb-2">
                ★★★★★
              </div>
              <p className="text-[#17212B] font-medium text-sm italic">
                "Best child dentist in Ranchi. Dr. Avinash is so patient and gentle."
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
