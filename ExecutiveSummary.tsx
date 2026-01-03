"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/GlassCard";

export function ExecutiveSummary() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-center">
              Mission & Executive Summary
            </h2>
            <div className="space-y-4 text-slate-gray text-lg leading-relaxed">
              <p>
                Nexus Prep revolutionizes study preparation by replacing generic,
                one-size-fits-all methods with intelligent, diagnostic-driven prep
                powered by artificial intelligence.
              </p>
              <p>
                Our platform transforms how students prepare for exams by providing
                personalized insights, adaptive learning paths, and comprehensive
                diagnostic analysis that identifies knowledge gaps and builds
                confidence through targeted practice.
              </p>
              <p className="pt-6 text-center">
                <span className="text-gradient text-2xl md:text-3xl font-heading font-bold">
                  Global standard for Adaptive Intelligence
                </span>
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

