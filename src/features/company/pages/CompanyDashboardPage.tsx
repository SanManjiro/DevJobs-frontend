export function CompanyDashboardPage() {
  return (
    <div className="pb-12">
      {/* Page Title */}
      <header className="mb-16">
        <h1 className="font-display font-bold uppercase text-beige text-4xl md:text-[4vw] leading-[0.85] tracking-tight relative inline-block">
          <span className="cinematic-text-back">COMPANY DASHBOARD</span>
          <span className="cinematic-text-front">COMPANY DASHBOARD</span>
        </h1>
        <p className="font-light text-sage text-base mt-6">
          Welcome back, TechFlow Industries
        </p>
        <div className="w-full h-px bg-umber mt-8"></div>
      </header>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        <div className="border border-earth rounded-[4px] bg-transparent p-6 flex flex-col justify-center items-start">
          <div className="font-display font-bold uppercase text-rust text-[2.5rem] leading-[0.85] tracking-tight text-coral">
            12
          </div>
          <div className="font-normal text-sage text-xs uppercase tracking-widest mt-4">
            Applications received this month
          </div>
        </div>
        <div className="border border-earth rounded-[4px] bg-transparent p-6 flex flex-col justify-center items-start">
          <div className="font-display font-bold uppercase text-rust text-[2.5rem] leading-[0.85] tracking-tight text-coral">
            28
          </div>
          <div className="font-normal text-sage text-xs uppercase tracking-widest mt-4">
            Total active job offers
          </div>
        </div>
        <div className="border border-earth rounded-[4px] bg-transparent p-6 flex flex-col justify-center items-start">
          <div className="font-display font-bold uppercase text-rust text-[2.5rem] leading-[0.85] tracking-tight text-coral">
            5
          </div>
          <div className="font-normal text-sage text-xs uppercase tracking-widest mt-4">
            Offers expiring soon
          </div>
        </div>
      </section>

      {/* Recent Applications */}
      <section className="mb-20">
        <h2 className="font-display font-bold uppercase text-beige text-2xl leading-[0.85] tracking-tight relative inline-block mb-6">
          <span className="cinematic-text-back">RECENT APPLICATIONS</span>
          <span className="cinematic-text-front">RECENT APPLICATIONS</span>
        </h2>
        <div className="w-full h-px bg-umber mb-4"></div>
        
        <div className="flex flex-col">
          {/* Row 1 */}
          <div className="flex flex-col md:flex-row md:items-center justify-between py-4 border-b border-umber hover:bg-umber/5 transition-colors gap-2 md:gap-0 px-2 -mx-2">
            <div className="md:w-1/4 font-normal text-beige text-sm">Sarah Chen</div>
            <div className="md:w-2/4 font-light text-sage text-sm">Senior React Developer</div>
            <div className="md:w-1/4 flex justify-between items-center">
              <span className="font-light text-sage text-xs">2 hours ago</span>
              <span className="px-2 py-1 bg-umber text-beige border border-umber rounded-[4px] text-[10px] uppercase tracking-wider">
                PENDING
              </span>
            </div>
          </div>
          {/* Row 2 */}
          <div className="flex flex-col md:flex-row md:items-center justify-between py-4 border-b border-umber hover:bg-umber/5 transition-colors gap-2 md:gap-0 px-2 -mx-2">
            <div className="md:w-1/4 font-normal text-beige text-sm">Marcus Thompson</div>
            <div className="md:w-2/4 font-light text-sage text-sm">Full-Stack Node.js Engineer</div>
            <div className="md:w-1/4 flex justify-between items-center">
              <span className="font-light text-sage text-xs">5 hours ago</span>
              <span className="px-2 py-1 bg-sage text-matte rounded-[4px] text-[10px] uppercase tracking-wider font-medium">
                VIEWED
              </span>
            </div>
          </div>
          {/* Row 3 */}
          <div className="flex flex-col md:flex-row md:items-center justify-between py-4 border-b border-umber hover:bg-umber/5 transition-colors gap-2 md:gap-0 px-2 -mx-2">
            <div className="md:w-1/4 font-normal text-beige text-sm">Emma Rodriguez</div>
            <div className="md:w-2/4 font-light text-sage text-sm">DevOps Engineer (AWS)</div>
            <div className="md:w-1/4 flex justify-between items-center">
              <span className="font-light text-sage text-xs">1 day ago</span>
              <span className="px-2 py-1 bg-coral text-matte rounded-[4px] text-[10px] uppercase tracking-wider font-medium">
                ACCEPTED
              </span>
            </div>
          </div>
          {/* Row 4 */}
          <div className="flex flex-col md:flex-row md:items-center justify-between py-4 border-b border-umber hover:bg-umber/5 transition-colors gap-2 md:gap-0 px-2 -mx-2">
            <div className="md:w-1/4 font-normal text-beige text-sm">James Liu</div>
            <div className="md:w-2/4 font-light text-sage text-sm">Frontend Developer</div>
            <div className="md:w-1/4 flex justify-between items-center">
              <span className="font-light text-sage text-xs">2 days ago</span>
              <span className="px-2 py-1 bg-umber text-beige border border-umber rounded-[4px] text-[10px] uppercase tracking-wider">
                PENDING
              </span>
            </div>
          </div>
          {/* Row 5 */}
          <div className="flex flex-col md:flex-row md:items-center justify-between py-4 border-b border-umber hover:bg-umber/5 transition-colors gap-2 md:gap-0 px-2 -mx-2">
            <div className="md:w-1/4 font-normal text-beige text-sm">Nina Patel</div>
            <div className="md:w-2/4 font-light text-sage text-sm">Technical Lead</div>
            <div className="md:w-1/4 flex justify-between items-center">
              <span className="font-light text-sage text-xs">3 days ago</span>
              <span className="px-2 py-1 bg-sage text-matte rounded-[4px] text-[10px] uppercase tracking-wider font-medium">
                VIEWED
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Active Job Listings */}
      <section>
        <h2 className="font-display font-bold uppercase text-beige text-2xl leading-[0.85] tracking-tight relative inline-block mb-6">
          <span className="cinematic-text-back">YOUR ACTIVE OFFERS</span>
          <span className="cinematic-text-front">YOUR ACTIVE OFFERS</span>
        </h2>
        <div className="w-full h-px bg-umber mb-8"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="border border-earth rounded-[4px] bg-transparent p-5 flex flex-col">
            <h3 className="font-display font-bold uppercase text-beige text-xl leading-[0.85] tracking-tight mb-3">
              Senior React Developer
            </h3>
            <div className="flex gap-3 mb-4 font-normal text-xs uppercase tracking-wider">
              <span className="text-coral">FULL-TIME</span>
              <span className="text-sage">REMOTE</span>
            </div>
            <p className="font-light text-sage text-[13px] italic line-clamp-2 mb-6">
              &quot;Build next-gen web applications with modern React patterns&quot;
            </p>
            <div className="mt-auto">
              <div className="font-normal text-beige text-[13px] mb-4">
                #12 applications
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-2 px-4 border border-coral text-coral rounded-[4px] uppercase text-xs tracking-wider hover:opacity-80 transition-opacity">
                  EDIT
                </button>
                <button className="flex-1 py-2 px-4 bg-coral text-matte rounded-[4px] font-medium uppercase text-xs tracking-wider hover:opacity-80 transition-opacity">
                  UNPUBLISH
                </button>
              </div>
            </div>
          </div>
          {/* Card 2 */}
          <div className="border border-earth rounded-[4px] bg-transparent p-5 flex flex-col">
            <h3 className="font-display font-bold uppercase text-beige text-xl leading-[0.85] tracking-tight mb-3">
              Full-Stack Node.js Engineer
            </h3>
            <div className="flex gap-3 mb-4 font-normal text-xs uppercase tracking-wider">
              <span className="text-coral">FULL-TIME</span>
              <span className="text-sage">HYBRID</span>
            </div>
            <p className="font-light text-sage text-[13px] italic line-clamp-2 mb-6">
              &quot;Lead backend architecture for scalable SaaS platform&quot;
            </p>
            <div className="mt-auto">
              <div className="font-normal text-beige text-[13px] mb-4">
                #8 applications
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-2 px-4 border border-coral text-coral rounded-[4px] uppercase text-xs tracking-wider hover:opacity-80 transition-opacity">
                  EDIT
                </button>
                <button className="flex-1 py-2 px-4 bg-coral text-matte rounded-[4px] font-medium uppercase text-xs tracking-wider hover:opacity-80 transition-opacity">
                  UNPUBLISH
                </button>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="border border-earth rounded-[4px] bg-transparent p-5 flex flex-col">
            <h3 className="font-display font-bold uppercase text-beige text-xl leading-[0.85] tracking-tight mb-3">
              DevOps Engineer (AWS)
            </h3>
            <div className="flex gap-3 mb-4 font-normal text-xs uppercase tracking-wider">
              <span className="text-coral">FULL-TIME</span>
              <span className="text-sage">ON-SITE</span>
            </div>
            <p className="font-light text-sage text-[13px] italic line-clamp-2 mb-6">
              &quot;Infrastructure automation and cloud optimization&quot;
            </p>
            <div className="mt-auto">
              <div className="font-normal text-beige text-[13px] mb-4">
                #5 applications
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-2 px-4 border border-coral text-coral rounded-[4px] uppercase text-xs tracking-wider hover:opacity-80 transition-opacity">
                  EDIT
                </button>
                <button className="flex-1 py-2 px-4 bg-coral text-matte rounded-[4px] font-medium uppercase text-xs tracking-wider hover:opacity-80 transition-opacity">
                  UNPUBLISH
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
