import { Icon } from "@iconify/react";

export function FilterSidebar() {
  return (
    <aside className="w-full md:w-64 lg:w-72 shrink-0">
      <div className="sticky top-32 flex flex-col gap-8 h-[calc(100vh-160px)] overflow-y-auto custom-scrollbar pr-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-display text-2xl uppercase tracking-wide text-beige">Filtres</h2>
          <button className="text-xs text-sage hover:text-coral uppercase tracking-widest transition-colors">Réinitialiser</button>
        </div>

        {/* Type de contrat */}
        <div className="border-b border-umber pb-8">
          <h3 className="text-xs font-bold uppercase tracking-widest text-earth mb-4">Type de contrat</h3>
          <div className="flex flex-col gap-3">
            {['Full-time', 'Part-time', 'Freelance', 'Stage / Alternance'].map((type, i) => (
              <label key={type} className="flex items-center gap-3 cursor-pointer group text-sage hover:text-beige transition-colors text-sm">
                <div className="relative w-4 h-4">
                  <input type="checkbox" className="peer sr-only" defaultChecked={i === 0} />
                  <div className="w-4 h-4 border border-earth rounded-[2px] bg-transparent peer-checked:bg-coral peer-checked:border-coral transition-colors"></div>
                  <Icon icon="lucide:check" className="absolute inset-0 text-matte text-xs opacity-0 peer-checked:opacity-100 flex items-center justify-center" />
                </div>
                {type}
              </label>
            ))}
          </div>
        </div>

        {/* Remote Status */}
        <div className="border-b border-umber pb-8">
          <h3 className="text-xs font-bold uppercase tracking-widest text-earth mb-4">Lieu de travail</h3>
          <div className="flex flex-col gap-3">
            {['Remote', 'Hybride', 'On-site'].map((type, i) => (
              <label key={type} className="flex items-center gap-3 cursor-pointer group text-sage hover:text-beige transition-colors text-sm">
                <div className="relative w-4 h-4">
                  <input type="checkbox" className="peer sr-only" defaultChecked={i === 0} />
                  <div className="w-4 h-4 border border-earth rounded-[2px] bg-transparent peer-checked:bg-coral peer-checked:border-coral transition-colors"></div>
                  <Icon icon="lucide:check" className="absolute inset-0 text-matte text-xs opacity-0 peer-checked:opacity-100 flex items-center justify-center" />
                </div>
                {type}
              </label>
            ))}
          </div>
        </div>

        {/* Experience Level */}
        <div className="border-b border-umber pb-8">
          <h3 className="text-xs font-bold uppercase tracking-widest text-earth mb-4">Expérience</h3>
          <div className="flex flex-col gap-3">
            {['Junior (0-2 ans)', 'Intermédiaire (3-5 ans)', 'Senior (5+ ans)'].map((type, i) => (
              <label key={type} className="flex items-center gap-3 cursor-pointer group text-sage hover:text-beige transition-colors text-sm">
                <div className="relative w-4 h-4">
                  <input type="checkbox" className="peer sr-only" defaultChecked={i !== 0} />
                  <div className="w-4 h-4 border border-earth rounded-[2px] bg-transparent peer-checked:bg-coral peer-checked:border-coral transition-colors"></div>
                  <Icon icon="lucide:check" className="absolute inset-0 text-matte text-xs opacity-0 peer-checked:opacity-100 flex items-center justify-center" />
                </div>
                {type}
              </label>
            ))}
          </div>
        </div>

        {/* Salary Range */}
        <div className="pb-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-earth">Salaire Minimum</h3>
            <span className="text-xs text-sage font-medium">k€</span>
          </div>
          <div className="relative pt-1">
            <div className="h-[2px] w-full bg-umber rounded-full mb-4">
              <div className="h-[2px] bg-coral w-2/3 absolute top-1 rounded-full"></div>
              <div className="w-4 h-4 bg-beige border-2 border-coral rounded-full absolute top-0 -mt-[7px] left-2/3 -ml-2 cursor-pointer"></div>
            </div>
            <div className="flex justify-between text-xs text-sage font-light">
              <span>40k</span>
              <span className="text-beige font-medium">80k+</span>
              <span>150k</span>
            </div>
          </div>
        </div>

        <button className="w-full bg-coral text-matte font-bold uppercase tracking-widest text-xs py-4 rounded-[4px] hover:bg-beige transition-colors mt-4">
          Appliquer les filtres
        </button>
      </div>
    </aside>
  );
}
