import { Icon } from "@iconify/react";

export function ProfilePage() {
  return (
    <main className="w-full max-w-[800px] mx-auto px-6 py-16 md:py-24">
      {/* Header */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-2 h-2 rounded-full bg-coral"></div>
          <span className="text-sage text-xs font-medium uppercase tracking-widest">Developer Area</span>
        </div>
        <div className="relative font-display font-bold uppercase tracking-tight leading-super-tight text-5xl md:text-6xl">
          <div className="cinematic-text-back">COMPLETE YOUR PROFILE</div>
          <div className="cinematic-text-front">COMPLETE YOUR PROFILE</div>
        </div>
      </div>

      {/* Main Form */}
      <form className="flex flex-col">
        {/* Section 1: Basic Info */}
        <div className="pb-12 mb-12 border-b border-umber">
          <h3 className="text-beige font-display uppercase tracking-widest text-lg mb-8">Identity & Background</h3>
          
          <div className="space-y-6">
            {/* Bio */}
            <div>
              <label htmlFor="bio" className="block text-sage font-display uppercase tracking-widest text-xs mb-3">Short Bio</label>
              <textarea id="bio" rows={4} placeholder="Describe your engineering journey, what you build, and what you're looking for..." className="w-full bg-transparent border border-earth rounded-[4px] px-4 py-3 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light resize-none"></textarea>
              <div className="flex justify-between items-center mt-2">
                <span className="text-[10px] text-sage uppercase tracking-wider">Markdown supported</span>
                <span className="text-xs text-umber font-medium tracking-wider">0 / 500</span>
              </div>
            </div>

            {/* Grid: Location & Experience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="location" className="block text-sage font-display uppercase tracking-widest text-xs mb-3">Location</label>
                <div className="relative">
                  <Icon icon="lucide:map-pin" className="absolute left-4 top-1/2 -translate-y-1/2 text-earth text-lg" />
                  <input type="text" id="location" placeholder="e.g. Paris, Remote..." className="w-full bg-transparent border border-earth rounded-[4px] pl-12 pr-4 py-3 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light" />
                </div>
              </div>
              
              <div>
                <label htmlFor="experience" className="block text-sage font-display uppercase tracking-widest text-xs mb-3">Years of Experience</label>
                <div className="relative">
                  <select id="experience" defaultValue="" className="w-full bg-transparent border border-earth rounded-[4px] px-4 py-3 text-beige appearance-none focus:outline-none focus:border-sage transition-colors font-light cursor-pointer">
                    <option value="" disabled className="bg-matte text-earth">Select experience...</option>
                    <option value="0-1" className="bg-matte text-beige">0 - 1 year</option>
                    <option value="1-3" className="bg-matte text-beige">1 - 3 years</option>
                    <option value="3-5" className="bg-matte text-beige">3 - 5 years</option>
                    <option value="5-8" className="bg-matte text-beige">5 - 8 years</option>
                    <option value="8+" className="bg-matte text-beige">8+ years</option>
                  </select>
                  <Icon icon="lucide:chevron-down" className="absolute right-4 top-1/2 -translate-y-1/2 text-earth pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Grid: Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="github" className="block text-sage font-display uppercase tracking-widest text-xs mb-3 flex justify-between">
                  GitHub URL
                </label>
                <div className="relative">
                  <Icon icon="lucide:github" className="absolute left-4 top-1/2 -translate-y-1/2 text-earth text-lg" />
                  <input type="url" id="github" placeholder="https://github.com/username" className="w-full bg-transparent border border-earth rounded-[4px] pl-12 pr-4 py-3 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light" />
                </div>
              </div>

              <div>
                <label htmlFor="portfolio" className="block text-coral font-display uppercase tracking-widest text-xs mb-3 flex justify-between">
                  Portfolio URL
                </label>
                <div className="relative">
                  <Icon icon="lucide:globe" className="absolute left-4 top-1/2 -translate-y-1/2 text-coral text-lg" />
                  <input type="url" id="portfolio" placeholder="https://myportfolio.com" className="w-full bg-transparent border border-coral rounded-[4px] pl-12 pr-4 py-3 text-beige focus:outline-none font-light" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Skills */}
        <div className="pb-12 mb-12 border-b border-umber">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-beige font-display uppercase tracking-widest text-lg">Technical Arsenal</h3>
            <span className="text-xs text-umber uppercase tracking-widest">Max 15 skills</span>
          </div>
          
          {/* Add Skill Controls */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Icon icon="lucide:code-2" className="absolute left-4 top-1/2 -translate-y-1/2 text-earth text-lg" />
              <input type="text" placeholder="Add a technology (e.g. React, Go, Docker)" className="w-full bg-transparent border border-earth rounded-[4px] pl-12 pr-4 py-3 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light" />
            </div>
            
            <div className="flex gap-4">
              <div className="relative w-full md:w-40">
                <select defaultValue="mid" className="w-full h-full bg-transparent border border-earth rounded-[4px] px-4 py-3 text-beige appearance-none focus:outline-none focus:border-sage transition-colors font-light cursor-pointer">
                  <option value="junior" className="bg-matte text-beige">Junior</option>
                  <option value="mid" className="bg-matte text-beige">Intermediate</option>
                  <option value="senior" className="bg-matte text-beige">Senior</option>
                </select>
                <Icon icon="lucide:chevron-down" className="absolute right-4 top-1/2 -translate-y-1/2 text-earth pointer-events-none" />
              </div>
              
              <button type="button" className="bg-transparent border border-earth hover:border-coral hover:text-coral text-beige w-12 flex items-center justify-center rounded-[4px] transition-colors">
                <Icon icon="lucide:plus" className="text-xl" />
              </button>
            </div>
          </div>

          {/* Skills List */}
          <div className="flex flex-wrap gap-3">
            {[
              { name: "React", level: "Senior" },
              { name: "TypeScript", level: "Senior" },
              { name: "Node.js", level: "Intermediate" },
              { name: "Tailwind CSS", level: "Senior" },
              { name: "GraphQL", level: "Junior" },
            ].map(skill => (
              <div key={skill.name} className="inline-flex items-center gap-3 bg-transparent border border-umber pl-3 pr-2 py-1.5 rounded-[4px]">
                <span className="text-beige font-light text-sm">{skill.name}</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-sage border border-umber px-1.5 py-0.5 rounded-[2px]">{skill.level}</span>
                <button type="button" className="text-earth hover:text-coral transition-colors flex items-center justify-center">
                  <Icon icon="lucide:x" className="text-base" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Document */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-beige font-display uppercase tracking-widest text-lg">Curriculum Vitae</h3>
            <span className="text-xs text-umber uppercase tracking-widest">PDF only, Max 5MB</span>
          </div>

          {/* Upload Area */}
          <div className="relative w-full border border-dashed border-earth hover:border-sage rounded-[4px] bg-matte transition-colors cursor-pointer group">
            <input type="file" accept=".pdf" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
            <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
              <div className="w-12 h-12 rounded-[4px] border border-umber flex items-center justify-center mb-4 group-hover:border-sage transition-colors">
                <Icon icon="lucide:file-text" className="text-2xl text-sage group-hover:text-beige transition-colors" />
              </div>
              <h4 className="text-beige font-display uppercase tracking-widest text-sm mb-2">Upload your resume</h4>
              <p className="text-sage font-light text-sm max-w-sm">Drag and drop your PDF file here, or click to browse your computer.</p>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex flex-col md:flex-row items-center justify-end gap-4 pt-8 border-t border-umber">
          <button type="button" className="w-full md:w-auto bg-transparent border border-earth text-sage font-bold uppercase tracking-widest text-xs px-8 h-14 rounded-[4px] hover:border-beige hover:text-beige transition-colors">
            Cancel
          </button>
          <button type="submit" className="w-full md:w-auto bg-coral text-matte font-bold uppercase tracking-widest text-xs px-12 h-14 rounded-[4px] hover:bg-beige transition-colors flex items-center justify-center gap-3">
            Save Profile <Icon icon="lucide:arrow-right" />
          </button>
        </div>
      </form>
    </main>
  );
}
