"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Target, Eye, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Impact-Driven",
    description:
      "We focus on solutions that deliver measurable business impact, not technology for its own sake.",
  },
  {
    icon: Eye,
    title: "Transparent",
    description:
      "We believe in open communication, honest assessments, and clear expectations throughout every engagement.",
  },
  {
    icon: Heart,
    title: "Client-First",
    description:
      "Your success is our success. We build lasting partnerships based on trust, quality, and shared goals.",
  },
];

const leadership = [
  {
    name: "Greger Ottosson, PhD",
    role: "CEO",
    image: "/team/greger-ottosson.png",
    scale: "scale-150",
    bio: "Entrepreneurial product leader focused on technology-driven innovation. Built high-performing teams across Europe and the US implementing AI enterprise solutions. Previously served as Chief Product Officer for AI in private markets, led AI strategy at IBM Digital Business Automation. Holds PhD in Computer Science from Uppsala University.",
  },
  {
    name: "Matthieu Schmit",
    role: "Head of Services",
    image: "/team/matthieu-schmit.png",
    scale: "scale-150",
    bio: "Business leader with 30+ years in system integration and business process automation. Former VP and Head of Consulting at Lyance. Expertise spans customer relationship management, project management, and risk management across cloud and AI solutions.",
  },
  {
    name: "Jean-Baptiste Noree",
    role: "Head of Sales",
    image: "/team/jean-baptiste-noree.png",
    scale: "scale-150",
    bio: "Master\u2019s degree in Business and Project Management. Started career as pre-sales consultant at Cartesis (now SAP). Later served as Managing Director at high-tech recruitment consultancy. Acts as Voice of Customer, leveraging enterprise software industry expertise.",
  },
  {
    name: "Pekka Hedqvist",
    role: "Head of Business Development",
    image: "/team/pekka-hedqvist.png",
    scale: "scale-150",
    bio: "Technology leader with expertise in product, engineering, and business management. Built teams and products globally. Expert in public cloud architecture and AI solutions. Previously held roles at Skype, Microsoft, and Spotify; founded multiple startups. MSc Computer Science from Uppsala University.",
  },
  {
    name: "Jean-Baptiste Renault, PhD",
    role: "Head of AI Engineering",
    image: "/team/jean-baptiste-renault.png",
    scale: "scale-150",
    bio: "Master\u2019s in Applied Physics from \u00c9cole Normale Sup\u00e9rieure Paris-Saclay; PhD in Biomechanics from Aix-Marseille Universit\u00e9. Senior Data Scientist Consultant focusing on machine learning and Explainable AI. Former VP Data Science leading data science teams and defining AI strategy.",
  },
];

const advisors = [
  {
    name: "Sergei Rybalko, PhD",
    role: "Technical Advisor",
    image: "/team/sergei-rybalko.png",
    bio: "Leading expert in complexity science and advanced computing. Lead Data Scientist at SAP Labs France. Previously Chief Scientist at startup developing NLP, semantic technologies, and knowledge graphs. Research background includes neuromorphic computing and nonlinear systems.",
  },
  {
    name: "Denis Bayada, PhD",
    role: "Technical Advisor",
    image: "/team/denis-bayada.png",
    bio: "Computer scientist specializing in chemistry, biology, and technology. 20+ years in intellectual property for biological sequences. Expert in sequence alignments. Focuses on AI applications in intellectual property and document analysis.",
  },
  {
    name: "Pierre Feillet",
    role: "Technical Advisor",
    image: "/team/pierre-feillet.png",
    bio: "IBM Chief Architect specializing in Automation Decisioning Technology. Integrates symbolic reasoning, machine learning, and Generative AI. Led cloud transformation initiatives and collaborated with academic institutions including Paris-Saclay and Paris-Sorbonne Universities.",
  },
  {
    name: "Etienne Toussaint, PhD",
    role: "Technical Advisor",
    image: "/team/etienne-toussaint.png",
    bio: "PhD in Data Science from University of Edinburgh, specializing in formal methods for incomplete databases. Postdoctoral research in Knowledge Graphs and LLMs. Former Senior AI Researcher applying transformers and LLMs to private equity investment processes.",
  },
  {
    name: "Amine Majdoubi",
    role: "Technical Advisor",
    image: "/team/amine-majdoubi.png",
    bio: "Technology leader with 8+ years software engineering and 6 years data science. Former CTO managing R&D and technology strategy. Holds Azure Solutions Architect Expert and Databricks Data Engineer Associate certifications; Master\u2019s in Data Science from \u00c9cole Polytechnique.",
  },
  {
    name: "Martin K\u00f6rling, PhD",
    role: "Technical Advisor",
    image: null,
    bio: "Technology leader experienced in software and AI/ML platforms. Recent VP Cloud Strategy at startup evroc. Led Ericsson\u2019s AI/ML platform for radio and core networks. Worked in Silicon Valley developing container cloud software. PhD in theoretical physics from KTH, Sweden.",
  },
];

export default function CompanyPage() {
  return (
    <>
      {/* Hero */}
      <section
        id="vision"
        className="relative overflow-hidden border-b border-border"
      >
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto max-w-4xl px-6 pb-16 pt-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              About Cube5 AI
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Bridging the gap between
              <br />
              <span className="gradient-text">AI and business</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              We combine deep technical expertise in AI with years of experience
              in business process optimization. Our mission is to make Generative
              AI accessible, practical, and impactful for every organization.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24">
        <Section>
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Our Vision
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                We envision a world where every organization can harness the
                power of Generative AI to automate complex processes, make
                better decisions, and unlock new possibilities — without being
                constrained by vendor lock-in or technical barriers.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Cube5 AI was founded on the belief that the most powerful AI
                solutions come from combining cutting-edge technology with deep
                domain expertise. We don&apos;t just build AI — we build AI that
                understands your business.
              </p>
            </motion.div>
          </div>
        </Section>
      </section>

      {/* Values */}
      <section className="bg-muted/30 py-24">
        <Section>
          <SectionHeader
            title="Our Values"
            description="The principles that guide everything we do."
            centered
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value, i) => (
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
                <Card className="h-full border-border text-center">
                  <CardContent className="p-8">
                    <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <value.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* Leadership Team */}
      <section id="team" className="py-24">
        <Section>
          <SectionHeader
            title="Leadership"
            description="The people driving Cube5 AI forward."
            centered
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {leadership.map((person, i) => (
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
                    <div className="mb-6 flex items-center gap-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-muted">
                        <Image
                          src={person.image}
                          alt={person.name}
                          fill
                          className={`object-cover ${person.scale}`}
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground">
                          {person.name}
                        </h3>
                        <p className="text-sm font-medium text-primary">
                          {person.role}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {person.bio}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* Technical Advisors */}
      <section className="bg-muted/30 py-24">
        <Section>
          <SectionHeader
            title="Technical Advisors"
            description="World-class experts guiding our technical direction."
            centered
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {advisors.map((person, i) => (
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
                    <div className="mb-6 flex items-center gap-4">
                      {person.image ? (
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-muted">
                          <Image
                            src={person.image}
                            alt={person.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-foreground text-lg font-bold text-background">
                          {person.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                        </div>
                      )}
                      <div>
                        <h3 className="font-bold text-foreground">
                          {person.name}
                        </h3>
                        <p className="text-sm font-medium text-primary">
                          {person.role}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {person.bio}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* Careers */}
      <section id="careers" className="bg-foreground py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-background">
              Join Our Team
            </h2>
            <p className="mt-4 text-background/60">
              We&apos;re always looking for talented people who are passionate about
              AI and business transformation.
            </p>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="mt-8 rounded-full px-8"
            >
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
