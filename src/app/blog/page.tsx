"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/section";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

const posts = [
  {
    title: "Generative AI Bootcamps: Upskilling Teams for the AI Era",
    excerpt:
      "How structured bootcamps help organizations build internal AI capabilities and identify high-impact use cases.",
    category: "Insights",
    date: "2025",
    slug: "#",
  },
  {
    title: "Responding to RFPs with AI: A New Paradigm",
    excerpt:
      "How AI-powered tools are transforming the RFP response process — from weeks of manual work to minutes of automated precision.",
    category: "Product",
    date: "2025",
    slug: "#",
  },
  {
    title: "Document Processing at Scale: Classification & Extraction",
    excerpt:
      "An overview of how modern AI techniques enable accurate document classification and data extraction across diverse formats.",
    category: "Technology",
    date: "2025",
    slug: "#",
  },
  {
    title: "Beyond Chat: Analyzing Documents with Highlights",
    excerpt:
      "Why document highlighting and source attribution matter for enterprise AI adoption — building trust through transparency.",
    category: "Product",
    date: "2025",
    slug: "#",
  },
  {
    title: "The Case for Vendor-Agnostic AI Platforms",
    excerpt:
      "Why organizations should avoid vendor lock-in and how a platform-agnostic approach delivers better long-term value.",
    category: "Strategy",
    date: "2025",
    slug: "#",
  },
  {
    title: "LLMs, ML, and Symbolic AI: Knowing Which Technique to Use",
    excerpt:
      "Not every problem needs a Large Language Model. Understanding the AI toolbox and choosing the right technique for each task.",
    category: "Technology",
    date: "2025",
    slug: "#",
  },
];

export default function BlogPage() {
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
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Blog
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Insights on Generative AI, business automation, and the
              technology shaping the future of work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-24">
        <Section>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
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
                <Link href={post.slug} className="group block h-full">
                  <Card className="h-full border-border transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                    <CardContent className="flex h-full flex-col p-8">
                      <div className="mb-4 flex items-center justify-between">
                        <Badge
                          variant="secondary"
                          className="text-xs font-medium"
                        >
                          {post.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {post.date}
                        </span>
                      </div>
                      <h3 className="mb-3 text-lg font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                      </p>
                      <div className="mt-6 flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                        Read more
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>
    </>
  );
}
