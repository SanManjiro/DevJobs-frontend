"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authService } from "../services/authService";

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const emailParam = searchParams.get("email") || "";

  const [formData, setFormData] = useState({
    password: "",
    password_confirmation: "",
  });
  
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("Le lien de réinitialisation est invalide ou expiré.");
    }
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    setStatus("loading");
    setMessage(null);
    try {
      await authService.resetPassword({ 
        token, 
        email: emailParam, 
        password: formData.password, 
        password_confirmation: formData.password_confirmation 
      });
      setStatus("success");
      setMessage("Votre mot de passe a été modifié avec succès.");
      setTimeout(() => router.push("/login"), 3000);
    } catch (err: any) {
      setStatus("error");
      setMessage(err.response?.data?.message || "Erreur lors de la réinitialisation.");
    }
  };

  if (status === "success") {
    return (
      <div className="w-full max-w-[400px] text-center">
        <div className="w-16 h-16 bg-green-900/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon icon="lucide:check-circle-2" className="text-3xl" />
        </div>
        <h1 className="font-display font-bold uppercase text-3xl text-beige mb-4">Mot de passe modifié</h1>
        <p className="text-sage font-light text-sm mb-8">{message}</p>
        <p className="text-earth text-xs uppercase tracking-widest">Redirection en cours...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[400px]">
      <div className="mb-10 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-4 h-[1px] bg-coral"></div>
          <span className="text-sage uppercase text-[10px] font-bold tracking-widest">Sécurité</span>
          <div className="w-4 h-[1px] bg-coral"></div>
        </div>
        <h1 className="font-display font-bold uppercase tracking-tighter leading-super-tight text-4xl md:text-5xl text-beige mb-4">Nouveau mot de passe</h1>
        <p className="text-sage font-light text-sm">Créez un nouveau mot de passe fort pour votre compte.</p>
      </div>

      {status === "error" && message && (
        <div className="mb-6 border border-red-900/50 bg-red-950/20 p-4 rounded-[4px] flex items-start gap-3">
          <Icon icon="lucide:alert-circle" className="text-red-500 mt-0.5 flex-shrink-0" />
          <p className="text-red-400 text-sm font-light">{message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="new-password" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Nouveau mot de passe</label>
          <input 
            type="password" 
            id="new-password" 
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-14 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light"
            placeholder="••••••••"
            required
            disabled={status === "loading" || !token}
          />
          <p className="text-earth text-[10px] uppercase tracking-wider mt-1">Min. 8 caractères</p>
        </div>

        <div className="space-y-2">
          <label htmlFor="confirm-password" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Confirmer le mot de passe</label>
          <input 
            type="password" 
            id="confirm-password"
            value={formData.password_confirmation}
            onChange={(e) => setFormData({ ...formData, password_confirmation: e.target.value })}
            className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-14 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light"
            placeholder="••••••••"
            required
            disabled={status === "loading" || !token}
          />
        </div>

        <button 
          type="submit" 
          disabled={status === "loading" || !token}
          className="w-full bg-coral text-matte font-bold uppercase text-sm h-14 rounded-[4px] hover:bg-beige transition-colors mt-8 tracking-widest flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "loading" ? <Icon icon="lucide:loader-2" className="animate-spin text-lg" /> : (
            <>Sauvegarder <Icon icon="lucide:check" /></>
          )}
        </button>
      </form>
    </div>
  );
}
