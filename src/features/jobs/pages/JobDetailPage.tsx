import Link from "next/link";
import { Icon } from "@iconify/react";

export function JobDetailPage({ id }: { id: string }) {
  // Mock data for the specific job
  const job = {
    id,
    title: "Senior Frontend Engineer",
    company: "Vercel",
    logoColor: "#000000",
    logoIcon: "simple-icons:vercel",
    type: "CDI",
    remote: "Full Remote",
    level: "Senior",
    salary: "120k - 150k €",
    postedAt: "Il y a 2 jours",
    status: "Recrutement Actif",
    website: "vercel.com",
    industry: "Cloud / DevTools",
    size: "500-1000 employés",
    founded: "2015",
    headquarters: "San Francisco, CA"
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-12 md:py-16">
      {/* Back Navigation */}
      <Link href="/jobs" className="inline-flex items-center gap-3 text-sage uppercase text-xs font-bold tracking-widest hover:text-beige transition-colors mb-12">
        <Icon icon="lucide:arrow-left" className="text-lg" /> Retour aux offres
      </Link>

      {/* Job Header */}
      <header className="mb-16 border-b border-umber pb-12">
        <div className="flex items-center gap-4 mb-8">
          <span className="px-3 py-1 border border-umber rounded-[4px] text-sage text-[10px] font-bold uppercase tracking-widest">Publié {job.postedAt.toLowerCase()}</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-coral"></div>
            <span className="text-coral text-xs font-medium uppercase tracking-widest">{job.status}</span>
          </div>
        </div>

        <div className="relative font-display font-bold uppercase tracking-tighter leading-super-tight text-5xl md:text-7xl mb-8 w-full max-w-5xl break-words">
          <div className="cinematic-text-back">{job.title}</div>
          <div className="cinematic-text-front">{job.title}</div>
        </div>

        <div className="flex flex-wrap items-center gap-4 md:gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border border-earth rounded-[4px] flex items-center justify-center" style={{ backgroundColor: job.logoColor }}>
              <Icon icon={job.logoIcon} className="text-xl text-white" />
            </div>
            <span className="text-beige text-xl font-display uppercase tracking-wide">{job.company}</span>
          </div>
          <div className="hidden md:block w-px h-6 bg-umber"></div>
          <div className="flex flex-wrap gap-2">
            <span className="border border-earth text-sage text-xs uppercase font-bold tracking-widest px-3 py-1.5 rounded-[4px] flex items-center gap-2">
              <Icon icon="lucide:map-pin" /> {job.remote}
            </span>
            <span className="border border-earth text-sage text-xs uppercase font-bold tracking-widest px-3 py-1.5 rounded-[4px] flex items-center gap-2">
              <Icon icon="lucide:briefcase" /> {job.type}
            </span>
            <span className="border border-earth text-sage text-xs uppercase font-bold tracking-widest px-3 py-1.5 rounded-[4px] flex items-center gap-2">
              <Icon icon="lucide:award" /> {job.level}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Column: Job Details */}
        <div className="lg:col-span-8">
          <div className="job-content">
            <h2>À propos du rôle</h2>
            <p>
              Chez Vercel, notre mission est de fournir la meilleure expérience de développement au monde. En tant qu&apos;Ingénieur Frontend Senior, vous ferez partie intégrante de l&apos;équipe responsable de la création et de l&apos;amélioration de notre plateforme principale.
            </p>
            <p>
              Vous travaillerez sur des défis complexes d&apos;interface utilisateur, optimiserez les performances pour des milliers d&apos;utilisateurs quotidiens, et contribuerez directement à la vision technique de nos produits. Nous recherchons des personnes passionnées par le web, l&apos;expérience développeur et l&apos;artisanat logiciel.
            </p>

            <h2>Responsabilités clés</h2>
            <ul>
              <li>Concevoir, construire et maintenir les interfaces utilisateur critiques de la plateforme Vercel en utilisant React et Next.js.</li>
              <li>Collaborer étroitement avec les designers, les chefs de produit et les ingénieurs backend pour livrer des fonctionnalités robustes de bout en bout.</li>
              <li>Améliorer les performances web vitales (Core Web Vitals) et l&apos;accessibilité sur l&apos;ensemble de l&apos;application.</li>
              <li>Mentorer d&apos;autres ingénieurs et contribuer à l&apos;amélioration de nos standards d&apos;ingénierie et de notre culture technique.</li>
              <li>Participer à la conception de notre système de design interne et assurer sa cohérence.</li>
            </ul>

            <h2>Compétences & Pré-requis</h2>
            <div className="mb-8">
              <div className="flex flex-wrap gap-3 mt-4">
                {/* Required Skills */}
                {['React', 'Next.js', 'TypeScript'].map(skill => (
                  <div key={skill} className="border border-coral bg-matte rounded-[4px] px-3 py-2 flex items-center gap-3">
                    <span className="text-beige font-bold uppercase tracking-widest text-xs">{skill}</span>
                    <div className="flex items-center gap-1.5 border-l border-coral pl-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-coral"></span>
                      <span className="text-coral text-[10px] uppercase font-bold tracking-widest">Requis</span>
                    </div>
                  </div>
                ))}
                
                {/* Optional Skills */}
                {['Tailwind CSS', 'GraphQL'].map(skill => (
                  <div key={skill} className="border border-earth bg-matte rounded-[4px] px-3 py-2 flex items-center gap-3 opacity-80 hover:opacity-100 transition-opacity">
                    <span className="text-sage font-bold uppercase tracking-widest text-xs">{skill}</span>
                    <div className="flex items-center gap-1.5 border-l border-earth pl-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-umber"></span>
                      <span className="text-sage text-[10px] uppercase font-bold tracking-widest">Optionnel</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <h2>Avantages & Culture</h2>
            <ul>
              <li>Salaire compétitif et stock-options généreuses.</li>
              <li>Travail 100% à distance (Remote-first) avec des horaires flexibles.</li>
              <li>Budget annuel pour l&apos;équipement de bureau à domicile et la formation continue.</li>
              <li>Retraites d&apos;entreprise annuelles pour rencontrer l&apos;équipe en personne (tous frais payés).</li>
              <li>Couverture santé premium pour vous et votre famille.</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Sidebar Actions & Company */}
        <div className="lg:col-span-4">
          <div className="sticky top-32 flex flex-col gap-8">
            
            {/* Action Card */}
            <div className="border border-earth rounded-[4px] p-6 bg-matte">
              <div className="mb-6">
                <p className="text-sage uppercase text-xs font-bold tracking-widest mb-2">Fourchette Salariale</p>
                <div className="text-coral font-display text-3xl md:text-4xl tracking-tight">
                  {job.salary}
                </div>
                <p className="text-umber text-xs mt-1 uppercase tracking-wide">Par an / Equity non incluse</p>
              </div>
              
              <button className="w-full bg-coral text-matte font-bold uppercase tracking-widest text-sm py-4 rounded-[4px] hover:bg-beige transition-colors flex items-center justify-center gap-3">
                Postuler maintenant <Icon icon="lucide:arrow-right" />
              </button>
              
              <button className="w-full mt-3 border border-earth text-sage font-bold uppercase tracking-widest text-xs py-3 rounded-[4px] hover:text-beige hover:border-sage transition-colors flex items-center justify-center gap-2">
                <Icon icon="lucide:bookmark" /> Sauvegarder l&apos;offre
              </button>
            </div>

            {/* Company Sidebar */}
            <div className="border border-earth rounded-[4px] p-6 bg-matte">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 border border-earth rounded-[4px] flex items-center justify-center flex-shrink-0" style={{ backgroundColor: job.logoColor }}>
                  <Icon icon={job.logoIcon} className="text-2xl text-white" />
                </div>
                <div>
                  <h3 className="text-beige font-display text-xl uppercase tracking-wide">{job.company}</h3>
                  <Link href={`https://${job.website}`} target="_blank" className="text-coral text-xs uppercase tracking-widest font-bold hover:text-beige transition-colors flex items-center gap-1 mt-1">
                    {job.website} <Icon icon="lucide:external-link" />
                  </Link>
                </div>
              </div>

              <p className="text-sage text-sm font-light leading-relaxed mb-6">
                {job.company} est la plateforme pour les créateurs de front-end, fournissant la vitesse et la fiabilité dont les innovateurs ont besoin pour créer au moment de l&apos;inspiration.
              </p>

              <div className="grid grid-cols-2 gap-y-4 pt-6 border-t border-umber">
                <div>
                  <p className="text-umber text-[10px] uppercase font-bold tracking-widest mb-1">Secteur</p>
                  <p className="text-beige text-sm font-medium">{job.industry}</p>
                </div>
                <div>
                  <p className="text-umber text-[10px] uppercase font-bold tracking-widest mb-1">Taille</p>
                  <p className="text-beige text-sm font-medium">{job.size}</p>
                </div>
                <div>
                  <p className="text-umber text-[10px] uppercase font-bold tracking-widest mb-1">Fondation</p>
                  <p className="text-beige text-sm font-medium">{job.founded}</p>
                </div>
                <div>
                  <p className="text-umber text-[10px] uppercase font-bold tracking-widest mb-1">Siège</p>
                  <p className="text-beige text-sm font-medium">{job.headquarters}</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-umber">
                <Link href={`/companies/${job.company.toLowerCase()}`} className="text-sage text-xs uppercase font-bold tracking-widest hover:text-beige transition-colors flex items-center justify-center gap-2">
                  Voir le profil complet <Icon icon="lucide:arrow-right" />
                </Link>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
