"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/section";

const reasons = [
  {
    number: "01",
    title: "Deep Technical Expertise",
    description:
      "We bring deep technical expertise in AI, particularly in Generative AI and Large Language Models (LLMs), but also in classic Machine Learning and Symbolic AI. We know what technique to use when.",
  },
  {
    number: "02",
    title: "Vendor Independent Platform",
    description:
      "We curate and integrate the best-of-the-best tools and models in our Cube5 Cortex platform, working seamlessly in your preferred environment without lock-in.",
  },
  {
    number: "03",
    title: "Business Automation Experience",
    description:
      "We don't just bring technical AI knowledge; we combine it with years of experience in optimizing business operations, process management, and decision-making systems.",
  },
];

export function WhySection() {
  return (
    <Section className="py-24">
      <SectionHeader title="Why Cube5 AI?" centered />

      <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
        {reasons.map((reason, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <h4 className="mb-4 flex items-center gap-2 text-lg font-bold text-foreground">
              <span className="text-primary">{reason.number}.</span>
              {reason.title}
            </h4>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {reason.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
