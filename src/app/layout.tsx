import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const heading = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "CaterSync | Catering Service Management Platform",
  description:
    "Explore catering packages, customize menus, track event progress, and pay after service completion.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="min-h-screen bg-white font-sans text-[#1B2E40] antialiased">
        {children}
        <Toaster richColors position="top-center" duration={3500} />
      </body>
    </html>
  );
}