import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Learn Agentic AI — A Hands-On Roadmap",
  description:
    "An interactive, opinionated roadmap for learning to build agentic AI — from LLM foundations to production agents. Track your progress as you go.",
  keywords: [
    "agentic AI",
    "AI agents",
    "LLM",
    "learn AI",
    "RAG",
    "MCP",
    "agent loop",
  ],
  openGraph: {
    title: "Learn Agentic AI — A Hands-On Roadmap",
    description:
      "From LLM foundations to production agents. An interactive roadmap with progress tracking.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
