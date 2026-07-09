"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/features/auth/store/authStore";
import { authService } from "@/features/auth/services/authService";

export function CompanyNavbar() {
  const router = useRouter();
  const clearAuth = useAuthStore(s => s.clearAuth);

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch (e) {
      console.error(e);
    } finally {
      clearAuth();
      router.push("/login");
    }
  };

  return (
    <>
      <nav className="fixed top-0 w-full flex items-center px-10 h-16 bg-matte z-40 border-b border-transparent">
        <Link href="/" className="flex-shrink-0 font-general uppercase tracking-[0.15em] text-sage text-xs hover:text-coral transition-colors">
          CD—PROTOCOL 01
        </Link>
        <div className="flex-grow h-px bg-umber ml-8 mr-6"></div>
        <div className="flex-shrink-0 font-general uppercase tracking-widest text-umber text-[10px] flex items-center gap-4">
          <span>AUTHENTICATED</span>
          <button onClick={handleLogout} className="text-earth hover:text-red-400 transition-colors">LOGOUT</button>
        </div>
      </nav>
      <nav className="fixed top-16 w-full flex justify-center items-center px-10 h-10 bg-matte z-30 border-b border-umber">
        <div className="flex items-center gap-6 font-general text-[11px] uppercase tracking-wider">
          <Link href="/company" className="text-sage hover:text-coral transition-colors">DASHBOARD</Link>
          <div className="w-px h-3 bg-earth"></div>
          <Link href="/company/jobs/create" className="text-sage hover:text-coral transition-colors">NOUVELLE OFFRE</Link>
          <div className="w-px h-3 bg-earth"></div>
          <Link href="/company/applications" className="text-sage hover:text-coral transition-colors">CANDIDATURES</Link>
          <div className="w-px h-3 bg-earth"></div>
          <Link href="/company/messages" className="text-sage hover:text-coral transition-colors">MESSAGES</Link>
          <div className="w-px h-3 bg-earth"></div>
          <Link href="/company/analytics" className="text-sage hover:text-coral transition-colors">ANALYTICS</Link>
          <div className="w-px h-3 bg-earth"></div>
          <Link href="/company/settings" className="text-sage hover:text-coral transition-colors">PARAMÈTRES</Link>
        </div>
      </nav>
    </>
  );
}
