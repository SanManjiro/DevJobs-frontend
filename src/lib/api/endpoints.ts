// Central API endpoint constants
export const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export const ENDPOINTS = {
  // Auth
  AUTH: {
    REGISTER:        `${API_BASE}/auth/register`,
    LOGIN:           `${API_BASE}/auth/login`,
    LOGOUT:          `${API_BASE}/auth/logout`,
    ME:              `${API_BASE}/auth/me`,
    FORGOT_PASSWORD: `${API_BASE}/auth/forgot-password`,
    RESET_PASSWORD:  `${API_BASE}/auth/reset-password`,
    CHANGE_PASSWORD: `${API_BASE}/auth/change-password`,
  },
  // Jobs
  JOBS: {
    LIST:   `${API_BASE}/jobs`,
    DETAIL: (id: number | string) => `${API_BASE}/jobs/${id}`,
    APPLY:  (id: number | string) => `${API_BASE}/jobs/${id}/apply`,
  },
  // Developer
  DEVELOPER: {
    PROFILE:         `${API_BASE}/profile/developer`,
    APPLICATIONS:    `${API_BASE}/applications`,
    APPLICATION:     (id: number | string) => `${API_BASE}/applications/${id}`,
    SAVED_JOBS:      `${API_BASE}/saved-jobs`,
    SAVE_JOB:        (id: number | string) => `${API_BASE}/saved-jobs/${id}`,
  },
  // Company
  COMPANY: {
    PROFILE:         `${API_BASE}/profile/company`,
    JOBS:            `${API_BASE}/company/jobs`,
    APPLICATIONS:    `${API_BASE}/company/applications`,
    APPLICATION:     (id: number | string) => `${API_BASE}/company/applications/${id}`,
    MESSAGES:        `${API_BASE}/messages`,
    THREAD:          (applicationId: number | string) => `${API_BASE}/messages/${applicationId}`,
  },
  // Admin
  ADMIN: {
    USERS:           `${API_BASE}/admin/users`,
    USER:            (id: number | string) => `${API_BASE}/admin/users/${id}`,
    JOBS:            `${API_BASE}/admin/jobs`,
    JOB:             (id: number | string) => `${API_BASE}/admin/jobs/${id}`,
    STATS:           `${API_BASE}/admin/stats`,
  },
} as const;
