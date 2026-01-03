"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/GlassCard";

export function DiagnosticVisualization() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Diagnostic Engine & Knowledge Graph
          </h2>
          <p className="text-slate-gray text-lg max-w-2xl mx-auto">
            Visualizing how data flows through our system to create actionable insights.
          </p>
        </motion.div>

        <GlassCard className="p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4">
            {/* Input Stage */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center flex-1"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-nexus-teal/20 flex items-center justify-center border border-nexus-teal/50">
                <span className="text-2xl">📥</span>
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">Input</h3>
              <p className="text-slate-gray text-sm">
                Study materials ingested and processed
              </p>
            </motion.div>

            {/* Arrow */}
            <div className="hidden md:flex items-center justify-center flex-shrink-0">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="w-12 h-0.5 bg-gradient-to-r from-nexus-teal to-cyan-400"
              />
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.6 }}
                className="text-nexus-teal text-2xl ml-1"
              >
                →
              </motion.span>
            </div>

            {/* Mobile Arrow Down */}
            <div className="md:hidden flex items-center justify-center flex-shrink-0">
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="h-12 w-0.5 bg-gradient-to-b from-nexus-teal to-cyan-400"
              />
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.6 }}
                className="text-nexus-teal text-2xl mt-1"
              >
                ↓
              </motion.span>
            </div>

            {/* Analysis Stage */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center flex-1"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-nexus-teal/20 flex items-center justify-center border border-nexus-teal/50">
                <span className="text-2xl">🧠</span>
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">Analysis</h3>
              <p className="text-slate-gray text-sm">
                Knowledge Graph mapping and diagnostics
              </p>
            </motion.div>

            {/* Arrow */}
            <div className="hidden md:flex items-center justify-center flex-shrink-0">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="w-12 h-0.5 bg-gradient-to-r from-nexus-teal to-cyan-400"
              />
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.8 }}
                className="text-nexus-teal text-2xl ml-1"
              >
                →
              </motion.span>
            </div>

            {/* Mobile Arrow Down */}
            <div className="md:hidden flex items-center justify-center flex-shrink-0">
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="h-12 w-0.5 bg-gradient-to-b from-nexus-teal to-cyan-400"
              />
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.8 }}
                className="text-nexus-teal text-2xl mt-1"
              >
                ↓
              </motion.span>
            </div>

            {/* Output Stage */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center flex-1"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-nexus-teal/20 flex items-center justify-center border border-nexus-teal/50">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-heading font-bold mb-2">Output</h3>
              <p className="text-slate-gray text-sm">
                Study guides and mirror exams generated
              </p>
            </motion.div>
          </div>

          {/* Knowledge Graph Visualization */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 pt-12 border-t border-white/10"
          >
            <h3 className="text-2xl font-heading font-bold text-center mb-8">
              Knowledge Graph Structure
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {["Concepts", "Relationships", "Dependencies", "Gaps", "Strengths"].map(
                (node, index) => (
                  <motion.div
                    key={node}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                    className="px-4 py-2 glass rounded-full text-sm font-medium text-nexus-teal border-nexus-teal/30"
                  >
                    {node}
                  </motion.div>
                )
              )}
            </div>
          </motion.div>
        </GlassCard>
      </div>
    </section>
  );
}

