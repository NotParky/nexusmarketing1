"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./ui/GlassCard";
import { Button } from "./ui/Button";

export function InstitutionalCTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Institutional Licensing
            </h2>
            <p className="text-slate-gray text-lg mb-8 max-w-2xl mx-auto">
              Perfect for All-Boys Schools, Campus-wide implementations, and
              educational institutions seeking comprehensive study preparation
              solutions for their students.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 text-left">
              <div>
                <h3 className="font-heading font-semibold text-nexus-teal mb-3">
                  All-Boys Schools
                </h3>
                <ul className="space-y-2 text-slate-gray text-sm">
                  <li className="flex items-start">
                    <span className="text-nexus-teal mr-2">•</span>
                    Campus-wide access for all students
                  </li>
                  <li className="flex items-start">
                    <span className="text-nexus-teal mr-2">•</span>
                    Administrative dashboard and analytics
                  </li>
                  <li className="flex items-start">
                    <span className="text-nexus-teal mr-2">•</span>
                    Custom branding and integration options
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-heading font-semibold text-nexus-teal mb-3">
                  Campus-wide Licensing
                </h3>
                <ul className="space-y-2 text-slate-gray text-sm">
                  <li className="flex items-start">
                    <span className="text-nexus-teal mr-2">•</span>
                    Unlimited user access
                  </li>
                  <li className="flex items-start">
                    <span className="text-nexus-teal mr-2">•</span>
                    Dedicated support and training
                  </li>
                  <li className="flex items-start">
                    <span className="text-nexus-teal mr-2">•</span>
                    Volume pricing and flexible terms
                  </li>
                </ul>
              </div>
            </div>
            <Button variant="primary" size="lg">
              Contact Sales Team
            </Button>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

