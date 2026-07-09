import Link from "next/link";
import { Icon } from "@iconify/react";

const applications = [
  {
    id: "1",
    title: "Senior Frontend Engineer",
    company: "Acme Corp",
    appliedAt: "Oct 12, 2023",
    status: "pending",
    statusLabel: "En attente",
    type: "Full-time",
    location: "Remote",
    level: "Senior",
  },
  {
    id: "2",
    title: "Fullstack Laravel Developer",
    company: "TechNova",
    appliedAt: "Oct 10, 2023",
    status: "viewed",
    statusLabel: "Vue",
    type: "CDI",
    location: "Paris, FR",
    level: "Mid",
  },
  {
    id: "3",
    title: "React Developer",
    company: "Global Systems",
    appliedAt: "Oct 05, 2023",
    status: "rejected",
    statusLabel: "Refusée",
    type: "CDI",
    location: "Hybrid",
    level: "Mid",
  },
  {
    id: "4",
    title: "Lead Frontend Architect",
    company: "Craft Labs",
    appliedAt: "Sep 28, 2023",
    status: "interview",
    statusLabel: "Entretien",
    type: "Full-time",
    location: "Remote",
    level: "Senior",
  },
  {
    id: "5",
    title: "DevOps Engineer",
    company: "CloudScale",
    appliedAt: "Sep 20, 2023",
    status: "pending",
    statusLabel: "En attente",
    type: "CDI",
    location: "On-site",
    level: "Senior",
  },
];

const statusStyles: Record<string, string> = {
  pending: "bg-umber text-sage border border-umber",
  viewed: "bg-coral/10 text-coral border border-coral/30",
  rejected: "bg-red-900/20 text-red-400 border border-red-900/50",
  interview: "bg-sage/10 text-sage border border-sage/30",
};

export function ApplicationsPage() {
  return (
    <main className="p-6 md:p-10 lg:p-12 overflow-x-hidden">
      {/* Header */}
      <div className="mb-8">
        <div className="relative font-display font-bold uppercase tracking-tight leading-super-tight text-5xl md:text-[3.5vw] inline-block">
          <span className="cinematic-text-back">MY APPLICATIONS</span>
          <span className="cinematic-text-front">MY APPLICATIONS</span>
        </div>
      </div>

      <div className="h-[1px] w-full bg-umber mb-8"></div>

      {/* Stats Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="border border-earth rounded-[4px] p-4 bg-[#111111]">
          <span className="block text-sage text-[10px] uppercase tracking-wider mb-2">Total</span>
          <span className="font-display text-3xl text-coral leading-none tracking-tight">12</span>
        </div>
        <div className="border border-earth rounded-[4px] p-4 bg-[#111111]">
          <span className="block text-sage text-[10px] uppercase tracking-wider mb-2">En attente</span>
          <span className="font-display text-3xl text-beige leading-none tracking-tight">7</span>
        </div>
        <div className="border border-earth rounded-[4px] p-4 bg-[#111111]">
          <span className="block text-sage text-[10px] uppercase tracking-wider mb-2">Entretiens</span>
          <span className="font-display text-3xl text-coral leading-none tracking-tight">3</span>
        </div>
        <div className="border border-earth rounded-[4px] p-4 bg-[#111111]">
          <span className="block text-sage text-[10px] uppercase tracking-wider mb-2">Refusées</span>
          <span className="font-display text-3xl text-beige leading-none tracking-tight">2</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {["Toutes", "En attente", "Vue", "Entretien", "Refusée"].map((f, i) => (
            <button
              key={f}
              className={`px-4 py-2 text-xs uppercase tracking-wider rounded-[4px] border transition-colors ${
                i === 0
                  ? "border-coral text-coral bg-coral/5"
                  : "border-earth text-sage hover:border-sage hover:text-beige"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative">
          <select className="appearance-none bg-[#111111] border border-earth rounded-[4px] text-sage text-xs uppercase tracking-wider pl-4 pr-10 py-2.5 focus:outline-none focus:border-coral transition-colors cursor-pointer">
            <option className="bg-matte">Plus récentes</option>
            <option className="bg-matte">Plus anciennes</option>
            <option className="bg-matte">Statut</option>
          </select>
          <Icon icon="lucide:chevron-down" className="absolute right-3 top-1/2 -translate-y-1/2 text-earth pointer-events-none text-sm" />
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-0">
        {applications.map((app) => (
          <div
            key={app.id}
            className="border-t border-earth py-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center hover:bg-umber/5 transition-colors -mx-4 px-4"
          >
            <div className="flex-1">
              <h3 className="text-beige font-medium text-lg mb-1 hover:text-coral transition-colors">
                <Link href={`/jobs/${app.id}`}>{app.title}</Link>
              </h3>
              <div className="flex flex-wrap items-center gap-3 text-sm text-sage mb-2">
                <span className="font-medium">{app.company}</span>
                <span className="w-1 h-1 bg-umber rounded-full"></span>
                <span>Postulé le {app.appliedAt}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-[10px] uppercase tracking-wider border border-earth text-sage px-2 py-0.5 rounded-[2px]">{app.type}</span>
                <span className="text-[10px] uppercase tracking-wider border border-earth text-sage px-2 py-0.5 rounded-[2px]">{app.location}</span>
                <span className="text-[10px] uppercase tracking-wider border border-earth text-sage px-2 py-0.5 rounded-[2px]">{app.level}</span>
              </div>
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
              <span className={`text-[10px] uppercase tracking-widest px-3 py-1 rounded-[4px] ${statusStyles[app.status]}`}>
                {app.statusLabel}
              </span>
              <Link
                href={`/developer/applications/${app.id}`}
                className="border border-earth text-beige text-xs uppercase tracking-wider px-4 py-2 rounded-[4px] hover:bg-umber transition-colors whitespace-nowrap"
              >
                Voir détails
              </Link>
            </div>
          </div>
        ))}
        <div className="border-t border-earth"></div>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 pt-10">
        <button className="w-8 h-8 flex items-center justify-center border border-earth rounded-[4px] text-sage hover:text-beige hover:bg-umber transition-colors opacity-40 cursor-not-allowed" disabled>
          <Icon icon="lucide:chevron-left" className="text-sm" />
        </button>
        <button className="w-8 h-8 flex items-center justify-center border border-coral rounded-[4px] text-coral bg-umber/20 text-xs font-medium">1</button>
        <button className="w-8 h-8 flex items-center justify-center border border-earth rounded-[4px] text-sage hover:text-beige hover:border-beige transition-colors text-xs font-medium">2</button>
        <button className="w-8 h-8 flex items-center justify-center border border-earth rounded-[4px] text-sage hover:text-beige hover:bg-umber transition-colors">
          <Icon icon="lucide:chevron-right" className="text-sm" />
        </button>
      </div>
    </main>
  );
}
