export function JobOfferEditorPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12">
      
      {/* Form Section (Left 2/3) */}
      <div className="md:col-span-2">
          <header className="mb-12">
            <h1 className="font-display font-bold uppercase text-beige text-4xl md:text-[3.5vw] leading-[0.85] tracking-tight relative inline-block">
              <span className="cinematic-text-back">EDIT LISTING</span>
              <span className="cinematic-text-front">EDIT LISTING</span>
            </h1>
            <p className="font-light text-sage text-sm mt-6 uppercase tracking-widest">
              Refine role requirements and visibility
            </p>
            <div className="w-full h-px bg-umber mt-8"></div>
          </header>

          <form className="space-y-8">
              
              {/* Core Details */}
              <div className="space-y-6">
                  <div>
                      <label className="block font-medium text-sage text-[10px] uppercase tracking-widest mb-2">Job Title</label>
                      <input type="text" defaultValue="Senior React Developer" className="w-full p-4 text-sm font-medium uppercase tracking-wide bg-transparent border border-earth rounded-[4px] text-beige outline-none focus:border-coral transition-colors placeholder:text-sage placeholder:opacity-50" />
                  </div>
                  <div>
                      <label className="block font-medium text-sage text-[10px] uppercase tracking-widest mb-2">Job Description</label>
                      <textarea rows={6} defaultValue="Build next-gen web applications with modern React patterns. You will be responsible for architecture, performance optimization, and leading a small team of frontend engineers." className="w-full p-4 text-sm font-light leading-relaxed bg-transparent border border-earth rounded-[4px] text-beige outline-none focus:border-coral transition-colors placeholder:text-sage placeholder:opacity-50"></textarea>
                  </div>
              </div>

              <div className="w-full h-px bg-umber"></div>

              {/* Requirements & Logistics */}
              <div className="grid grid-cols-2 gap-6">
                  <div>
                      <label className="block font-medium text-sage text-[10px] uppercase tracking-widest mb-2">Job Type</label>
                      <select defaultValue="FULL-TIME" className="w-full p-4 text-xs uppercase tracking-wider bg-transparent border border-earth rounded-[4px] text-beige outline-none focus:border-coral transition-colors">
                          <option className="bg-matte text-beige">FULL-TIME</option>
                          <option className="bg-matte text-beige">PART-TIME</option>
                          <option className="bg-matte text-beige">CONTRACT</option>
                      </select>
                  </div>
                  <div>
                      <label className="block font-medium text-sage text-[10px] uppercase tracking-widest mb-2">Employment Mode</label>
                      <select defaultValue="REMOTE" className="w-full p-4 text-xs uppercase tracking-wider bg-transparent border border-earth rounded-[4px] text-beige outline-none focus:border-coral transition-colors">
                          <option className="bg-matte text-beige">REMOTE</option>
                          <option className="bg-matte text-beige">HYBRID</option>
                          <option className="bg-matte text-beige">ON-SITE</option>
                      </select>
                  </div>
                  <div>
                      <label className="block font-medium text-sage text-[10px] uppercase tracking-widest mb-2">Location</label>
                      <input type="text" defaultValue="San Francisco, CA" className="w-full p-4 text-xs uppercase tracking-wider bg-transparent border border-earth rounded-[4px] text-beige outline-none focus:border-coral transition-colors" />
                  </div>
                  <div className="flex gap-4">
                      <div className="flex-1">
                          <label className="block font-medium text-sage text-[10px] uppercase tracking-widest mb-2">Min Salary</label>
                          <input type="text" defaultValue="$120,000" className="w-full p-4 text-xs uppercase tracking-wider bg-transparent border border-earth rounded-[4px] text-beige outline-none focus:border-coral transition-colors" />
                      </div>
                      <div className="flex-1">
                          <label className="block font-medium text-sage text-[10px] uppercase tracking-widest mb-2">Max Salary</label>
                          <input type="text" defaultValue="$160,000" className="w-full p-4 text-xs uppercase tracking-wider bg-transparent border border-earth rounded-[4px] text-beige outline-none focus:border-coral transition-colors" />
                      </div>
                  </div>
              </div>

              <div className="w-full h-px bg-umber"></div>

              {/* Tags */}
              <div>
                  <label className="block font-medium text-sage text-[10px] uppercase tracking-widest mb-4">Requirements & Skills (Tags)</label>
                  <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-3 py-1 border border-earth text-beige rounded-[4px] text-[10px] uppercase tracking-wider flex items-center gap-2">
                          React <button type="button" className="text-coral hover:text-red-500">×</button>
                      </span>
                      <span className="px-3 py-1 border border-earth text-beige rounded-[4px] text-[10px] uppercase tracking-wider flex items-center gap-2">
                          TypeScript <button type="button" className="text-coral hover:text-red-500">×</button>
                      </span>
                      <span className="px-3 py-1 border border-earth text-beige rounded-[4px] text-[10px] uppercase tracking-wider flex items-center gap-2">
                          Next.js <button type="button" className="text-coral hover:text-red-500">×</button>
                      </span>
                  </div>
                  <div className="flex gap-2">
                      <input type="text" placeholder="Add skill..." className="flex-1 p-3 text-xs uppercase tracking-wider bg-transparent border border-earth rounded-[4px] text-beige outline-none focus:border-coral transition-colors" />
                      <button type="button" className="px-6 py-3 border border-coral text-coral rounded-[4px] uppercase text-[10px] tracking-wider hover:bg-coral hover:text-matte transition-colors">
                          ADD
                      </button>
                  </div>
              </div>

          </form>
      </div>

      {/* Sidebar (Right 1/3) */}
      <aside className="md:col-span-1">
          <div className="sticky top-32">
              <div className="border border-earth rounded-[4px] p-6 mb-6">
                  <h3 className="font-display font-bold uppercase text-beige text-lg leading-[0.85] tracking-tight mb-6 relative inline-block">
                      <span className="cinematic-text-back">ACTIONS</span>
                      <span className="cinematic-text-front">ACTIONS</span>
                  </h3>
                  <div className="flex flex-col gap-4">
                      <button className="w-full py-4 px-6 bg-coral text-matte rounded-[4px] font-medium uppercase text-xs tracking-wider hover:opacity-80 transition-opacity">
                          PUBLISH CHANGES
                      </button>
                      <button className="w-full py-4 px-6 border border-coral text-coral rounded-[4px] uppercase text-xs tracking-wider hover:opacity-80 transition-opacity">
                          SAVE AS DRAFT
                      </button>
                      <button className="w-full py-3 px-6 text-sage rounded-[4px] uppercase text-[10px] tracking-widest hover:text-red-400 transition-colors mt-4">
                          DELETE OFFER
                      </button>
                  </div>
              </div>

              <div className="border border-earth rounded-[4px] p-6 bg-umber/10">
                  <h3 className="font-medium text-sage text-[10px] uppercase tracking-widest mb-4">
                      CURRENT STATUS
                  </h3>
                  <div className="flex items-center justify-between mb-4">
                      <span className="font-light text-beige text-sm">Visibility</span>
                      <span className="px-2 py-1 bg-sage text-matte rounded-[4px] text-[10px] uppercase tracking-wider font-medium">
                          PUBLISHED
                      </span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                      <span className="font-light text-beige text-sm">Posted</span>
                      <span className="text-sage text-xs uppercase tracking-wider">
                          12 Days Ago
                      </span>
                  </div>
                  <div className="flex items-center justify-between">
                      <span className="font-light text-beige text-sm">Applications</span>
                      <span className="text-coral font-medium text-sm">
                          12
                      </span>
                  </div>
              </div>
          </div>
      </aside>

    </div>
  );
}
