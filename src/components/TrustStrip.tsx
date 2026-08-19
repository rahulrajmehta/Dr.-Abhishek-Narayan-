import React from 'react';
import { Award, ShieldCheck, Star, Smile, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export function TrustStrip() {
  const trusts = [
    {
      icon: <Award className="w-6 h-6 text-[#C9A45C]" />,
      text: "BDS, MDS Qualified",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#0F8B8D]" />,
      text: "Ex Dental Surgeon, AIIMS",
    },
    {
      icon: <Star className="w-6 h-6 text-[#C9A45C]" fill="currentColor" />,
      text: "5.0 Google Rating",
    },
    {
      icon: <Smile className="w-6 h-6 text-[#0F8B8D]" />,
      text: "Child-Friendly Dental Care",
    },
    {
      icon: <Heart className="w-6 h-6 text-[#C9A45C]" />,
      text: "Personalized Treatment",
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="bg-white border-y border-gray-100 py-8 relative z-20 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="flex flex-wrap justify-center md:justify-between items-center gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {trusts.map((item, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="flex items-center space-x-3 px-4"
            >
              <div className="flex-shrink-0 bg-[#FAF8F3] p-2.5 rounded-full">
                {item.icon}
              </div>
              <span className="font-medium text-[#17212B] text-sm md:text-base">
                {item.text}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
