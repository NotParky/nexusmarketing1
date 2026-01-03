"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/GlassCard";

const pillars = [
  {
    title: "Input",
    subtitle: "Intelligent Ingestion",
    description:
      "Advanced multi-format support for seamless document processing and contextual scanning that understands your study materials.",
    features: [
      "Multi-format support (PDF, DOCX, images, handwritten notes)",
      "Contextual Scanning with AI-powered content extraction",
      "Automatic organization and categorization",
      "Smart content recognition and metadata tagging",
    ],
    icon: "📥",
  },
  {
    title: "Analysis",
    subtitle: "Nexus Diagnostic Engine",
    description:
      "Deep analysis through Knowledge Graph technology and comprehensive Readiness Scores that map your understanding.",
    features: [
      "Knowledge Graph visualization of concepts and relationships",
      "Real-time Readiness Scores across all topics",
      "Gap analysis and strength identification",
      "Adaptive learning path recommendations",
    ],
    icon: "🧠",
  },
  {
    title: "Output",
    subtitle: "Automatic Study Synthesis",
    description:
      "AI-generated Study Guides and Mirror Exams that mirror actual test formats, ensuring you're prepared for the real thing.",
    features: [
      "AI Study Guides tailored to your learning style",
      "Mirror Exams that replicate actual test formats",
      "Personalized practice problems and quizzes",
      "Progress tracking and performance analytics",
    ],
    icon: "📊",
  },
];

export function ThreePillarLayout() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Three-Pillar Architecture
          </h2>
          <p className="text-slate-gray text-lg max-w-2xl mx-auto">
            Our comprehensive system transforms study materials into actionable
            insights through intelligent processing, deep analysis, and personalized
            output.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <GlassCard className="h-full hover:scale-105 transition-transform duration-300">
                <div className="text-5xl mb-4">{pillar.icon}</div>
                <h3 className="text-2xl font-heading font-bold mb-2">
                  {pillar.title}
                </h3>
                <p className="text-nexus-teal font-semibold mb-4">
                  {pillar.subtitle}
                </p>
                <p className="text-slate-gray mb-6">{pillar.description}</p>
                <ul className="space-y-2">
                  {pillar.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-slate-gray-dark flex items-start">
                      <span className="text-nexus-teal mr-2">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

