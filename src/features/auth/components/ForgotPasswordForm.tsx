"use client";

import Link from "next/link";
import { Icon } from "@iconify/react";
import { useState } from "react";
import { authService } from "../services/authService";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage(null);
    try {
      const response = await authService.forgotPassword({ email });
      setStatus("success");
      setMessage(response.message || "Lien de réinitialisation envoyé !");
    } catch (err: unknown) {
      const axiosError = err as { response?: { data?: { message?: string } } };
      setStatus("error");
      setMessage(axiosError.response?.data?.message || "Erreur lors de l'envoi.");
    }
  };

  if (status === "success") {
    return (
      <div className="w-full max-w-[400px] text-center">
        <div className="w-16 h-16 bg-green-900/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon icon="lucide:mail-check" className="text-3xl" />
        </div>
        <h1 className="font-display font-bold uppercase text-3xl text-beige mb-4">Email Envoyé</h1>
        <p className="text-sage font-light text-sm mb-8">{message}</p>
        <Link href="/login" className="w-full bg-coral text-matte font-bold uppercase text-sm h-14 rounded-[4px] hover:bg-beige transition-colors tracking-widest flex items-center justify-center">
          Retour à la connexion
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[400px]">
      <div className="mb-10 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-4 h-[1px] bg-coral"></div>
          <span className="text-sage uppercase text-[10px] font-bold tracking-widest">Récupération</span>
          <div className="w-4 h-[1px] bg-coral"></div>
        </div>
        <h1 className="font-display font-bold uppercase tracking-tighter leading-super-tight text-4xl md:text-5xl text-beige mb-4">Mot de passe oublié</h1>
        <p className="text-sage font-light text-sm">Entrez votre email pour recevoir un lien de réinitialisation sécurisé.</p>
      </div>

      {status === "error" && message && (
        <div className="mb-6 border border-red-900/50 bg-red-950/20 p-4 rounded-[4px] flex items-start gap-3">
          <Icon icon="lucide:alert-circle" className="text-red-500 mt-0.5 flex-shrink-0" />
          <p className="text-red-400 text-sm font-light">{message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="email" className="block text-sage uppercase tracking-widest text-[10px] font-bold">Adresse Email</label>
          <input 
            type="email" 
            id="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-transparent border border-earth rounded-[4px] px-4 h-14 text-beige placeholder:text-earth focus:outline-none focus:border-sage transition-colors font-light"
            placeholder="nom@domaine.com"
            required
            disabled={status === "loading"}
          />
        </div>

        <button 
          type="submit" 
          disabled={status === "loading"}
          className="w-full bg-coral text-matte font-bold uppercase text-sm h-14 rounded-[4px] hover:bg-beige transition-colors mt-8 tracking-widest flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "loading" ? <Icon icon="lucide:loader-2" className="animate-spin text-lg" /> : (
            <>Envoyer le lien <Icon icon="lucide:send" /></>
          )}
        </button>
      </form>

      <div className="mt-10 pt-8 border-t border-umber text-center">
        <Link href="/login" className="text-sage font-medium hover:text-coral transition-colors flex justify-center items-center gap-2 uppercase tracking-wider text-[10px]">
          <Icon icon="lucide:arrow-left" /> Retour à la connexion
        </Link>
      </div>
    </div>
  );
}
