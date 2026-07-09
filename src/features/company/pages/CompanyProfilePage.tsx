import Link from "next/link";
import { Icon } from "@iconify/react";
import { JobCard } from "@/features/jobs/components/JobCard";

export function CompanyProfilePage({ id: _id }: { id: string }) {
  return (
    <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24">
      {/* Header / Banner */}
      <div className="mb-16">
        <div className="w-24 h-24 md:w-32 md:h-32 bg-umber border border-earth rounded-[4px] flex items-center justify-center flex-shrink-0 mb-8">
          <span className="font-display text-beige text-5xl">V</span>
        </div>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="relative font-display font-bold uppercase tracking-tighter leading-super-tight text-5xl md:text-7xl text-beige mb-4 inline-block">
              <span className="cinematic-text-back">VERCEL INC.</span>
              <span className="cinematic-text-front">VERCEL INC.</span>
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sage text-sm uppercase tracking-wider">
              <span className="flex items-center gap-1.5"><Icon icon="lucide:map-pin" /> San Francisco, CA</span>
              <span className="w-1 h-1 bg-umber rounded-full"></span>
              <span className="flex items-center gap-1.5"><Icon icon="lucide:users" /> 100-500 employés</span>
              <span className="w-1 h-1 bg-umber rounded-full"></span>
              <Link href="https://vercel.com" target="_blank" className="flex items-center gap-1.5 text-coral hover:text-beige transition-colors">
                <Icon icon="lucide:globe" /> vercel.com
              </Link>
            </div>
          </div>
          <button className="bg-coral text-matte font-bold uppercase text-sm px-8 h-12 rounded-[4px] hover:bg-beige transition-colors tracking-widest flex items-center justify-center gap-2">
            Suivre <Icon icon="lucide:bell" />
          </button>
        </div>
      </div>

      <div className="w-full h-[1px] bg-umber mb-16"></div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* About */}
          <section className="mb-16">
            <h2 className="font-display text-2xl uppercase tracking-wide text-beige mb-6">À propos</h2>
            <div className="prose prose-invert prose-p:text-sage prose-p:font-light prose-p:leading-relaxed max-w-none">
              <p>
                Vercel is the platform for frontend developers, providing the speed and reliability innovators need to create at the moment of inspiration. We enable teams to iterate quickly and develop, preview, and ship delightful user experiences.
              </p>
              <p>
                As the creators of Next.js, we are deeply rooted in the open-source community and believe in building tools that make the web faster and more accessible for everyone. Our remote-first culture empowers our team to work from anywhere in the world.
              </p>
            </div>
          </section>

          {/* Active Jobs */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-2 h-2 rounded-full bg-coral"></div>
              <h2 className="font-display text-2xl uppercase tracking-wide text-beige m-0">Offres actives (3)</h2>
            </div>
            
            <div className="flex flex-col gap-6">
              <JobCard id="1" title="Senior Frontend Engineer" company="Vercel" logoColor="#000" logoIcon="simple-icons:vercel" type="Remote" salary="140k - 180k $" location="Global" />
              <JobCard id="2" title="Developer Advocate" company="Vercel" logoColor="#000" logoIcon="simple-icons:vercel" type="Remote" salary="120k - 150k $" location="US / EU" />
              <JobCard id="3" title="Engineering Manager" company="Vercel" logoColor="#000" logoIcon="simple-icons:vercel" type="Remote" salary="160k - 200k $" location="US" />
            </div>
          </section>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-1 space-y-10">
          {/* Tech Stack */}
          <div className="border border-earth rounded-[4px] p-6 bg-[#111111]">
            <h3 className="font-display text-lg uppercase tracking-wide text-beige mb-4">Stack Technique</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 border border-umber text-sage rounded-[2px] text-xs uppercase tracking-wider bg-matte">React</span>
              <span className="px-3 py-1 border border-umber text-sage rounded-[2px] text-xs uppercase tracking-wider bg-matte">Next.js</span>
              <span className="px-3 py-1 border border-umber text-sage rounded-[2px] text-xs uppercase tracking-wider bg-matte">TypeScript</span>
              <span className="px-3 py-1 border border-umber text-sage rounded-[2px] text-xs uppercase tracking-wider bg-matte">Rust</span>
              <span className="px-3 py-1 border border-umber text-sage rounded-[2px] text-xs uppercase tracking-wider bg-matte">Go</span>
            </div>
          </div>

          {/* Benefits */}
          <div className="border border-earth rounded-[4px] p-6 bg-[#111111]">
            <h3 className="font-display text-lg uppercase tracking-wide text-beige mb-4">Avantages</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Icon icon="lucide:check-circle-2" className="text-coral text-lg flex-shrink-0" />
                <span className="text-sage text-sm font-light">100% Remote, travaillez d&apos;où vous voulez</span>
              </li>
              <li className="flex items-start gap-3">
                <Icon icon="lucide:check-circle-2" className="text-coral text-lg flex-shrink-0" />
                <span className="text-sage text-sm font-light">Budget équipement complet (MacBook Pro)</span>
              </li>
              <li className="flex items-start gap-3">
                <Icon icon="lucide:check-circle-2" className="text-coral text-lg flex-shrink-0" />
                <span className="text-sage text-sm font-light">Mutuelle prise en charge à 100%</span>
              </li>
              <li className="flex items-start gap-3">
                <Icon icon="lucide:check-circle-2" className="text-coral text-lg flex-shrink-0" />
                <span className="text-sage text-sm font-light">Congés illimités (minimum 4 semaines requises)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
