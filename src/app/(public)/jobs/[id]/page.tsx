import { JobDetailPage } from "@/features/jobs/pages/JobDetailPage";

export const metadata = {
  title: "Détails de l'offre | DevJobs",
};

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <JobDetailPage id={id} />;
}
