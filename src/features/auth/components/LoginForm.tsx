"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "../services/authService";
import { useAuthStore } from "../store/authStore";
import type { LoginPayload } from "../types";

export function LoginForm() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  
  const [formData, setFormData] = useState<LoginPayload>({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const data = await authService.login(formData);
      setAuth(data.user, data.token);
      
      // Redirect based on role
      if (data.user.role === "developer") router.push("/developer");
      else if (data.user.role === "company") router.push("/company");
      else if (data.user.role === "admin") router.push("/admin");
    } catch (err: unknown) {
      const axiosError = err as { response?: { data?: { message?: string } } };
      setError(axiosError.response?.data?.message || "Identifiants incorrects.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider: "google" | "github") => {
    // Dans une implémentation réelle, on redirigerait vers le endpoint Laravel :
    // window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/${provider}/redirect`;
    alert(`Redirection vers ${provider}... (À câbler avec le backend)`);
  };

  return (
    <div className="w-full max-w-[400px]">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-4 h-[1px] bg-coral"></div>
          <span className="text-sage uppercase text-[10px] font-bold tracking-widest">Portail Sécurisé</span>
          <div className="w-4 h-[1px] bg-coral"></div>
        </div>
        <h1 className="font-display font-bold uppercase tracking-tighter leading-super-tight text-5xl md:text-6xl text-beige mb-4">Connexion</h1>
        <p className="text-sage font-light text-sm">Accédez à votre espace exclusif.</p>
      </div>

      {error && (
        <div className="mb-6 border border-red-900/50 bg-red-950/20 p-4 rounded-[4px] flex items-start gap-3">
          <Icon icon="lucide:alert-circle" className="text-red-500 mt-0.5 flex-shrink-0" />
          <p className="text-red-400 text-sm font-light">{error}</p>
        </div>
      )}



      {/* Email Login Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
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
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Mot de passe</label>
            <Link href="/forgot-password" className="text-coral text-[10px] uppercase font-bold tracking-widest hover:text-beige transition-colors">Oublié ?</Link>
          </div>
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
        </div>

        <div className="flex items-center gap-3 pt-2">
          <div className="relative flex items-center justify-center w-5 h-5 border border-earth rounded-[4px] bg-transparent">
            <input type="checkbox" id="remember" className="peer w-full h-full opacity-0 cursor-pointer absolute z-10" />
            <div className="absolute inset-0 bg-coral opacity-0 peer-checked:opacity-100 transition-opacity rounded-[3px] m-[1px]"></div>
            <Icon icon="lucide:check" className="text-matte opacity-0 peer-checked:opacity-100 transition-opacity absolute pointer-events-none text-xs z-20" />
          </div>
          <label htmlFor="remember" className="text-sage text-sm font-light cursor-pointer select-none">Se souvenir de moi</label>
        </div>

        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full bg-coral text-matte font-bold uppercase text-sm h-14 rounded-[4px] hover:bg-beige transition-colors mt-8 tracking-widest flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? <Icon icon="lucide:loader-2" className="animate-spin text-lg" /> : "S'identifier"}
        </button>
      </form>

      <div className="flex items-center gap-4 my-8">
        <div className="flex-1 h-[1px] bg-umber"></div>
        <span className="text-[10px] uppercase tracking-widest text-sage">Ou continuer avec</span>
        <div className="flex-1 h-[1px] bg-umber"></div>
      </div>

      {/* Social Login */}
      <div className="space-y-3 mb-8">
        <button 
          onClick={() => handleSocialLogin("google")}
          type="button" 
          className="w-full h-12 flex items-center justify-center gap-3 border border-earth rounded-[4px] text-beige hover:bg-umber transition-colors"
        >
          <Icon icon="flat-color-icons:google" className="text-xl" />
          <span className="text-sm font-medium">Google</span>
        </button>
        <button 
          onClick={() => handleSocialLogin("github")}
          type="button" 
          className="w-full h-12 flex items-center justify-center gap-3 border border-earth rounded-[4px] text-beige hover:bg-umber transition-colors"
        >
          <Icon icon="mdi:github" className="text-xl" />
          <span className="text-sm font-medium">GitHub</span>
        </button>
      </div>

      <div className="mt-10 pt-8 border-t border-umber text-center">
        <p className="text-sage text-sm font-light">
          Nouveau sur le réseau ? 
          <Link href="/register" className="text-beige font-medium hover:text-coral transition-colors ml-1 uppercase tracking-wider text-[10px]">Demander un accès</Link>
        </p>
      </div>
    </div>
  );
}
