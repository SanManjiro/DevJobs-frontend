import { CompanyProfilePage } from "@/features/company/pages/CompanyProfilePage";

export const metadata = {
  title: "Profil Entreprise | DevJobs",
};

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CompanyProfilePage id={id} />;
}
