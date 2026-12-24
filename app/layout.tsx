import type { Metadata } from "next";
import { Jost } from "next/font/google";
import { AuraBackdrop } from "@/components/aura-backdrop";
import { FirstVisitRedirect } from "@/components/first-visit-redirect";
import "./globals.css";

const jost = Jost({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Flexibly — ACT practices",
  description:
    "Interactive ACT-inspired practices: body scan, spotlight feelings, and more. Data stays on your device.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jost.variable} h-full`}>
      <body className="relative flex min-h-full flex-col">
        <AuraBackdrop />
        <FirstVisitRedirect />
        <div className="relative z-0 flex min-h-full flex-1 flex-col">{children}</div>
      </body>
    </html>
  );
}