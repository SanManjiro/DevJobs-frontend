import { Icon } from "@iconify/react";

export function DeveloperSettingsPage() {
  return (
    <main className="p-6 md:p-10 lg:p-12 overflow-x-hidden max-w-[720px]">
      {/* Header */}
      <div className="mb-8">
        <div className="relative font-display font-bold uppercase tracking-tight leading-super-tight text-5xl md:text-[3.5vw] inline-block">
          <span className="cinematic-text-back">SETTINGS</span>
          <span className="cinematic-text-front">SETTINGS</span>
        </div>
      </div>
      <div className="h-[1px] w-full bg-umber mb-12"></div>

      {/* Section 1: Account */}
      <section className="pb-12 mb-12 border-b border-umber">
        <h3 className="text-beige font-display uppercase tracking-widest text-lg mb-8">Compte</h3>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="s-firstname" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Prénom</label>
              <input
                type="text"
                id="s-firstname"
                defaultValue="Jean"
                className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-12 text-beige focus:outline-none focus:border-sage transition-colors font-light"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="s-lastname" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Nom</label>
              <input
                type="text"
                id="s-lastname"
                defaultValue="Dupont"
                className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-12 text-beige focus:outline-none focus:border-sage transition-colors font-light"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="s-email" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Adresse Email</label>
            <input
              type="email"
              id="s-email"
              defaultValue="jean.dupont@example.com"
              className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-12 text-beige focus:outline-none focus:border-sage transition-colors font-light"
            />
          </div>
          <div className="flex justify-end">
            <button className="bg-coral text-matte font-bold uppercase text-xs tracking-widest px-8 h-12 rounded-[4px] hover:bg-beige transition-colors">
              Sauvegarder
            </button>
          </div>
        </div>
      </section>

      {/* Section 2: Password */}
      <section className="pb-12 mb-12 border-b border-umber">
        <h3 className="text-beige font-display uppercase tracking-widest text-lg mb-8">Sécurité</h3>
        <div className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="s-current-pass" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Mot de passe actuel</label>
            <input
              type="password"
              id="s-current-pass"
              placeholder="••••••••"
              className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-12 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="s-new-pass" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Nouveau mot de passe</label>
              <input
                type="password"
                id="s-new-pass"
                placeholder="••••••••"
                className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-12 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="s-confirm-pass" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Confirmer le mot de passe</label>
              <input
                type="password"
                id="s-confirm-pass"
                placeholder="••••••••"
                className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-12 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light"
              />
            </div>
          </div>
          <div className="flex justify-end">
            <button className="border border-earth text-sage font-bold uppercase text-xs tracking-widest px-8 h-12 rounded-[4px] hover:border-beige hover:text-beige transition-colors">
              Changer le mot de passe
            </button>
          </div>
        </div>
      </section>

      {/* Section 3: Notifications */}
      <section className="pb-12 mb-12 border-b border-umber">
        <h3 className="text-beige font-display uppercase tracking-widest text-lg mb-8">Notifications</h3>
        <div className="space-y-6">
          {[
            { id: "notif-1", label: "Nouvelles offres correspondant à mon profil", description: "Recevoir un email quand une offre correspond à vos compétences.", active: true },
            { id: "notif-2", label: "Mise à jour du statut de mes candidatures", description: "Être notifié quand une entreprise consulte ou répond à votre dossier.", active: true },
            { id: "notif-3", label: "Messages des recruteurs", description: "Recevoir une notification quand un recruteur vous envoie un message.", active: true },
            { id: "notif-4", label: "Newsletter hebdomadaire DevJobs", description: "Récapitulatif des tendances et offres de la semaine.", active: false },
          ].map((item) => (
            <div key={item.id} className="flex items-start justify-between gap-6 py-4 border-b border-umber last:border-b-0">
              <div className="flex-1">
                <p className="text-beige text-sm font-medium mb-1">{item.label}</p>
                <p className="text-sage text-xs font-light">{item.description}</p>
              </div>
              {/* Toggle */}
              <div className={`relative w-10 h-6 rounded-full transition-colors cursor-pointer flex-shrink-0 mt-0.5 ${item.active ? "bg-coral" : "bg-earth"}`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-matte transition-all ${item.active ? "left-5" : "left-1"}`}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Privacy */}
      <section className="pb-12 mb-12 border-b border-umber">
        <h3 className="text-beige font-display uppercase tracking-widest text-lg mb-8">Confidentialité</h3>
        <div className="space-y-6">
          {[
            { id: "priv-1", label: "Profil visible par les entreprises", description: "Les entreprises peuvent trouver votre profil lors de recherches de talents.", active: true },
            { id: "priv-2", label: "Afficher mon salaire actuel", description: "Permettre aux recruteurs de voir vos prétentions salariales.", active: false },
            { id: "priv-3", label: "Partager mes candidatures anonymement", description: "Votre identité est masquée jusqu'à votre acceptation.", active: true },
          ].map((item) => (
            <div key={item.id} className="flex items-start justify-between gap-6 py-4 border-b border-umber last:border-b-0">
              <div className="flex-1">
                <p className="text-beige text-sm font-medium mb-1">{item.label}</p>
                <p className="text-sage text-xs font-light">{item.description}</p>
              </div>
              <div className={`relative w-10 h-6 rounded-full transition-colors cursor-pointer flex-shrink-0 mt-0.5 ${item.active ? "bg-coral" : "bg-earth"}`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-matte transition-all ${item.active ? "left-5" : "left-1"}`}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Danger Zone */}
      <section>
        <h3 className="text-beige font-display uppercase tracking-widest text-lg mb-8">Zone de danger</h3>
        <div className="border border-red-900/30 rounded-[4px] p-6 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-beige text-sm font-medium mb-1">Exporter mes données</p>
              <p className="text-sage text-xs font-light">Télécharger une copie de toutes vos données personnelles.</p>
            </div>
            <button className="border border-earth text-sage text-xs uppercase tracking-wider px-6 py-2.5 rounded-[4px] hover:text-beige hover:border-beige transition-colors whitespace-nowrap flex items-center gap-2">
              <Icon icon="lucide:download" className="text-sm" />
              Exporter
            </button>
          </div>
          <div className="border-t border-red-900/20 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-red-400 text-sm font-medium mb-1">Supprimer mon compte</p>
              <p className="text-sage text-xs font-light">Cette action est irréversible. Toutes vos données seront effacées.</p>
            </div>
            <button className="border border-red-900/50 text-red-400 text-xs uppercase tracking-wider px-6 py-2.5 rounded-[4px] hover:bg-red-900/10 hover:border-red-900 transition-colors whitespace-nowrap">
              Supprimer le compte
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}
