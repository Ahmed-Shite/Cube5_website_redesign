"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Layers,
  FileText,
  Search,
  MessageSquare,
  ArrowRight,
  Cpu,
  Cloud,
  Lock,
  Zap,
  GitBranch,
  Globe,
} from "lucide-react";

const platformFeatures = [
  {
    icon: Cpu,
    title: "Multi-Model Orchestration",
    description:
      "Seamlessly integrate and orchestrate multiple AI models — LLMs, classic ML, and symbolic AI — choosing the right technique for each task.",
  },
  {
    icon: Cloud,
    title: "Cloud Agnostic",
    description:
      "Deploy on any cloud provider or on-premise infrastructure. No vendor lock-in, full flexibility.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description:
      "Built with enterprise-grade security, data governance, and compliance requirements at its core.",
  },
  {
    icon: Zap,
    title: "High Performance",
    description:
      "Optimized pipelines for processing large document volumes with minimal latency and maximum accuracy.",
  },
  {
    icon: GitBranch,
    title: "Modular Architecture",
    description:
      "Plug-and-play components that can be configured and extended to meet your specific business needs.",
  },
  {
    icon: Globe,
    title: "API-First Design",
    description:
      "RESTful APIs and webhooks for seamless integration with your existing systems and workflows.",
  },
];

const capabilities = [
  {
    id: "document-intelligence",
    icon: FileText,
    title: "Document Intelligence",
    description:
      "Process, understand, and extract insights from documents at scale. Our document intelligence capabilities go beyond simple OCR — we understand context, structure, and meaning.",
    details: [
      "Multi-format support (PDF, Word, Excel, images, scans)",
      "Intelligent classification and routing",
      "Key information extraction with source highlighting",
      "Cross-document analysis and comparison",
    ],
  },
  {
    id: "semantic-search",
    icon: Search,
    title: "Semantic Search",
    description:
      "Find meaning, not just keywords. Our semantic search understands the intent behind queries and returns contextually relevant results from your document corpus.",
    details: [
      "Natural language query understanding",
      "Context-aware result ranking",
      "Multi-language support",
      "Real-time indexing and retrieval",
    ],
  },
  {
    id: "conversational-ai",
    icon: MessageSquare,
    title: "Conversational AI",
    description:
      "Natural language interfaces for interacting with your data and documents. Ask questions in plain language and get accurate, sourced answers.",
    details: [
      "Context-aware conversation management",
      "Source attribution and citation",
      "Multi-turn dialogue with memory",
      "Integration with existing chat platforms",
    ],
  },
];

export default function CapabilitiesPage() {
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
              Platform & Capabilities
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              The technology behind
              <br />
              <span className="gradient-text">intelligent automation</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Our Cube5 Cortex platform curates and integrates the best-of-the-best
              tools and models, working seamlessly in your preferred environment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Cortex Platform */}
      <section id="cortex" className="py-24">
        <Section>
          <SectionHeader
            eyebrow="Cube5 Cortex"
            title="Vendor-Independent AI Platform"
            description="A modular, extensible platform that integrates the best AI tools and models without locking you into a single vendor."
            centered
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {platformFeatures.map((feature, i) => (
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
                <Card className="h-full border-border transition-colors hover:border-primary/30">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <h3 className="mb-2 font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* Capabilities */}
      {capabilities.map((cap, i) => (
        <section
          key={cap.id}
          id={cap.id}
          className={`py-24 ${i % 2 === 0 ? "bg-muted/30" : ""}`}
        >
          <Section>
            <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <cap.icon className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground">
                  {cap.title}
                </h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {cap.description}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <ul className="space-y-4">
                  {cap.details.map((detail, j) => (
                    <li
                      key={j}
                      className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:border-primary/30"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                        {String(j + 1).padStart(2, "0")}
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </Section>
        </section>
      ))}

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
              See the platform in action
            </h2>
            <p className="mt-4 text-muted-foreground">
              Schedule a technical walkthrough with our team.
            </p>
            <Button asChild size="lg" className="mt-8 rounded-full px-8">
              <Link href="/contact">
                Request Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
