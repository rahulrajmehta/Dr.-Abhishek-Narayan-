import React from 'react';
import { motion } from 'motion/react';

export function Gallery() {
  const images = [
    {
      src: "/Images/clinic7.jpg",
      alt: "Clinic Interior",
      className: "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto"
    },
    {
      src: "/Images/clinic8.jpg",
      alt: "Child Friendly Environment",
      className: "aspect-square"
    },
    {
      src: "/Images/clinic9.jpg",
      alt: "Modern Equipment",
      className: "aspect-square"
    },
    {
      src: "/Images/clinic1.jpg",
      alt: "Doctor Consultation",
      className: "aspect-[4/3] md:col-span-2"
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#0F8B8D] font-bold tracking-widest text-xs uppercase mb-4 block">
            Our Environment
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F33] mb-6">
            A Glimpse of Our Clinic
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-2xl overflow-hidden relative group cursor-pointer ${img.className}`}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#0B1F33]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-medium tracking-wider uppercase text-sm border border-white/50 px-4 py-2 rounded-full backdrop-blur-sm">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
