import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function Reviews() {
  const reviews = [
    {
      name: "ashok k. mishra",
      text: "I have taken Root Canal treatment of five tooth since last 10 years before and no problem occurs till now. Painless treatment is key formula of Avinash Sir. Clinic is very hygienic with latest equipments.",
      rating: 5,
      date: "a year ago"
    },
    {
      name: "satyendra choudhary",
      text: "One of the best dental care centre by Dr Avinash Narayan. I am very grateful to him. The way of his treatment is very excellent and painless.",
      rating: 5,
      date: "2 years ago"
    },
    {
      name: "AYRA FABRICATION",
      text: "The best dental care I have ever experienced in my life! Dr Avinash Narayan, BDS, MDS, Ex Dental Surgeon AIIMS. are extremely Skilled Professional and courteous.",
      rating: 5,
      date: "3 years ago"
    },
    {
      name: "Nand Kishore",
      text: "Orodental is a advance Centre for Dental Care by Dr Avinash Narayan who is a qualified and reputed dentist in the city of Ranchi. This centre provides Mani Dental Care facilities like root canal treatment, dental bleaching, smile designing...",
      rating: 5,
      date: "7 years ago"
    },
    {
      name: "Rajesh kumar",
      text: "He is best best ortho pedio dentist is Jharkhand His surgical hands is too good also very skilled n doing fine surgery.",
      rating: 5,
      date: "a year ago"
    },
    {
      name: "Ruma Barua",
      text: "Very good service doctor is very experienced and takes extra effort for ensuring patient is comfortable during treatment so that the treatment is done satisfactorily",
      rating: 5,
      date: "a year ago"
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-[#F1F8F8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 text-center md:text-left">
          <div className="max-w-2xl mx-auto md:mx-0">
            <span className="text-[#0F8B8D] font-bold tracking-widest text-xs uppercase mb-4 block">
              Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0B1F33] mb-4">
              Trusted by Families in Ranchi
            </h2>
            <div className="flex items-center justify-center md:justify-start space-x-4">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-[#C9A45C]" fill="currentColor" />
                ))}
              </div>
              <div className="text-lg font-bold text-[#17212B]">
                5.0 Google Rating <span className="text-gray-500 font-normal text-base ml-1">(25+ Reviews)</span>
              </div>
            </div>
          </div>
          <div className="mt-8 md:mt-0 flex justify-center md:justify-end">
            <a 
              href="https://maps.google.com/?cid=123456789" // Placeholder link
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-[#0B1F33] text-[#0B1F33] font-bold rounded-full hover:bg-[#0B1F33] hover:text-white transition-colors"
            >
              See More Google Reviews
            </a>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative group flex flex-col h-full"
            >
              <div className="flex mb-4 text-[#C9A45C] group-hover:scale-105 transition-transform origin-left">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4" fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic leading-relaxed flex-grow">
                "{review.text}"
              </p>
              <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
                <p className="font-bold text-[#0B1F33] text-sm">{review.name}</p>
                <p className="text-xs text-gray-400">{review.date}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
