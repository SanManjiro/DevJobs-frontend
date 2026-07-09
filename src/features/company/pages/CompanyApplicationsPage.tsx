import Link from "next/link";
import { Icon } from "@iconify/react";

const candidates = [
  { id: "1", name: "Sarah Chen", role: "Senior React Developer", appliedAt: "Il y a 2h", status: "pending", statusLabel: "En attente" },
  { id: "2", name: "Marcus Thompson", role: "Full-Stack Node.js Engineer", appliedAt: "Il y a 5h", status: "viewed", statusLabel: "Vue" },
  { id: "3", name: "Emma Rodriguez", role: "DevOps Engineer (AWS)", appliedAt: "Il y a 1j", status: "accepted", statusLabel: "Acceptée" },
  { id: "4", name: "James Liu", role: "Frontend Developer", appliedAt: "Il y a 2j", status: "pending", statusLabel: "En attente" },
  { id: "5", name: "Nina Patel", role: "Technical Lead", appliedAt: "Il y a 3j", status: "viewed", statusLabel: "Vue" },
  { id: "6", name: "Alex Kim", role: "Senior React Developer", appliedAt: "Il y a 4j", status: "rejected", statusLabel: "Refusée" },
];

const statusStyles: Record<string, string> = {
  pending: "bg-umber text-sage border border-umber",
  viewed: "bg-sage text-matte",
  accepted: "bg-coral text-matte",
  rejected: "bg-red-900/20 text-red-400 border border-red-900/50",
};

export function CompanyApplicationsPage() {
  return (
    <div className="pb-12">
      {/* Header */}
      <header className="mb-16">
        <h1 className="font-display font-bold uppercase text-beige text-4xl md:text-[4vw] leading-[0.85] tracking-tight relative inline-block">
          <span className="cinematic-text-back">CANDIDATURES</span>
          <span className="cinematic-text-front">CANDIDATURES</span>
        </h1>
        <p className="font-light text-sage text-base mt-6">Gérez les candidatures reçues pour vos offres actives.</p>
        <div className="w-full h-px bg-umber mt-8"></div>
      </header>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {["Toutes", "En attente", "Vues", "Acceptées", "Refusées"].map((f, i) => (
            <button key={f} className={`px-4 py-2 text-xs uppercase tracking-wider rounded-[4px] border transition-colors ${i === 0 ? "border-coral text-coral bg-coral/5" : "border-earth text-sage hover:border-sage hover:text-beige"}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-auto">
          <Icon icon="lucide:search" className="absolute left-3 top-1/2 -translate-y-1/2 text-earth text-sm" />
          <input type="text" placeholder="Rechercher un candidat..." className="w-full md:w-72 bg-transparent border border-earth rounded-[4px] text-beige text-sm pl-10 pr-4 py-2.5 placeholder:text-earth focus:outline-none focus:border-coral transition-colors" />
        </div>
      </div>

      {/* Table */}
      <div className="w-full">
        {/* Header row */}
        <div className="hidden md:flex items-center justify-between py-3 border-b border-umber text-sage text-[10px] uppercase tracking-widest">
          <div className="w-1/4">Candidat</div>
          <div className="w-1/3">Poste</div>
          <div className="w-1/6">Date</div>
          <div className="w-1/6 text-right">Statut / Actions</div>
        </div>

        {candidates.map((c) => (
          <div key={c.id} className="flex flex-col md:flex-row md:items-center justify-between py-5 border-b border-umber hover:bg-umber/5 transition-colors gap-3 md:gap-0 px-2 -mx-2">
            <div className="md:w-1/4 flex items-center gap-3">
              <div className="w-9 h-9 bg-umber border border-earth rounded-[4px] flex items-center justify-center text-beige text-xs font-display font-bold flex-shrink-0">
                {c.name.split(" ").map(n => n[0]).join("")}
              </div>
              <span className="text-beige font-medium text-sm">{c.name}</span>
            </div>
            <div className="md:w-1/3 text-sage text-sm font-light">{c.role}</div>
            <div className="md:w-1/6 text-earth text-xs uppercase tracking-wider">{c.appliedAt}</div>
            <div className="md:w-1/6 flex items-center justify-start md:justify-end gap-3">
              <span className={`text-[10px] uppercase tracking-widest px-2 py-1 rounded-[4px] ${statusStyles[c.status]}`}>
                {c.statusLabel}
              </span>
              <Link href={`/company/applications/${c.id}`} className="border border-earth text-sage text-xs uppercase tracking-wider px-3 py-1.5 rounded-[4px] hover:bg-umber hover:text-beige transition-colors whitespace-nowrap">
                Voir
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
