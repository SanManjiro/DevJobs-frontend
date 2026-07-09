import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DeveloperSidebar } from "@/features/developer/components/layout/DeveloperSidebar";

export default function DeveloperLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-matte flex flex-col relative">
      <Navbar />
      <div className="flex flex-1 w-full max-w-[1440px] mx-auto">
        <DeveloperSidebar />
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}
