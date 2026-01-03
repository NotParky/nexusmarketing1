"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/GlassCard";

interface Feature {
  name: string;
  base: string | boolean;
  plus: string | boolean;
  pro: string | boolean;
  ultra: string | boolean;
  max: string | boolean;
}

const features: Feature[] = [
  {
    name: "Uploads per Month",
    base: "10",
    plus: "25",
    pro: "Unlimited",
    ultra: "Unlimited",
    max: "Unlimited",
  },
  {
    name: "Diagnostics",
    base: "Basic",
    plus: "Advanced",
    pro: "Full Engine",
    ultra: "Full Engine",
    max: "Full Engine +",
  },
  {
    name: "Knowledge Graph",
    base: false,
    plus: false,
    pro: true,
    ultra: true,
    max: true,
  },
  {
    name: "Mirror Exams",
    base: false,
    plus: false,
    pro: true,
    ultra: true,
    max: true,
  },
  {
    name: "AI Study Guides",
    base: "Standard",
    plus: true,
    pro: true,
    ultra: true,
    max: true,
  },
  {
    name: "Progress Analytics",
    base: false,
    plus: true,
    pro: true,
    ultra: "Advanced",
    max: "Advanced",
  },
  {
    name: "Support",
    base: "Email",
    plus: "Priority",
    pro: "24/7",
    ultra: "24/7 + Manager",
    max: "Dedicated Team",
  },
  {
    name: "Custom Integrations",
    base: false,
    plus: false,
    pro: false,
    ultra: false,
    max: true,
  },
];

export function ComparisonTable() {
  const tiers = ["Base", "Plus", "Pro", "Ultra", "Max"];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-nexus-teal/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Feature Comparison
          </h2>
          <p className="text-slate-gray text-lg">
            Compare features across all plans
          </p>
        </motion.div>

        <div className="overflow-x-auto">
          <GlassCard className="p-6 md:p-8 min-w-[600px] md:min-w-0">
            <div className="w-full">
              {/* Header */}
              <div className="grid grid-cols-6 gap-4 pb-4 border-b border-white/10 mb-4">
                <div className="font-heading font-bold text-base md:text-lg">Feature</div>
                {tiers.map((tier) => (
                  <div
                    key={tier}
                    className={`text-center font-heading font-bold text-sm md:text-base ${
                      tier === "Pro" ? "text-nexus-teal" : ""
                    }`}
                  >
                    {tier}
                  </div>
                ))}
              </div>

            {/* Rows */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="grid grid-cols-6 gap-4 py-3 border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <div className="font-medium text-slate-gray">{feature.name}</div>
                  <div className="text-center text-sm">
                    {typeof feature.base === "boolean" ? (
                      feature.base ? (
                        <span className="text-nexus-teal">✓</span>
                      ) : (
                        <span className="text-slate-gray-dark">—</span>
                      )
                    ) : (
                      <span className="text-slate-gray">{feature.base}</span>
                    )}
                  </div>
                  <div className="text-center text-sm">
                    {typeof feature.plus === "boolean" ? (
                      feature.plus ? (
                        <span className="text-nexus-teal">✓</span>
                      ) : (
                        <span className="text-slate-gray-dark">—</span>
                      )
                    ) : (
                      <span className="text-slate-gray">{feature.plus}</span>
                    )}
                  </div>
                  <div className="text-center text-sm text-nexus-teal font-semibold">
                    {typeof feature.pro === "boolean" ? (
                      feature.pro ? (
                        <span>✓</span>
                      ) : (
                        <span className="text-slate-gray-dark">—</span>
                      )
                    ) : (
                      <span>{feature.pro}</span>
                    )}
                  </div>
                  <div className="text-center text-sm">
                    {typeof feature.ultra === "boolean" ? (
                      feature.ultra ? (
                        <span className="text-nexus-teal">✓</span>
                      ) : (
                        <span className="text-slate-gray-dark">—</span>
                      )
                    ) : (
                      <span className="text-slate-gray">{feature.ultra}</span>
                    )}
                  </div>
                  <div className="text-center text-sm">
                    {typeof feature.max === "boolean" ? (
                      feature.max ? (
                        <span className="text-nexus-teal">✓</span>
                      ) : (
                        <span className="text-slate-gray-dark">—</span>
                      )
                    ) : (
                      <span className="text-slate-gray">{feature.max}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </GlassCard>
        </div>
      </div>
    </section>
  );
}

