import Link from "next/link";
import { Icon } from "@iconify/react";

const savedJobs = [
  {
    id: "1",
    title: "Senior Frontend Engineer",
    company: "Vercel",
    companyLetter: "V",
    type: "Full-time",
    mode: "Remote",
    level: "Senior",
    salary: "$140k - $180k",
    location: "Global (Remote)",
    savedAt: "Il y a 2 jours",
    description: "Looking for an experienced frontend engineer to help build the next generation of our core deployment platform interface using React and Next.js.",
  },
  {
    id: "2",
    title: "Backend Developer (Go)",
    company: "Stripe",
    companyLetter: "S",
    type: "Full-time",
    mode: "Hybrid",
    level: "Mid-Level",
    salary: "$160k - $200k",
    location: "London, UK",
    savedAt: "Il y a 3 jours",
    description: "Join our payments infrastructure team to scale highly available microservices in Go. Focus on low-latency, high-throughput systems.",
  },
  {
    id: "3",
    title: "Product Engineer",
    company: "Linear",
    companyLetter: "L",
    type: "Full-time",
    mode: "Remote",
    level: "Senior",
    salary: "$130k - $170k",
    location: "US / EU",
    savedAt: "Il y a 5 jours",
    description: "Craft fast, intuitive, and beautiful tools for product teams. Work with TypeScript, React, and a modern sync engine.",
  },
  {
    id: "4",
    title: "Fullstack TypeScript",
    company: "Supabase",
    companyLetter: "S",
    type: "Contract",
    mode: "Remote",
    level: "Senior",
    salary: "$150k - $190k",
    location: "Global (Remote)",
    savedAt: "Il y a 1 semaine",
    description: "Help us build open source Firebase alternative. Strong knowledge of PostgreSQL, Node.js, and API design required.",
  },
];

export function SavedJobsPage() {
  return (
    <main className="p-6 md:p-10 lg:p-12 overflow-x-hidden">
      {/* Header */}
      <div className="mb-8">
        <div className="relative font-display font-bold uppercase tracking-tight leading-super-tight text-5xl md:text-[3.5vw] inline-block">
          <span className="cinematic-text-back">SAVED JOBS</span>
          <span className="cinematic-text-front">SAVED JOBS</span>
        </div>
      </div>

      <div className="h-[1px] w-full bg-umber mb-8"></div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative flex-1 sm:w-[300px]">
            <Icon icon="lucide:search" className="absolute left-3 top-1/2 -translate-y-1/2 text-sage text-sm" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full border border-earth rounded-[4px] bg-[#111111] text-beige text-sm pl-10 pr-4 py-2.5 placeholder:text-earth focus:outline-none focus:border-coral transition-colors"
            />
          </div>
          <button className="border border-earth text-sage hover:text-beige hover:border-sage px-4 py-2.5 rounded-[4px] text-xs uppercase tracking-wider transition-colors flex items-center gap-2 bg-[#111111]">
            <Icon icon="lucide:filter" className="text-sm" />
            Filtres
          </button>
        </div>

        {/* Sort */}
        <div className="relative">
          <select className="appearance-none bg-[#111111] border border-earth rounded-[4px] text-sage text-xs uppercase tracking-wider pl-4 pr-10 py-3 focus:outline-none focus:border-coral transition-colors cursor-pointer">
            <option className="bg-matte">Récemment sauvegardés</option>
            <option className="bg-matte">Plus anciens</option>
            <option className="bg-matte">Salaire (haut)</option>
            <option className="bg-matte">Expirant bientôt</option>
          </select>
          <Icon icon="lucide:chevron-down" className="absolute right-3 top-1/2 -translate-y-1/2 text-earth pointer-events-none text-sm" />
        </div>
      </div>

      {/* Job Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-12">
        {savedJobs.map((job) => (
          <div
            key={job.id}
            className="border border-earth rounded-[4px] bg-[#111111] p-6 hover:border-coral/50 transition-colors flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-umber border border-earth rounded-[4px] flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-beige text-xl">{job.companyLetter}</span>
                  </div>
                  <div>
                    <h3 className="text-beige font-medium text-lg mb-0.5 leading-tight hover:text-coral transition-colors">
                      <Link href={`/jobs/${job.id}`}>{job.title}</Link>
                    </h3>
                    <span className="text-sage text-sm">{job.company}</span>
                  </div>
                </div>
                <button className="text-coral hover:text-red-400 transition-colors flex-shrink-0" title="Retirer des favoris">
                  <Icon icon="lucide:bookmark" className="text-xl" />
                </button>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-block text-[10px] uppercase tracking-wider border border-earth text-sage px-2 py-1 rounded-[2px]">{job.type}</span>
                <span className="inline-block text-[10px] uppercase tracking-wider border border-earth text-sage px-2 py-1 rounded-[2px]">{job.mode}</span>
                <span className="inline-block text-[10px] uppercase tracking-wider border border-earth text-sage px-2 py-1 rounded-[2px]">{job.level}</span>
              </div>

              {/* Description */}
              <p className="text-sage text-sm line-clamp-2 mb-4 font-light leading-relaxed">{job.description}</p>
            </div>

            {/* Card Footer */}
            <div className="pt-4 border-t border-umber flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-beige">
                  <Icon icon="lucide:banknote" className="text-earth" />
                  <span className="text-sm font-medium">{job.salary}</span>
                </div>
                <div className="flex items-center gap-1.5 text-sage">
                  <Icon icon="lucide:map-pin" className="text-earth" />
                  <span className="text-sm">{job.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-earth">{job.savedAt}</span>
                <Link
                  href={`/jobs/${job.id}`}
                  className="text-[10px] uppercase tracking-wider text-coral hover:text-beige transition-colors font-bold flex items-center gap-1"
                >
                  Voir <Icon icon="lucide:arrow-right" className="text-xs" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 border-t border-umber pt-8">
        <button className="w-8 h-8 flex items-center justify-center border border-earth rounded-[4px] text-sage hover:text-beige hover:bg-umber transition-colors opacity-40 cursor-not-allowed" disabled>
          <Icon icon="lucide:chevron-left" className="text-sm" />
        </button>
        <button className="w-8 h-8 flex items-center justify-center border border-coral rounded-[4px] text-coral bg-umber/20 text-xs font-medium">1</button>
        <button className="w-8 h-8 flex items-center justify-center border border-earth rounded-[4px] text-sage hover:text-beige hover:border-beige transition-colors text-xs font-medium">2</button>
        <span className="w-8 h-8 flex items-center justify-center text-earth text-xs">...</span>
        <button className="w-8 h-8 flex items-center justify-center border border-earth rounded-[4px] text-sage hover:text-beige hover:border-beige transition-colors text-xs font-medium">4</button>
        <button className="w-8 h-8 flex items-center justify-center border border-earth rounded-[4px] text-sage hover:text-beige hover:bg-umber transition-colors">
          <Icon icon="lucide:chevron-right" className="text-sm" />
        </button>
      </div>
    </main>
  );
}
