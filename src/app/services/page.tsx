"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  GraduationCap,
  Lightbulb,
  Route,
  Code2,
  Rocket,
  Users,
} from "lucide-react";

const services = [
  {
    icon: GraduationCap,
    title: "Generative AI Bootcamps",
    description:
      "Intensive workshops that upskill your teams on GenAI fundamentals, practical applications, and responsible AI usage. Explore use cases specific to your industry and business context.",
    highlight: "Most Popular",
  },
  {
    icon: Lightbulb,
    title: "Use Case Identification",
    description:
      "Collaborative sessions to identify and prioritize the highest-impact GenAI use cases for your organization. We map your business processes to AI capabilities.",
  },
  {
    icon: Route,
    title: "Roadmap & Strategy",
    description:
      "Define your GenAI adoption roadmap with clear milestones, resource planning, and success metrics. Align technology investments with business outcomes.",
  },
  {
    icon: Code2,
    title: "Custom Development",
    description:
      "End-to-end development of tailored AI solutions — from proof-of-concept to production deployment — built on our Cube5 Cortex platform.",
  },
  {
    icon: Rocket,
    title: "Pilot Programs",
    description:
      "De-risk your AI investment with focused pilot programs. We help you validate assumptions, measure impact, and build confidence before scaling.",
  },
  {
    icon: Users,
    title: "Ongoing Advisory",
    description:
      "Continuous guidance as you scale your AI capabilities. Our experts help you navigate the evolving AI landscape and optimize your implementations.",
  },
];

const process = [
  {
    step: "01",
    title: "Discover",
    description:
      "We start by understanding your business, challenges, and goals through collaborative workshops.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "We design a tailored solution architecture and roadmap aligned with your objectives.",
  },
  {
    step: "03",
    title: "Develop",
    description:
      "We build and iterate on your solution with continuous feedback and validation.",
  },
  {
    step: "04",
    title: "Deploy",
    description:
      "We deploy to production and provide ongoing support and optimization.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto max-w-4xl px-6 pb-16 pt-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Advisory & Implementation
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              From strategy to
              <br />
              <span className="gradient-text">production deployment</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Comprehensive services guiding your organization through every
              stage of GenAI adoption — from initial exploration to scaled
              implementation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <Section>
          <SectionHeader
            title="What We Offer"
            description="End-to-end services that cover every aspect of your AI journey."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Card className="group h-full border-border transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                  <CardContent className="p-8">
                    <div className="mb-6 flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <service.icon className="h-5 w-5" />
                      </div>
                      {service.highlight && (
                        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                          {service.highlight}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* Process */}
      <section className="bg-muted/30 py-24">
        <Section>
          <SectionHeader
            title="Our Process"
            description="A proven approach to delivering AI solutions that work."
            centered
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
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
                className="text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-foreground text-lg font-bold text-background">
                  {step.step}
                </div>
                <h4 className="mb-2 text-lg font-bold text-foreground">
                  {step.title}
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Let&apos;s start your AI journey
            </h2>
            <p className="mt-4 text-muted-foreground">
              Whether you&apos;re exploring AI for the first time or scaling existing
              capabilities, we&apos;re here to help.
            </p>
            <Button asChild size="lg" className="mt-8 rounded-full px-8">
              <Link href="/contact">
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
