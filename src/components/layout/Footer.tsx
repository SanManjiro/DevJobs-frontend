import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-umber px-6 md:px-12 py-12 bg-matte mt-auto">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-umber">
          <div>
            <h4 className="font-bold uppercase text-beige text-sm mb-4 tracking-widest">DevJobs</h4>
            <p className="text-sage text-sm leading-relaxed">La plateforme pour développeurs en quête d&apos;opportunités d&apos;envergure.</p>
          </div>
          <div>
            <h4 className="font-bold uppercase text-beige text-xs mb-4 tracking-widest">Explorateur</h4>
            <ul className="space-y-2">
              <li><Link href="/jobs" className="text-sage text-sm hover:text-beige transition-colors">Offres</Link></li>
              <li><Link href="/companies" className="text-sage text-sm hover:text-beige transition-colors">Entreprises</Link></li>
              <li><Link href="#" className="text-sage text-sm hover:text-beige transition-colors">Tendances</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase text-beige text-xs mb-4 tracking-widest">Développeur</h4>
            <ul className="space-y-2">
              <li><Link href="/developer" className="text-sage text-sm hover:text-beige transition-colors">Dashboard</Link></li>
              <li><Link href="/developer/profile" className="text-sage text-sm hover:text-beige transition-colors">Profil</Link></li>
              <li><Link href="/developer/applications" className="text-sage text-sm hover:text-beige transition-colors">Candidatures</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase text-beige text-xs mb-4 tracking-widest">Entreprise</h4>
            <ul className="space-y-2">
              <li><Link href="/company/jobs/create" className="text-sage text-sm hover:text-beige transition-colors">Publier</Link></li>
              <li><Link href="/company/talents" className="text-sage text-sm hover:text-beige transition-colors">Talents</Link></li>
              <li><Link href="/company/pricing" className="text-sage text-sm hover:text-beige transition-colors">Tarifs</Link></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-umber text-xs uppercase tracking-widest">© 2026 DevJobs. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-6 md:mt-0">
            <Link href="#" className="text-sage text-xs hover:text-beige transition-colors uppercase tracking-widest">Privacy</Link>
            <Link href="#" className="text-sage text-xs hover:text-beige transition-colors uppercase tracking-widest">Terms</Link>
            <Link href="#" className="text-sage text-xs hover:text-beige transition-colors uppercase tracking-widest">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
