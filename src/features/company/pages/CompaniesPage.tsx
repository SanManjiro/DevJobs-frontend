import Link from "next/link";
import { Icon } from "@iconify/react";

export function CompaniesPage() {
  const companies = [
    { id: "1", name: "Vercel", industry: "DevTools", size: "100-500", location: "Remote First", openJobs: 3, logo: "V" },
    { id: "2", name: "Stripe", industry: "Fintech", size: "1000+", location: "Hybrid", openJobs: 12, logo: "S" },
    { id: "3", name: "Linear", industry: "Productivity", size: "11-50", location: "Remote", openJobs: 1, logo: "L" },
    { id: "4", name: "Supabase", industry: "Database", size: "51-100", location: "Remote", openJobs: 4, logo: "S" },
    { id: "5", name: "Tailwind Labs", industry: "Design Tools", size: "1-10", location: "Remote", openJobs: 0, logo: "T" },
    { id: "6", name: "OpenAI", industry: "AI Research", size: "500+", location: "San Francisco", openJobs: 45, logo: "O" },
  ];

  return (
    <main className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
      {/* Header */}
      <div className="mb-16">
        <h1 className="relative font-display font-bold uppercase tracking-tighter leading-super-tight text-5xl md:text-7xl text-beige mb-6 inline-block">
          <span className="cinematic-text-back">ENTREPRISES QUI RECRUTENT</span>
          <span className="cinematic-text-front">ENTREPRISES QUI RECRUTENT</span>
        </h1>
        <p className="text-sage text-lg font-light max-w-2xl">
          Découvrez les entreprises tech qui façonnent l&apos;avenir. Explorez leurs profils, leur culture, et trouvez l&apos;équipe qui vous correspond.
        </p>
      </div>

      {/* Toolbar / Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
        <div className="relative w-full md:w-96">
          <Icon icon="lucide:search" className="absolute left-4 top-1/2 -translate-y-1/2 text-earth text-lg" />
          <input
            type="text"
            placeholder="Rechercher une entreprise..."
            className="w-full bg-transparent border border-earth rounded-[4px] text-beige pl-12 pr-4 py-3 placeholder:text-earth focus:outline-none focus:border-coral transition-colors font-light"
          />
        </div>
        
        <div className="flex gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
          <select className="bg-[#111111] border border-earth rounded-[4px] text-sage text-xs uppercase tracking-wider px-4 py-3 focus:outline-none focus:border-coral cursor-pointer">
            <option>Tous les secteurs</option>
            <option>Fintech</option>
            <option>DevTools</option>
            <option>IA</option>
          </select>
          <select className="bg-[#111111] border border-earth rounded-[4px] text-sage text-xs uppercase tracking-wider px-4 py-3 focus:outline-none focus:border-coral cursor-pointer">
            <option>Taille d&apos;équipe</option>
            <option>1-50 (Startup)</option>
            <option>51-500 (Scale-up)</option>
            <option>500+ (Corporate)</option>
          </select>
        </div>
      </div>

      <div className="w-full h-[1px] bg-umber mb-12"></div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map((company) => (
          <Link href={`/companies/${company.id}`} key={company.id} className="group border border-earth rounded-[4px] bg-[#111111] p-8 hover:border-coral/50 transition-colors flex flex-col justify-between h-full">
            <div>
              <div className="w-16 h-16 bg-umber border border-earth rounded-[4px] flex items-center justify-center mb-6 group-hover:border-coral/50 transition-colors">
                <span className="font-display text-beige text-2xl">{company.logo}</span>
              </div>
              
              <h2 className="text-beige font-display uppercase tracking-wide text-2xl mb-2 group-hover:text-coral transition-colors">
                {company.name}
              </h2>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-[10px] uppercase tracking-wider border border-umber text-sage px-2 py-1 rounded-[2px] bg-matte">{company.industry}</span>
                <span className="text-[10px] uppercase tracking-wider border border-umber text-sage px-2 py-1 rounded-[2px] bg-matte">{company.size} employés</span>
                <span className="text-[10px] uppercase tracking-wider border border-umber text-sage px-2 py-1 rounded-[2px] bg-matte">{company.location}</span>
              </div>
            </div>
            
            <div className="pt-6 border-t border-umber flex items-center justify-between">
              <span className={`text-xs uppercase tracking-widest font-bold ${company.openJobs > 0 ? 'text-coral' : 'text-earth'}`}>
                {company.openJobs > 0 ? `${company.openJobs} offre(s) ouverte(s)` : 'Aucune offre active'}
              </span>
              <Icon icon="lucide:arrow-right" className="text-sage group-hover:text-coral transition-colors" />
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-2 pt-16">
        <button className="w-10 h-10 flex items-center justify-center border border-earth rounded-[4px] text-sage hover:text-beige hover:bg-umber transition-colors opacity-40 cursor-not-allowed" disabled>
          <Icon icon="lucide:chevron-left" />
        </button>
        <button className="w-10 h-10 flex items-center justify-center border border-coral rounded-[4px] text-coral bg-umber/20 text-sm font-medium">1</button>
        <button className="w-10 h-10 flex items-center justify-center border border-earth rounded-[4px] text-sage hover:text-beige hover:border-beige transition-colors text-sm font-medium">2</button>
        <button className="w-10 h-10 flex items-center justify-center border border-earth rounded-[4px] text-sage hover:text-beige hover:bg-umber transition-colors">
          <Icon icon="lucide:chevron-right" />
        </button>
      </div>

    </main>
  );
}
