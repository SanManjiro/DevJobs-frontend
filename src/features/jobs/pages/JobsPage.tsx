import { Icon } from "@iconify/react";
import { FilterSidebar } from "@/features/jobs/components/FilterSidebar";
import { JobListingCard } from "@/features/jobs/components/JobListingCard";
import { Pagination } from "@/components/ui/Pagination";

export function JobsPage() {
  // TODO: Fetch from jobsService.list()
  const jobs = [
    {
      id: "1",
      title: "Senior Frontend Engineer",
      company: "Vercel",
      logoText: "VE",
      tags: ["Full-time", "Remote", "Senior"],
      description: "Rejoignez l'équipe qui construit le futur du web. Vous travaillerez sur Next.js et l'infrastructure core de Vercel.",
      salary: "120k - 150k €",
      postedAt: "Il y a 2 heures"
    },
    {
      id: "2",
      title: "Backend Engineer (Go)",
      company: "Stripe",
      logoText: "ST",
      tags: ["Full-time", "Hybrid", "Mid-level"],
      description: "Concevez des API robustes pour des millions de transactions quotidiennes. Expérience en systèmes distribués requise.",
      salary: "90k - 120k €",
      postedAt: "Aujourd'hui"
    },
    {
      id: "3",
      title: "Fullstack React/Node",
      company: "Linear",
      logoText: "LI",
      tags: ["Full-time", "Remote", "Senior"],
      description: "Aidez-nous à créer l'outil de gestion de projet le plus rapide au monde. Focus obsessionnel sur la performance et l'UX.",
      salary: "110k - 140k €",
      postedAt: "Hier"
    },
  ];

  return (
    <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row gap-12 flex-1">
      <FilterSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Search Bar */}
        <div className="w-full flex flex-col md:flex-row items-stretch border border-earth rounded-[4px] bg-matte/50 mb-8 focus-within:border-sage transition-colors">
          <div className="flex-1 flex items-center px-4 h-12 md:h-14 border-b md:border-b-0 md:border-r border-earth">
            <Icon icon="lucide:search" className="text-earth text-lg mr-3" />
            <input type="text" placeholder="Développeur React, Node.js, Python..." className="w-full bg-transparent text-beige placeholder:text-earth focus:outline-none font-light text-sm" />
          </div>
          <div className="flex-1 flex items-center px-4 h-12 md:h-14 border-b md:border-b-0 md:border-r border-earth">
            <Icon icon="lucide:map-pin" className="text-earth text-lg mr-3" />
            <input type="text" placeholder="Paris, Lyon ou Remote" className="w-full bg-transparent text-beige placeholder:text-earth focus:outline-none font-light text-sm" />
          </div>
          <button className="bg-transparent hover:bg-umber text-coral font-bold uppercase tracking-widest text-xs px-6 h-12 md:h-14 rounded-r-[4px] transition-colors flex items-center justify-center">
            Rechercher
          </button>
        </div>

        {/* Results Info & Sorting */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
          <p className="text-sage text-sm font-light mb-4 sm:mb-0">
            <strong className="text-beige font-medium">{jobs.length}</strong> offres correspondent à vos critères
          </p>
          <div className="relative">
            <select className="appearance-none bg-transparent border border-earth text-sage text-xs uppercase tracking-widest font-medium py-2 pl-4 pr-10 rounded-[4px] focus:outline-none focus:border-coral cursor-pointer">
              <option value="recent" className="bg-matte text-beige">Plus récentes</option>
              <option value="salary_desc" className="bg-matte text-beige">Salaire (Décroissant)</option>
              <option value="salary_asc" className="bg-matte text-beige">Salaire (Croissant)</option>
            </select>
            <Icon icon="lucide:chevron-down" className="absolute right-3 top-1/2 -translate-y-1/2 text-earth pointer-events-none" />
          </div>
        </div>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-12">
          {jobs.map(job => (
            <JobListingCard key={job.id} {...job} />
          ))}
        </div>

        <Pagination />
      </div>
    </div>
  );
}
