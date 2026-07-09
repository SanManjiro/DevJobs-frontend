"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "../services/authService";
import { useAuthStore } from "../store/authStore";
import type { RegisterPayload } from "../types";

export function RegisterForm() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [role, setRole] = useState<"developer" | "company">("developer");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const name = role === "developer" 
        ? `${formData.firstName} ${formData.lastName}`
        : formData.companyName;

      const payload: RegisterPayload = {
        name,
        email: formData.email,
        password: formData.password,
        password_confirmation: formData.password_confirmation,
        role,
      };

      const data = await authService.register(payload);
      setAuth(data.user, data.token);
      
      if (data.user.role === "developer") router.push("/developer");
      else router.push("/company");
    } catch (err: unknown) {
      const axiosError = err as { response?: { data?: { message?: string } } };
      setError(axiosError.response?.data?.message || "Une erreur est survenue.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider: "google" | "github") => {
    alert(`Redirection vers ${provider}... (À câbler avec le backend)`);
  };

  return (
    <div className="w-full max-w-[480px]">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-4 h-[1px] bg-coral"></div>
          <span className="text-sage uppercase text-[10px] font-bold tracking-widest">Nouveau Membre</span>
          <div className="w-4 h-[1px] bg-coral"></div>
        </div>
        <h1 className="font-display font-bold uppercase tracking-tighter leading-super-tight text-5xl md:text-6xl text-beige mb-4">Inscription</h1>
        <p className="text-sage font-light text-sm">Rejoignez le réseau et accédez aux meilleures opportunités tech.</p>
      </div>

      {error && (
        <div className="mb-6 border border-red-900/50 bg-red-950/20 p-4 rounded-[4px] flex items-start gap-3">
          <Icon icon="lucide:alert-circle" className="text-red-500 mt-0.5 flex-shrink-0" />
          <p className="text-red-400 text-sm font-light">{error}</p>
        </div>
      )}



      {/* Role Selector */}
      <div className="mb-8">
        <label className="block text-sage uppercase tracking-widest text-[10px] font-bold mb-3">Je suis</label>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setRole("developer")}
            className={`flex flex-col items-center gap-3 p-5 border rounded-[4px] transition-all cursor-pointer ${
              role === "developer" ? "border-coral bg-coral/5 text-beige" : "border-earth text-sage hover:border-sage hover:text-beige"
            }`}
          >
            <Icon icon="lucide:code-2" className={`text-2xl ${role === "developer" ? "text-coral" : ""}`} />
            <div className="text-center">
              <span className="block text-xs uppercase font-bold tracking-widest">Développeur</span>
              <span className="block text-[10px] font-light mt-1 opacity-70">Je cherche un poste</span>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setRole("company")}
            className={`flex flex-col items-center gap-3 p-5 border rounded-[4px] transition-all cursor-pointer ${
              role === "company" ? "border-coral bg-coral/5 text-beige" : "border-earth text-sage hover:border-sage hover:text-beige"
            }`}
          >
            <Icon icon="lucide:building-2" className={`text-2xl ${role === "company" ? "text-coral" : ""}`} />
            <div className="text-center">
              <span className="block text-xs uppercase font-bold tracking-widest">Entreprise</span>
              <span className="block text-[10px] font-light mt-1 opacity-70">Je recrute des talents</span>
            </div>
          </button>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {role === "developer" ? (
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="first_name" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Prénom</label>
              <input 
                type="text" 
                id="first_name" 
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-14 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light"
                placeholder="John"
                required
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="last_name" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Nom</label>
              <input 
                type="text" 
                id="last_name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-14 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light"
                placeholder="Doe"
                required
                disabled={isLoading}
              />
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <label htmlFor="company_name" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Nom de l&apos;entreprise</label>
            <input 
              type="text" 
              id="company_name"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-14 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light"
              placeholder="Acme Corp"
              required
              disabled={isLoading}
            />
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="email" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Adresse Email</label>
          <input 
            type="email" 
            id="email" 
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-14 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light"
            placeholder="nom@domaine.com"
            required
            disabled={isLoading}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Mot de passe</label>
          <input 
            type="password" 
            id="password" 
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-14 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light"
            placeholder="••••••••"
            required
            disabled={isLoading}
          />
          <p className="text-earth text-[10px] uppercase tracking-wider mt-1">Min. 8 caractères</p>
        </div>

        <div className="space-y-2">
          <label htmlFor="password_confirmation" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Confirmer le mot de passe</label>
          <input 
            type="password" 
            id="password_confirmation" 
            value={formData.password_confirmation}
            onChange={(e) => setFormData({ ...formData, password_confirmation: e.target.value })}
            className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-14 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light"
            placeholder="••••••••"
            required
            disabled={isLoading}
          />
        </div>

        <div className="flex items-start gap-3 pt-2">
          <div className="relative flex items-center justify-center w-5 h-5 border border-earth rounded-[4px] bg-transparent mt-0.5 flex-shrink-0">
            <input type="checkbox" id="terms" className="peer w-full h-full opacity-0 cursor-pointer absolute z-10" required />
            <div className="absolute inset-0 bg-coral opacity-0 peer-checked:opacity-100 transition-opacity rounded-[3px] m-[1px]"></div>
            <Icon icon="lucide:check" className="text-matte opacity-0 peer-checked:opacity-100 transition-opacity absolute pointer-events-none text-xs z-20" />
          </div>
          <label htmlFor="terms" className="text-sage text-sm font-light cursor-pointer select-none leading-snug">
            J&apos;accepte les <Link href="#" className="text-coral hover:text-beige transition-colors">conditions d&apos;utilisation</Link> et la <Link href="#" className="text-coral hover:text-beige transition-colors">politique de confidentialité</Link>
          </label>
        </div>

        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full bg-coral text-matte font-bold uppercase text-sm h-14 rounded-[4px] hover:bg-beige transition-colors mt-8 tracking-widest flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? <Icon icon="lucide:loader-2" className="animate-spin text-lg" /> : (
            <>Créer mon compte <Icon icon="lucide:arrow-right" /></>
          )}
        </button>

      </form>

      <div className="flex items-center gap-4 my-8">
        <div className="flex-1 h-[1px] bg-umber"></div>
        <span className="text-[10px] uppercase tracking-widest text-sage">Ou continuer avec</span>
        <div className="flex-1 h-[1px] bg-umber"></div>
      </div>

      {/* Social Login */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <button 
          onClick={() => handleSocialLogin("google")}
          type="button" 
          className="h-12 flex items-center justify-center gap-2 border border-earth rounded-[4px] text-beige hover:bg-umber transition-colors"
        >
          <Icon icon="flat-color-icons:google" className="text-lg" />
          <span className="text-xs font-medium">Google</span>
        </button>
        <button 
          onClick={() => handleSocialLogin("github")}
          type="button" 
          className="h-12 flex items-center justify-center gap-2 border border-earth rounded-[4px] text-beige hover:bg-umber transition-colors"
        >
          <Icon icon="mdi:github" className="text-lg" />
          <span className="text-xs font-medium">GitHub</span>
        </button>
      </div>

      <div className="mt-10 pt-8 border-t border-umber text-center">
        <p className="text-sage text-sm font-light">
          Déjà inscrit ? 
          <Link href="/login" className="text-beige font-medium hover:text-coral transition-colors ml-1 uppercase tracking-wider text-[10px]">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}
