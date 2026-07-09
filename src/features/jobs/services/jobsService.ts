import apiClient from "@/lib/api/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type { Job, JobFilters, StoreJobPayload } from "../types";
import type { PaginatedResponse } from "@/types/api";

export const jobsService = {
  async list(filters: JobFilters = {}): Promise<PaginatedResponse<Job>> {
    const { data } = await apiClient.get<PaginatedResponse<Job>>(ENDPOINTS.JOBS.LIST, {
      params: filters,
    });
    return data;
  },

  async get(id: number | string): Promise<Job> {
    const { data } = await apiClient.get<Job>(ENDPOINTS.JOBS.DETAIL(id));
    return data;
  },

  async create(payload: StoreJobPayload): Promise<Job> {
    const { data } = await apiClient.post<Job>(ENDPOINTS.JOBS.LIST, payload);
    return data;
  },

  async update(id: number | string, payload: Partial<StoreJobPayload>): Promise<Job> {
    const { data } = await apiClient.put<Job>(ENDPOINTS.JOBS.DETAIL(id), payload);
    return data;
  },

  async delete(id: number | string): Promise<void> {
    await apiClient.delete(ENDPOINTS.JOBS.DETAIL(id));
  },

  async apply(jobId: number | string, coverLetter?: string): Promise<void> {
    await apiClient.post(ENDPOINTS.JOBS.APPLY(jobId), { cover_letter: coverLetter });
  },
};
