"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Shield, Wrench } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Unique Expertise.",
    description:
      "Combining Large Language Models with long experience of Business Automation.",
  },
  {
    icon: Shield,
    title: "Vendor Agnostic.",
    description:
      "Tool- and cloud-agnostic approach delivered without vendor lock-in.",
  },
  {
    icon: Wrench,
    title: "Custom Built.",
    description:
      "Proof-of-concepts, pilots, and solutions tailored to your specific needs.",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 grid-bg opacity-50" />

      {/* Gradient orb */}
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
        <div className="h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 pb-20 pt-24 text-center lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            Advancing GenAI Adoption
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-7xl"
        >
          Tailored AI Solutions for{" "}
          <br className="hidden sm:block" />
          <span className="gradient-text">Business Automation</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mt-8 max-w-3xl text-lg font-light leading-relaxed text-muted-foreground sm:text-xl"
        >
          At Cube5 AI, we leverage Generative AI to automate and enhance
          business processes. We offer comprehensive advisory and implementation
          services, guiding your organization through GenAI adoption.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button asChild size="lg" className="rounded-full px-8">
            <Link href="/contact">
              Book a Demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full px-8"
          >
            <Link href="/solutions">Explore Solutions</Link>
          </Button>
        </motion.div>

        {/* Feature highlights row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-20 grid grid-cols-1 gap-8 border-t border-border pt-12 text-left md:grid-cols-3"
        >
          {features.map((feature, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <feature.icon className="h-4 w-4" />
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">
                  {feature.title}
                </span>{" "}
                {feature.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
