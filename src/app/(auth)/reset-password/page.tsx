import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Réinitialiser le mot de passe",
};

export default function ResetPasswordPage() {
  // Suspense is needed because ResetPasswordForm uses useSearchParams
  return (
    <Suspense fallback={<div className="text-sage text-sm">Chargement...</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
