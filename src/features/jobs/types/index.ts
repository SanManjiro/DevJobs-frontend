// Feature: Jobs — Types

export interface Job {
  id: number;
  company_id: number;
  title: string;
  description: string;
  location: string | null;
  type: "full_time" | "part_time" | "freelance" | "stage";
  remote: "on_site" | "remote" | "hybrid";
  salary_min: number | null;
  salary_max: number | null;
  experience_level: "junior" | "intermediaire" | "senior";
  status: "draft" | "published";
  expires_at: string | null;
  created_at: string;
  updated_at: string;
  // Relations
  company?: {
    id: number;
    name: string;
    company_profile?: {
      industry: string;
      website: string;
      logo_path: string | null;
      country: string;
      size: string;
    };
  };
  skills?: Array<{ id: number; name: string; pivot?: { required: boolean } }>;
}

export interface JobFilters {
  search?: string;
  type?: string;
  remote?: string;
  experience_level?: string;
  location?: string;
  skill?: string;
  salary_min?: number;
  salary_max?: number;
  page?: number;
}

export interface StoreJobPayload {
  title: string;
  description: string;
  location?: string;
  type: Job["type"];
  remote: Job["remote"];
  salary_min?: number;
  salary_max?: number;
  experience_level: Job["experience_level"];
  expires_at?: string;
  skill_ids?: number[];
}
