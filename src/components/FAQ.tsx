import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export function FAQ() {
  const faqs = [
    {
      q: "At what age should my child first visit a dentist?",
      a: "It is recommended that a child's first dental visit occurs by their first birthday or within six months after their first tooth appears. Early visits help establish a dental home and prevent early childhood cavities."
    },
    {
      q: "How often should children have dental check-ups?",
      a: "Generally, we recommend dental check-ups every six months. However, depending on your child's specific oral health needs, we might suggest more frequent visits."
    },
    {
      q: "What should I do if my child has tooth pain?",
      a: "Clean the area gently, rinse with warm water, and gently use dental floss to remove any trapped food. Do not place aspirin directly on the gum. Contact our clinic immediately to schedule an evaluation."
    },
    {
      q: "How can I prevent cavities in children?",
      a: "Encourage brushing twice a day with fluoride toothpaste, limit sugary snacks and drinks, ensure they drink plenty of water, and maintain regular 6-month dental check-ups for professional cleaning and monitoring."
    },
    {
      q: "What happens during a child's first dental visit?",
      a: "The first visit is usually short and involves little treatment. We introduce your child to the dental chair, perform a gentle exam of their teeth and gums, and discuss oral hygiene, diet, and fluoride needs with you."
    },
    {
      q: "How do I book an appointment?",
      a: "You can easily book an appointment by calling us directly at 079035 34693, using our WhatsApp service, or filling out the appointment booking form on this website."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#FAF8F3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B1F33] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600">
            Common questions parents ask about pediatric dental care.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
              >
                <span className="font-bold text-[#0B1F33] pr-8">{faq.q}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-[#0F8B8D] flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-50 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
