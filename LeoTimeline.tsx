"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/GlassCard";
import { useState } from "react";

interface TimelineEvent {
  day: string;
  score: number;
  title: string;
  description: string;
  nexusPoints: string[];
}

const timelineData: TimelineEvent[] = [
  {
    day: "Monday",
    score: 74,
    title: "Initial Diagnostic",
    description:
      "Leo uploads his study materials. The system performs a comprehensive diagnostic assessment, identifying knowledge gaps and areas for improvement.",
    nexusPoints: [
      "Material ingestion complete",
      "Initial diagnostic run",
      "Knowledge graph generated",
    ],
  },
  {
    day: "Tuesday",
    score: 78,
    title: "Personalized Study Plan",
    description:
      "Based on the diagnostic, Nexus Prep generates a customized study plan targeting Leo's specific weaknesses with targeted practice materials.",
    nexusPoints: [
      "Study plan created",
      "Weak areas identified",
      "Practice materials assigned",
    ],
  },
  {
    day: "Wednesday",
    score: 85,
    title: "Focused Practice Sessions",
    description:
      "Leo engages with Mirror Exams and practice problems. The system tracks progress and adapts difficulty in real-time to maximize learning efficiency.",
    nexusPoints: [
      "Mirror exams completed",
      "Adaptive learning activated",
      "Progress tracking enabled",
    ],
  },
  {
    day: "Thursday",
    score: 91,
    title: "Advanced Review",
    description:
      "The Knowledge Graph reveals connections between concepts. Leo reviews AI-generated study guides that highlight key relationships and patterns.",
    nexusPoints: [
      "Knowledge graph analysis",
      "Study guides generated",
      "Concept connections mapped",
    ],
  },
  {
    day: "Friday",
    score: 96,
    title: "Final Readiness Assessment",
    description:
      "Leo completes final Mirror Exam. The system confirms 96% readiness score with comprehensive breakdown of strengths and remaining considerations.",
    nexusPoints: [
      "Final assessment complete",
      "96% readiness achieved",
      "Confidence metrics optimal",
    ],
  },
];

export function LeoTimeline() {
  const [activeDay, setActiveDay] = useState<number>(0);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            The Journey: Leo's Week
          </h2>
          <p className="text-slate-gray text-lg max-w-2xl mx-auto mb-6">
            From 74% to 96% readiness in five days. Watch how Nexus Prep transforms
            study preparation.
          </p>
          <div className="inline-flex items-center space-x-4 px-6 py-3 glass rounded-full">
            <span className="text-slate-gray">Starting Score:</span>
            <span className="text-2xl font-heading font-bold text-nexus-teal">74%</span>
            <span className="text-slate-gray">→</span>
            <span className="text-slate-gray">Final Score:</span>
            <span className="text-2xl font-heading font-bold text-nexus-teal">96%</span>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-nexus-teal via-nexus-teal/50 to-nexus-teal transform md:-translate-x-1/2" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {timelineData.map((event, index) => (
              <motion.div
                key={event.day}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-8">
                  {/* Day and Node */}
                  <div className="flex items-center md:w-1/2 md:justify-end md:pr-12">
                    <div
                      className={`flex items-center gap-4 ${
                        index % 2 === 0 ? "md:flex-row-reverse" : ""
                      }`}
                    >
                      <div
                        className={`flex-1 ${index % 2 === 0 ? "md:text-right" : ""}`}
                      >
                        <button
                          onClick={() => setActiveDay(index)}
                          className="text-left md:text-right"
                        >
                          <GlassCard
                            className={`p-6 cursor-pointer transition-all duration-300 ${
                              activeDay === index
                                ? "bg-nexus-teal/20 border-nexus-teal/50 scale-105"
                                : "hover:bg-white/15"
                            }`}
                          >
                            <div className="flex items-center justify-between md:flex-row-reverse">
                              <div className="flex-1">
                                <h3 className="text-xl font-heading font-bold mb-2">
                                  {event.day}
                                </h3>
                                <div className="text-3xl font-heading font-bold text-nexus-teal mb-2">
                                  {event.score}%
                                </div>
                                <p className="text-slate-gray text-sm">
                                  {event.title}
                                </p>
                              </div>
                            </div>
                          </GlassCard>
                        </button>
                      </div>
                      {/* Nexus Point Icon */}
                      <div className="relative z-10 flex-shrink-0">
                        <motion.div
                          animate={{
                            scale: activeDay === index ? [1, 1.2, 1] : 1,
                          }}
                          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                          className="w-16 h-16 rounded-full bg-nexus-teal/20 border-2 border-nexus-teal flex items-center justify-center"
                        >
                          <span className="text-2xl">⚡</span>
                        </motion.div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="md:w-1/2 md:pl-12">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: activeDay === index ? 1 : 0.3 }}
                      transition={{ duration: 0.3 }}
                    >
                      <GlassCard className="p-6">
                        <p className="text-slate-gray mb-4 leading-relaxed">
                          {event.description}
                        </p>
                        <div className="space-y-2">
                          <p className="text-sm font-semibold text-nexus-teal mb-2">
                            Nexus Points:
                          </p>
                          <ul className="space-y-1">
                            {event.nexusPoints.map((point, idx) => (
                              <li
                                key={idx}
                                className="text-sm text-slate-gray-dark flex items-start"
                              >
                                <span className="text-nexus-teal mr-2">•</span>
                                {point}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </GlassCard>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

