import type { ReactNode } from "react";
import { CompanyNavbar } from "@/features/company/components/layout/CompanyNavbar";
import { Footer } from "@/components/layout/Footer";

export default function CompanyLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-matte flex flex-col relative">
      <CompanyNavbar />
      <main className="flex-1 pt-[104px] w-full max-w-[1440px] mx-auto px-6 md:px-12 pb-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}
