"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/section";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, ClipboardCheck, Database, ArrowUpRight } from "lucide-react";

const solutions = [
  {
    icon: FileText,
    title: "Cube5 RFP",
    description:
      "Upload your RFP and let Cube5 RFP handle the rest: our AI instantly extracts key details, flags gaps, converts requirements into actionable tickets, and auto-generates accurate responses.",
    href: "/solutions#rfp",
  },
  {
    icon: ClipboardCheck,
    title: "Cube5 Procurement",
    description:
      "Generate precise requirements and questions based on past tenders, industry benchmarks and regulations. Preempt issues and reduce risk by designing your scoring framework before go live.",
    href: "/solutions#procurement",
  },
  {
    icon: Database,
    title: "Cube5 Extract",
    description:
      "Extract, normalize and export numerical insights from documents for business enablement. Leveraging proprietary algorithms to accurately identify data points from diverse inputs.",
    href: "/solutions#extract",
  },
];

export function SolutionsSection() {
  return (
    <Section className="py-24">
      <SectionHeader
        title="Our Solutions"
        description="Transforming specific business functions with the Cube5 Cortex platform."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {solutions.map((solution, i) => (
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
            <Link href={solution.href} className="group block h-full">
              <Card className="h-full border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
                <CardContent className="p-8">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-foreground text-background shadow-lg">
                    <solution.icon className="h-5 w-5" />
                  </div>
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-bold text-foreground">
                      {solution.title}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:text-primary" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {solution.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
