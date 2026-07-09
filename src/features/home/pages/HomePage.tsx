import Link from "next/link";
import { Icon } from "@iconify/react";
import { JobCard } from "@/features/jobs/components/JobCard";

export function HomePage() {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center mb-32">
        <div className="mb-6 flex items-center gap-4">
          <div className="w-6 h-[2px] bg-coral"></div>
          <span className="text-sage uppercase text-xs md:text-sm font-medium tracking-widest">La plateforme des développeurs</span>
          <div className="w-6 h-[2px] bg-coral"></div>
        </div>

        <div className="relative font-display font-bold uppercase tracking-tighter leading-super-tight text-hero mb-8 w-full max-w-5xl">
          <div className="cinematic-text-back">TROUVEZ VOTRE<br />PROCHAIN RÔLE</div>
          <div className="cinematic-text-front">TROUVEZ VOTRE<br />PROCHAIN RÔLE</div>
        </div>

        <p className="text-lg md:text-xl font-light leading-relaxed text-sage mb-12 max-w-2xl">
          Connectez-vous aux meilleures entreprises technologiques. Des opportunités exclusives, un processus transparent.
        </p>

        {/* Search Form */}
        <form action="/jobs" className="w-full max-w-4xl flex flex-col md:flex-row items-stretch gap-4 md:gap-0">
          <div className="flex-1 flex items-center bg-transparent border border-earth md:border-r-0 rounded-[4px] md:rounded-r-none px-4 h-14 md:h-16 focus-within:border-sage transition-colors">
            <Icon icon="lucide:search" className="text-earth text-xl mr-3" />
            <input type="text" name="search" placeholder="Mot clé, techno, rôle..." className="w-full bg-transparent text-beige placeholder:text-earth focus:outline-none font-light" />
          </div>
          <div className="flex-1 flex items-center bg-transparent border border-earth md:border-r-0 rounded-[4px] md:rounded-none px-4 h-14 md:h-16 focus-within:border-sage transition-colors">
            <Icon icon="lucide:map-pin" className="text-earth text-xl mr-3" />
            <input type="text" name="location" placeholder="Localisation ou Remote" className="w-full bg-transparent text-beige placeholder:text-earth focus:outline-none font-light" />
          </div>
          <button type="submit" className="bg-coral text-matte font-bold uppercase text-sm md:text-base px-8 h-14 md:h-16 rounded-[4px] md:rounded-l-none hover:bg-beige transition-colors flex items-center justify-center gap-2 whitespace-nowrap">
            Explorer <Icon icon="lucide:arrow-right" />
          </button>
        </form>
      </section>

      <div className="w-full h-[1px] bg-umber mb-24"></div>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-32">
        <div className="flex flex-col">
          <div className="w-12 h-12 border border-earth rounded-[4px] flex items-center justify-center text-coral mb-6">
            <Icon icon="lucide:check-square" className="text-2xl" />
          </div>
          <h3 className="text-beige font-display uppercase tracking-wide text-xl mb-3">Opportunités Sélectionnées</h3>
          <p className="text-sage font-light leading-relaxed">Uniquement des rôles tech vérifiés. Nous filtrons le bruit pour ne vous présenter que les entreprises qui valorisent l&apos;ingénierie.</p>
        </div>
        <div className="flex flex-col">
          <div className="w-12 h-12 border border-earth rounded-[4px] flex items-center justify-center text-coral mb-6">
            <Icon icon="lucide:code-2" className="text-2xl" />
          </div>
          <h3 className="text-beige font-display uppercase tracking-wide text-xl mb-3">Pensé pour les Dévs</h3>
          <p className="text-sage font-light leading-relaxed">Zéro spam de recruteurs. Un profil anonymisé jusqu&apos;à ce que vous décidiez de postuler. Vous gardez le contrôle total.</p>
        </div>
        <div className="flex flex-col">
          <div className="w-12 h-12 border border-earth rounded-[4px] flex items-center justify-center text-coral mb-6">
            <Icon icon="lucide:zap" className="text-2xl" />
          </div>
          <h3 className="text-beige font-display uppercase tracking-wide text-xl mb-3">Matching Rapide</h3>
          <p className="text-sage font-light leading-relaxed">Notre algorithme analyse vos compétences et préférences pour vous proposer des offres pertinentes avec des fourchettes salariales claires.</p>
        </div>
      </section>

      {/* Featured Opportunities */}
      <section className="mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-coral"></div>
              <span className="text-sage text-xs font-medium uppercase tracking-widest">En direct</span>
            </div>
            <h2 className="font-display text-4xl uppercase tracking-tight text-beige">Offres à la une</h2>
          </div>
          <Link href="/jobs" className="text-coral uppercase text-sm font-bold tracking-widest hover:text-beige transition-colors mt-6 md:mt-0 flex items-center gap-2">
            Voir tout <Icon icon="lucide:arrow-right" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <JobCard
            id="1"
            title="Senior Frontend Engineer"
            company="Vercel"
            logoColor="#000000"
            logoIcon="simple-icons:vercel"
            type="Remote"
            salary="120k - 150k €"
            location="Full Remote"
          />
          <JobCard
            id="2"
            title="Backend Developer (Go)"
            company="Stripe"
            logoColor="#635BFF"
            logoIcon="simple-icons:stripe"
            type="Hybrid"
            salary="100k - 130k €"
            location="Paris, FR"
          />
          <JobCard
            id="3"
            title="Fullstack React/Node"
            company="Linear"
            logoColor="#5E6AD2"
            logoIcon="simple-icons:linear"
            type="Remote"
            salary="110k - 140k €"
            location="Europe Only"
          />
        </div>
      </section>
    </div>
  );
}
