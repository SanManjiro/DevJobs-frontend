import Link from "next/link";

export function Navbar() {
  return (
    <nav className="w-full border-b border-umber px-6 md:px-12 py-6 flex items-center justify-between sticky top-0 bg-matte z-50">
      <Link href="/" className="text-sage uppercase tracking-[0.2em] text-xs font-bold">
        DEVJOBS
      </Link>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-wide text-sage">
        <Link href="/jobs" className="hover:text-beige transition-colors">Offres</Link>
        <Link href="/companies" className="hover:text-beige transition-colors">Entreprises</Link>
      </div>
      <div className="flex items-center gap-6">
        <Link href="/login" className="text-xs font-bold uppercase text-sage hover:text-beige transition-colors hidden md:block">
          Connexion
        </Link>
        <Link href="/company/jobs/create" className="border border-coral text-coral px-4 py-2 rounded-[4px] text-xs font-bold uppercase tracking-widest hover:bg-coral hover:text-matte transition-colors">
          Publier une offre
        </Link>
      </div>
    </nav>
  );
}
