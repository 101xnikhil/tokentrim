import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TokenTrim — LLM Cost Optimizer",
  description:
    "Compare model pricing, caching, batching, and routing strategies to reduce your LLM API spend.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
