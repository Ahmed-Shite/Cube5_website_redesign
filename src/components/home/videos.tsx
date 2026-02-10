"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

const videos = [
  {
    title: "Generative AI Bootcamps",
    description: "Up-skilling teams and exploring use cases.",
  },
  {
    title: "Responding to RFP",
    description: "Auto-generating accurate responses from documents.",
  },
  {
    title: "Document Processing at Scale",
    description: "Classifying and extracting data with AI.",
  },
  {
    title: "Analyzing with Highlights",
    description: "Going beyond chat with precise document highlights.",
  },
];

export function VideoSection() {
  return (
    <section className="bg-foreground py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-background sm:text-4xl">
            Video Highlights
          </h2>
          <p className="mt-4 text-background/60">
            See our solutions in action.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {videos.map((video, i) => (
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
              className="group relative aspect-video cursor-pointer overflow-hidden rounded-2xl border border-background/10 bg-background/5"
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground via-transparent to-transparent" />

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background/10 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-1 h-6 w-6 text-background" />
                </div>
              </div>

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h4 className="font-bold text-background">{video.title}</h4>
                <p className="mt-1 text-xs text-background/60">
                  {video.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
