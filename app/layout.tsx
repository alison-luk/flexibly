import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { FirstVisitRedirect } from "@/components/first-visit-redirect";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Flexibly — ACT practices",
  description:
    "Interactive ACT-inspired practices: body scan, spotlight feelings, and more. Data stays on your device.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <FirstVisitRedirect />
        {children}
      </body>
    </html>
  );
}
