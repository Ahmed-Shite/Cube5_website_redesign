"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  FileText,
  ClipboardCheck,
  Database,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const solutions = [
  {
    id: "rfp",
    icon: FileText,
    title: "Cube5 RFP",
    tagline: "Respond to RFPs in minutes, not weeks.",
    description:
      "Upload your RFP and let Cube5 RFP handle the rest: our AI instantly extracts key details, flags gaps, converts requirements into actionable tickets, and auto-generates accurate responses.",
    features: [
      "Automatic key detail extraction from RFP documents",
      "Gap analysis and flagging of missing requirements",
      "Conversion of requirements into actionable tickets",
      "AI-generated accurate responses based on your knowledge base",
      "Document highlight and source referencing",
    ],
  },
  {
    id: "procurement",
    icon: ClipboardCheck,
    title: "Cube5 Procurement",
    tagline: "Smarter procurement from the very first question.",
    description:
      "Generate precise requirements and questions based on past tenders, industry benchmarks and regulations. Preempt issues and reduce risk by designing your scoring framework before go live.",
    features: [
      "Requirement generation from past tenders and benchmarks",
      "Regulatory compliance checking",
      "Scoring framework design and optimization",
      "Risk preemption and issue identification",
      "Fair and transparent vendor evaluation",
    ],
  },
  {
    id: "extract",
    icon: Database,
    title: "Cube5 Extract",
    tagline: "Turn unstructured documents into structured insights.",
    description:
      "Extract, normalize and export numerical insights from documents for business enablement. Leveraging proprietary algorithms to accurately identify data points from diverse inputs.",
    features: [
      "Numerical insight extraction from diverse document types",
      "Data normalization and standardization",
      "Export to structured formats (CSV, JSON, APIs)",
      "Proprietary algorithms for high accuracy",
      "Batch processing for large document sets",
    ],
  },
];

export default function SolutionsPage() {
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
              Built on Cube5 Cortex
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Solutions that transform
              <br />
              <span className="gradient-text">how you work</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Purpose-built AI applications that automate specific business
              functions, powered by our vendor-agnostic Cube5 Cortex platform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solution Details */}
      {solutions.map((solution, i) => (
        <section
          key={solution.id}
          id={solution.id}
          className={`py-24 ${i % 2 === 1 ? "bg-muted/30" : ""}`}
        >
          <Section>
            <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={i % 2 === 1 ? "lg:order-2" : ""}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-foreground text-background">
                  <solution.icon className="h-5 w-5" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground">
                  {solution.title}
                </h2>
                <p className="mt-2 text-lg font-medium text-primary">
                  {solution.tagline}
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {solution.description}
                </p>
                <Button asChild className="mt-8 rounded-full px-6">
                  <Link href="/contact">
                    Request a Demo
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={i % 2 === 1 ? "lg:order-1" : ""}
              >
                <Card className="border-border">
                  <CardContent className="p-8">
                    <h4 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      Key Features
                    </h4>
                    <ul className="space-y-4">
                      {solution.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span className="text-sm text-foreground">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </Section>
        </section>
      ))}

      {/* Bottom CTA */}
      <section className="border-t border-border py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Not sure which solution fits?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Let&apos;s discuss your use case and find the right approach together.
            </p>
            <Button asChild size="lg" className="mt-8 rounded-full px-8">
              <Link href="/contact">
                Talk to Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
