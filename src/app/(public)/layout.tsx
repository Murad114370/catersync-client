import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import { Suspense } from "react";
import { Footer } from "@/components/shared/Footer";
import { Navbar } from "@/components/shared/Navbar";
import { Assistant } from "@/features/chat/Assistant";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense
        fallback={
          <div className="h-18 animate-pulse border-b border-accent/20 bg-primary/10" />
        }
      >
        <Navbar />
      </Suspense>
      <main className="min-h-screen bg-background text-foreground">{children}</main>
      <Footer />
      <Assistant/>
    </>
  );
}