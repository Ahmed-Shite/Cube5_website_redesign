"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Menu,
  ChevronDown,
  FileText,
  ClipboardCheck,
  Database,
  Cpu,
  Search,
  MessageSquare,
  Layers,
} from "lucide-react";

const solutions = [
  {
    name: "Cube5 RFP",
    href: "/solutions#rfp",
    description: "AI-powered RFP response automation",
    icon: FileText,
  },
  {
    name: "Cube5 Procurement",
    href: "/solutions#procurement",
    description: "Smart procurement requirement generation",
    icon: ClipboardCheck,
  },
  {
    name: "Cube5 Extract",
    href: "/solutions#extract",
    description: "Intelligent document data extraction",
    icon: Database,
  },
];

const capabilities = [
  {
    name: "Cube5 Cortex Platform",
    href: "/capabilities#cortex",
    description: "Our vendor-agnostic AI platform",
    icon: Layers,
  },
  {
    name: "Document Intelligence",
    href: "/capabilities#document-intelligence",
    description: "Process and understand documents at scale",
    icon: Cpu,
  },
  {
    name: "Semantic Search",
    href: "/capabilities#semantic-search",
    description: "Find meaning, not just keywords",
    icon: Search,
  },
  {
    name: "Conversational AI",
    href: "/capabilities#conversational-ai",
    description: "Natural language interfaces for your data",
    icon: MessageSquare,
  },
];

export function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.svg"
              alt="cube5.ai"
              width={120}
              height={54}
              className="h-9 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Home
            </Link>

            {/* Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("solutions")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                Solutions
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {openDropdown === "solutions" && (
                <div className="absolute left-0 top-full w-72 rounded-xl border border-border bg-popover p-2 shadow-lg animate-in fade-in slide-in-from-top-1">
                  {solutions.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-accent"
                    >
                      <item.icon className="mt-0.5 h-4 w-4 text-primary" />
                      <div>
                        <div className="text-sm font-medium text-foreground">
                          {item.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {item.description}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Capabilities Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("capabilities")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                Capabilities
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {openDropdown === "capabilities" && (
                <div className="absolute left-0 top-full w-72 rounded-xl border border-border bg-popover p-2 shadow-lg animate-in fade-in slide-in-from-top-1">
                  {capabilities.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-accent"
                    >
                      <item.icon className="mt-0.5 h-4 w-4 text-primary" />
                      <div>
                        <div className="text-sm font-medium text-foreground">
                          {item.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {item.description}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/services"
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Services
            </Link>
            <Link
              href="/blog"
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Blog
            </Link>
            <Link
              href="/company"
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Company
            </Link>
          </nav>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <Link
            href="#"
            className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:block"
          >
            Log in
          </Link>
          <Button asChild className="rounded-full px-5">
            <Link href="/contact">Book Demo</Link>
          </Button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <nav className="mt-8 flex flex-col gap-1">
                <Link
                  href="/"
                  className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
                >
                  Home
                </Link>
                <div className="my-3 border-t border-border" />
                <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Solutions
                </p>
                {solutions.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-accent"
                  >
                    <item.icon className="h-4 w-4 text-primary" />
                    {item.name}
                  </Link>
                ))}
                <div className="my-3 border-t border-border" />
                <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Capabilities
                </p>
                {capabilities.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-accent"
                  >
                    <item.icon className="h-4 w-4 text-primary" />
                    {item.name}
                  </Link>
                ))}
                <div className="my-3 border-t border-border" />
                <Link
                  href="/services"
                  className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
                >
                  Services
                </Link>
                <Link
                  href="/blog"
                  className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
                >
                  Blog
                </Link>
                <Link
                  href="/company"
                  className="rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
                >
                  Company
                </Link>
                <div className="my-3 border-t border-border" />
                <Link
                  href="#"
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent"
                >
                  Log in
                </Link>
                <Button asChild className="mt-2 rounded-full">
                  <Link href="/contact">Book Demo</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
