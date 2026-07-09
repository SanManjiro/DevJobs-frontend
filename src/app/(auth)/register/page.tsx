import { RegisterForm } from "@/features/auth/components/RegisterForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inscription",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
