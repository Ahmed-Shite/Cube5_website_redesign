import Link from "next/link";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  Solutions: [
    { name: "Cube5 RFP", href: "/solutions#rfp" },
    { name: "Cube5 Procurement", href: "/solutions#procurement" },
    { name: "Cube5 Extract", href: "/solutions#extract" },
  ],
  Capabilities: [
    { name: "Cube5 Cortex Platform", href: "/capabilities#cortex" },
    { name: "Document Intelligence", href: "/capabilities#document-intelligence" },
    { name: "Semantic Search", href: "/capabilities#semantic-search" },
    { name: "Conversational AI", href: "/capabilities#conversational-ai" },
  ],
  Company: [
    { name: "Team", href: "/company#team" },
    { name: "Our Vision", href: "/company#vision" },
    { name: "Careers", href: "/company#careers" },
    { name: "Privacy Policy", href: "/company#privacy" },
    { name: "Code of Conduct", href: "/company#code-of-conduct" },
  ],
  Resources: [
    { name: "Blog", href: "/blog" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-12 md:grid-cols-3 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.svg"
                alt="cube5.ai"
                width={100}
                height={45}
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Leveraging Generative AI to automate and enhance business
              processes without vendor lock-in.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h6 className="mb-4 text-xs font-semibold uppercase tracking-widest text-foreground">
                {category}
              </h6>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Cube5 AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-xs text-muted-foreground transition-colors hover:text-primary"
              aria-label="LinkedIn"
            >
              LinkedIn
            </Link>
            <Link
              href="/company#privacy"
              className="text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              Privacy
            </Link>
            <Link
              href="/company#code-of-conduct"
              className="text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              Code of Conduct
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
