import { Icon } from "@iconify/react";
import Link from "next/link";

export function DeveloperDashboardPage() {
  return (
    <main className="p-6 md:p-10 lg:p-12 overflow-x-hidden">
      {/* Dashboard Header */}
      <div className="mb-12">
        <div className="relative font-display font-bold uppercase tracking-tight leading-super-tight text-5xl md:text-[3.5vw] inline-block">
          <span className="cinematic-text-back">DASHBOARD</span>
          <span className="cinematic-text-front">DASHBOARD</span>
        </div>
      </div>

      {/* Section 1: Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="border border-earth rounded-[4px] p-6 bg-[#111111] flex flex-col justify-between">
          <span className="text-sage text-xs uppercase tracking-wider mb-4">Applications Sent</span>
          <span className="font-display text-5xl text-coral leading-none tracking-tight">12</span>
        </div>
        <div className="border border-earth rounded-[4px] p-6 bg-[#111111] flex flex-col justify-between">
          <span className="text-sage text-xs uppercase tracking-wider mb-4">Saved Jobs</span>
          <span className="font-display text-5xl text-coral leading-none tracking-tight">8</span>
        </div>
        <div className="border border-earth rounded-[4px] p-6 bg-[#111111] flex flex-col justify-between">
          <span className="text-sage text-xs uppercase tracking-wider mb-4">Profile Views</span>
          <span className="font-display text-5xl text-coral leading-none tracking-tight">145</span>
        </div>
      </section>

      {/* Split Layout for Main Content */}
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        
        {/* Section 2: Recent Applications (Left) */}
        <section className="w-full lg:w-[65%]">
          <div className="mb-6">
             <div className="relative font-display font-bold uppercase tracking-tight leading-super-tight text-3xl md:text-[2vw] inline-block">
              <span className="cinematic-text-back">RECENT APPLICATIONS</span>
              <span className="cinematic-text-front">RECENT APPLICATIONS</span>
            </div>
          </div>
          <div className="h-[1px] w-full bg-umber mb-8"></div>

          {/* Application List */}
          <div className="space-y-0">
            {/* App Item 1 */}
            <div className="border-t border-earth py-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center hover:bg-umber/5 transition-colors -mx-4 px-4">
              <div className="flex-1">
                <h3 className="text-beige font-medium text-lg mb-1">Senior Frontend Engineer</h3>
                <div className="flex items-center gap-3 text-sm text-sage">
                  <span>Acme Corp</span>
                  <span className="w-1 h-1 bg-umber rounded-full"></span>
                  <span>Applied Oct 12, 2023</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                 <span className="text-[10px] uppercase tracking-widest bg-umber text-sage px-2 py-1 border border-umber rounded-[4px]">Pending</span>
                 <button className="border border-earth text-beige text-xs uppercase tracking-wider px-4 py-2 rounded-[4px] hover:bg-umber transition-colors">
                   View Details
                 </button>
              </div>
            </div>

            {/* App Item 2 */}
            <div className="border-t border-earth py-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center hover:bg-umber/5 transition-colors -mx-4 px-4">
              <div className="flex-1">
                <h3 className="text-beige font-medium text-lg mb-1">Fullstack Laravel Developer</h3>
                <div className="flex items-center gap-3 text-sm text-sage">
                  <span>TechNova</span>
                  <span className="w-1 h-1 bg-umber rounded-full"></span>
                  <span>Applied Oct 10, 2023</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                 <span className="text-[10px] uppercase tracking-widest bg-coral/10 text-coral px-2 py-1 border border-coral/30 rounded-[4px]">Viewed</span>
                 <button className="border border-earth text-beige text-xs uppercase tracking-wider px-4 py-2 rounded-[4px] hover:bg-umber transition-colors">
                   View Details
                 </button>
              </div>
            </div>

            {/* App Item 3 */}
            <div className="border-t border-earth py-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center hover:bg-umber/5 transition-colors -mx-4 px-4">
              <div className="flex-1">
                <h3 className="text-beige font-medium text-lg mb-1">React Developer</h3>
                <div className="flex items-center gap-3 text-sm text-sage">
                  <span>Global Systems</span>
                  <span className="w-1 h-1 bg-umber rounded-full"></span>
                  <span>Applied Oct 05, 2023</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                 <span className="text-[10px] uppercase tracking-widest bg-red-900/20 text-red-400 px-2 py-1 border border-red-900/50 rounded-[4px]">Rejected</span>
                 <button className="border border-earth text-beige text-xs uppercase tracking-wider px-4 py-2 rounded-[4px] hover:bg-umber transition-colors">
                   View Details
                 </button>
              </div>
            </div>
            <div className="border-t border-earth"></div>
          </div>
        </section>

        {/* Section 3: Saved Jobs (Right) */}
        <section className="w-full lg:w-[35%]">
          <div className="mb-6">
             <div className="relative font-display font-bold uppercase tracking-tight leading-super-tight text-3xl md:text-[2vw] inline-block">
              <span className="cinematic-text-back">SAVED JOBS</span>
              <span className="cinematic-text-front">SAVED JOBS</span>
            </div>
          </div>
          <div className="h-[1px] w-full bg-umber mb-8"></div>

          <div className="space-y-0">
            {/* Saved Job 1 */}
            <div className="border-t border-earth py-5 flex items-start justify-between gap-4 -mx-2 px-2 hover:bg-umber/5 transition-colors">
              <div>
                <h4 className="text-beige font-medium mb-1">UI/UX Developer</h4>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm text-sage">Design Co.</span>
                  <span className="text-xs text-umber">•</span>
                  <span className="text-xs text-sage">Remote</span>
                </div>
                <span className="inline-block text-[10px] uppercase tracking-wider border border-earth text-sage px-2 py-0.5 rounded-[2px]">Contract</span>
              </div>
              <button className="text-coral hover:text-beige transition-colors">
                <Icon icon="lucide:bookmark" className="text-xl" />
              </button>
            </div>

            {/* Saved Job 2 */}
            <div className="border-t border-earth py-5 flex items-start justify-between gap-4 -mx-2 px-2 hover:bg-umber/5 transition-colors">
              <div>
                <h4 className="text-beige font-medium mb-1">Backend Engineer (Go)</h4>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm text-sage">FinTech Start</span>
                  <span className="text-xs text-umber">•</span>
                  <span className="text-xs text-sage">Hybrid, London</span>
                </div>
                <span className="inline-block text-[10px] uppercase tracking-wider border border-earth text-sage px-2 py-0.5 rounded-[2px]">Full-time</span>
              </div>
              <button className="text-coral hover:text-beige transition-colors">
                <Icon icon="lucide:bookmark" className="text-xl" />
              </button>
            </div>
             <div className="border-t border-earth"></div>
          </div>
          
          <div className="mt-8">
            <Link href="/developer/saved-jobs" className="w-full py-3 border border-earth text-beige text-xs uppercase tracking-wider rounded-[4px] hover:bg-umber transition-colors flex justify-center items-center gap-2">
              View All Saved Jobs
              <Icon icon="lucide:arrow-right" className="text-sm" />
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}
