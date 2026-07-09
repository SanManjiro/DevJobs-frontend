// Feature: Developer — Types

export interface DeveloperProfile {
  id: number;
  user_id: number;
  bio: string | null;
  location: string | null;
  github_url: string | null;
  portfolio_url: string | null;
  cv_path: string | null;
  years_experience: number | null;
  skills?: Array<{ id: number; name: string; pivot?: { level: string } }>;
}

export interface Application {
  id: number;
  developer_id: number;
  job_id: number;
  cover_letter: string | null;
  status: "pending" | "viewed" | "accepted" | "rejected";
  created_at: string;
  updated_at: string;
  // Relations
  job?: import("@/features/jobs/types").Job;
}

export interface SavedJob {
  id: number;
  pivot?: { created_at: string };
  // Relations
  job?: import("@/features/jobs/types").Job;
}

export interface UpdateProfilePayload {
  bio?: string;
  location?: string;
  github_url?: string;
  portfolio_url?: string;
  years_experience?: number;
  skill_ids?: number[];
}
