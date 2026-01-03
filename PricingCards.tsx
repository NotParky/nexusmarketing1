"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/GlassCard";
import { Button } from "./ui/Button";

interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    name: "Base",
    price: "$29",
    description: "Essential features for individual students",
    features: [
      "10 uploads per month",
      "Basic diagnostics",
      "Standard study guides",
      "Email support",
    ],
  },
  {
    name: "Plus",
    price: "$59",
    description: "Enhanced features for serious students",
    features: [
      "25 uploads per month",
      "Advanced diagnostics",
      "AI study guides",
      "Priority support",
      "Progress analytics",
    ],
  },
  {
    name: "Pro",
    price: "$99",
    description: "Complete toolkit for exam preparation",
    features: [
      "Unlimited uploads",
      "Full diagnostic engine",
      "Mirror exams included",
      "Knowledge graph access",
      "24/7 support",
      "Custom study plans",
    ],
    highlighted: true,
  },
  {
    name: "Ultra",
    price: "$149",
    description: "Advanced features for top performers",
    features: [
      "Everything in Pro",
      "Priority processing",
      "Advanced analytics",
      "Multi-exam support",
      "Dedicated account manager",
      "Early access to features",
    ],
  },
  {
    name: "Max",
    price: "Custom",
    description: "Enterprise solution for institutions",
    features: [
      "Everything in Ultra",
      "Campus-wide licensing",
      "Administrative dashboard",
      "Custom integrations",
      "Training & onboarding",
      "Dedicated support team",
    ],
  },
];

export function PricingCards() {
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
            Pricing & Plans
          </h2>
          <p className="text-slate-gray text-lg max-w-2xl mx-auto">
            Choose the plan that fits your preparation needs. All plans include
            our core diagnostic technology.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${tier.highlighted ? "lg:col-span-1" : ""} ${
                tier.highlighted ? "lg:scale-105" : ""
              } transition-transform duration-300`}
            >
              <GlassCard
                className={`h-full flex flex-col p-6 ${
                  tier.highlighted
                    ? "border-nexus-teal/50 bg-nexus-teal/10"
                    : "hover:bg-white/15"
                } transition-all duration-300`}
              >
                <div className="flex-grow">
                  <h3 className="text-2xl font-heading font-bold mb-2">
                    {tier.name}
                  </h3>
                  <div className="mb-4">
                    <span className="text-4xl font-heading font-bold text-nexus-teal">
                      {tier.price}
                    </span>
                    {tier.price !== "Custom" && (
                      <span className="text-slate-gray text-sm">/month</span>
                    )}
                  </div>
                  <p className="text-slate-gray text-sm mb-6">
                    {tier.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-slate-gray-dark flex items-start">
                        <span className="text-nexus-teal mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button
                  variant={tier.highlighted ? "primary" : "outline"}
                  className="w-full"
                  size="sm"
                >
                  {tier.price === "Custom" ? "Contact Sales" : "Get Started"}
                </Button>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

