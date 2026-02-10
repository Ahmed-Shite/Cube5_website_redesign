import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "cube5.ai - Tailored AI Solutions for Business Automation",
  description:
    "At Cube5 AI, we leverage Generative AI to automate and enhance business processes. Comprehensive advisory and implementation services guiding your organization through GenAI adoption.",
  keywords: [
    "AI",
    "Generative AI",
    "Business Automation",
    "LLM",
    "Document Intelligence",
    "RFP",
    "Procurement",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
