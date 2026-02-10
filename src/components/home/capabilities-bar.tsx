"use client";

import { motion } from "framer-motion";
import { FileText, Search, MessageSquare } from "lucide-react";

const capabilities = [
  { icon: FileText, label: "Document Intelligence" },
  { icon: Search, label: "Semantic Search" },
  { icon: MessageSquare, label: "Conversational AI" },
];

export function CapabilitiesBar() {
  return (
    <div className="border-y border-border bg-muted/30 py-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-12 px-6 lg:gap-24"
      >
        {capabilities.map((cap, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="group flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
          >
            <cap.icon className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-widest">
              {cap.label}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
