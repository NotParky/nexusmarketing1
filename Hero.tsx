"use client";

import { motion } from "framer-motion";

export function Hero() {
  const founders = [
    { name: "Nathaniel Park", role: "CEO" },
    { name: "Crockett Picache", role: "COO" },
    { name: "Sebastian Kreamer", role: "CPO" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-nexus-teal/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-6"
        >
          Study Prep, Powered by AI
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 mb-8"
        >
          <p className="text-slate-gray text-lg md:text-xl mb-8">
            Founded by
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {founders.map((founder, index) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="text-center"
              >
                <p className="text-white font-semibold text-lg md:text-xl">
                  {founder.name}
                </p>
                <p className="text-nexus-teal text-sm md:text-base">
                  {founder.role}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

