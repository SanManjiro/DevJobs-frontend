"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { usePathname, useRouter } from "next/navigation";
import { useUser, useAuthStore } from "@/features/auth/store/authStore";
import { authService } from "@/features/auth/services/authService";

const navItems = [
  { href: "/developer", icon: "lucide:layout-dashboard", label: "Dashboard", exact: true },
  { href: "/developer/applications", icon: "lucide:briefcase", label: "Mes Candidatures", exact: false },
  { href: "/developer/saved-jobs", icon: "lucide:bookmark", label: "Offres Sauvegardées", exact: false },
  { href: "/developer/profile", icon: "lucide:user-circle", label: "Mon Profil", exact: false },
  { href: "/developer/settings", icon: "lucide:settings", label: "Paramètres", exact: false },
];

export function DeveloperSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const user = useUser();
  const clearAuth = useAuthStore(s => s.clearAuth);

  const isActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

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
    <aside className="w-[260px] hidden md:flex flex-col border-r border-umber h-[calc(100vh-89px)] sticky top-[89px] bg-matte z-30 overflow-y-auto">
      <div className="p-6">
        {/* User Info */}
        <div className="flex items-center gap-3 mb-8 pb-6 border-b border-umber">
          <div className="w-9 h-9 border border-earth rounded-[4px] bg-[#111111] flex items-center justify-center flex-shrink-0">
            <Icon icon="lucide:user" className="text-beige text-base" />
          </div>
          <div className="min-w-0">
            <p className="text-beige text-sm font-medium truncate">{user?.name || "Développeur"}</p>
            <p className="text-earth text-[10px] uppercase tracking-widest">Developer</p>
          </div>
        </div>

        {/* Nav Items */}
        <ul className="space-y-1">
          {navItems.map((item) => {
            const active = isActive(item.href, item.exact);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 text-sm border-l-2 pl-3 py-2 rounded-r-[4px] transition-colors ${
                    active
                      ? "text-beige border-coral bg-umber/20 font-medium"
                      : "text-sage border-transparent hover:text-beige hover:border-earth font-normal"
                  }`}
                >
                  <Icon icon={item.icon} className="text-lg flex-shrink-0" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Bottom: Sign out */}
        <div className="mt-8 pt-6 border-t border-umber">
          <button onClick={handleLogout} className="flex items-center gap-3 text-sm text-earth hover:text-red-400 transition-colors pl-3 py-2 w-full">
            <Icon icon="lucide:log-out" className="text-lg" />
            Déconnexion
          </button>
        </div>
      </div>
    </aside>
  );
}
