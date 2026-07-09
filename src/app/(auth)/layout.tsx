import type { ReactNode } from "react";

// Centered auth layout — no navbar
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-matte flex flex-col items-center justify-center">
      <div className="w-full max-w-[1440px] mx-auto px-6 flex items-center justify-center py-12">
        {children}
      </div>
    </div>
  );
}
