// Placeholder barrel files for remaining features/services

// company/types
export interface CompanyProfile {
  id: number;
  user_id: number;
  description: string | null;
  industry: string | null;
  website: string | null;
  logo_path: string | null;
  country: string | null;
  size: string | null;
}

export interface CompanyApplication {
  id: number;
  developer_id: number;
  job_id: number;
  cover_letter: string | null;
  status: "pending" | "viewed" | "accepted" | "rejected";
  created_at: string;
  developer?: { id: number; name: string; email: string };
  job?: import("@/features/jobs/types").Job;
}

export interface Message {
  id: number;
  application_id: number;
  sender_id: number;
  body: string;
  read_at: string | null;
  created_at: string;
  sender?: { id: number; name: string; role: string };
}
