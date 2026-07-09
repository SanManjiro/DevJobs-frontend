// Feature: Admin — Types

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: "developer" | "company" | "admin";
  is_active: boolean;
  created_at: string;
}

export interface AdminStats {
  total_developers: number;
  total_companies: number;
  total_jobs: number;
  total_applications: number;
}
