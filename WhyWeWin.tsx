"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/GlassCard";

const advantages = [
  {
    title: "Efficiency",
    description: "60% time reduction",
    details:
      "Our AI-powered system eliminates hours of manual study planning and organization, allowing students to focus on learning rather than preparation.",
    highlight: "60%",
    size: "large",
  },
  {
    title: "Psychological Safety",
    description: "Confidence through understanding",
    details:
      "Comprehensive diagnostics and personalized feedback build genuine confidence by addressing knowledge gaps before test day.",
    highlight: "Safety",
    size: "medium",
  },
  {
    title: "Format Adaptation",
    description: "Mirror exam technology",
    details:
      "Our Mirror Exams replicate actual test formats and question styles, ensuring students are prepared for the real testing experience.",
    highlight: "Adapt",
    size: "medium",
  },
];

export function WhyWeWin() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-nexus-teal/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Why We Win
          </h2>
          <p className="text-slate-gray text-lg max-w-2xl mx-auto">
            Three core advantages that set Nexus Prep apart from traditional study
            methods.
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {advantages.map((advantage, index) => (
            <motion.div
              key={advantage.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={advantage.size === "large" ? "md:col-span-2" : ""}
            >
              <GlassCard className="h-full p-8 hover:bg-white/15 transition-all duration-300">
                <div className="flex flex-col h-full">
                  <div className="mb-4">
                    <span className="text-nexus-teal font-semibold text-sm uppercase tracking-wide">
                      {advantage.title}
                    </span>
                  </div>
                  <div className="mb-4">
                    <p className="text-3xl md:text-4xl font-heading font-bold mb-2">
                      {advantage.highlight}
                    </p>
                    <p className="text-slate-gray text-sm">{advantage.description}</p>
                  </div>
                  <p className="text-slate-gray-dark leading-relaxed flex-grow">
                    {advantage.details}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

