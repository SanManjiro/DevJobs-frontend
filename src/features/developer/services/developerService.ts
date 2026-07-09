import apiClient from "@/lib/api/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type { Application, DeveloperProfile, SavedJob, UpdateProfilePayload } from "../types";

export const developerService = {
  // Profile
  async getProfile(): Promise<DeveloperProfile> {
    const { data } = await apiClient.get<DeveloperProfile>(ENDPOINTS.DEVELOPER.PROFILE);
    return data;
  },

  async updateProfile(payload: UpdateProfilePayload): Promise<DeveloperProfile> {
    const { data } = await apiClient.put<DeveloperProfile>(ENDPOINTS.DEVELOPER.PROFILE, payload);
    return data;
  },

  // Applications
  async getApplications(): Promise<Application[]> {
    const { data } = await apiClient.get<Application[]>(ENDPOINTS.DEVELOPER.APPLICATIONS);
    return data;
  },

  async getApplication(id: number | string): Promise<Application> {
    const { data } = await apiClient.get<Application>(ENDPOINTS.DEVELOPER.APPLICATION(id));
    return data;
  },

  // Saved jobs
  async getSavedJobs(): Promise<SavedJob[]> {
    const { data } = await apiClient.get<SavedJob[]>(ENDPOINTS.DEVELOPER.SAVED_JOBS);
    return data;
  },

  async saveJob(jobId: number | string): Promise<void> {
    await apiClient.post(ENDPOINTS.DEVELOPER.SAVE_JOB(jobId));
  },

  async unsaveJob(jobId: number | string): Promise<void> {
    await apiClient.delete(ENDPOINTS.DEVELOPER.SAVE_JOB(jobId));
  },
};
