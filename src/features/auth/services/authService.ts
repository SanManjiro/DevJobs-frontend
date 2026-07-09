import apiClient from "@/lib/api/client";
import { ENDPOINTS } from "@/lib/api/endpoints";
import type { AuthResponse, LoginPayload, RegisterPayload, ForgotPasswordPayload, ResetPasswordPayload } from "../types";

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const { data } = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH.LOGIN, payload);
    return data;
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const { data } = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH.REGISTER, payload);
    return data;
  },

  async logout(): Promise<void> {
    await apiClient.post(ENDPOINTS.AUTH.LOGOUT);
  },

  async me(): Promise<AuthResponse["user"]> {
    const { data } = await apiClient.get(ENDPOINTS.AUTH.ME);
    return data;
  },

  async forgotPassword(payload: ForgotPasswordPayload): Promise<{ message: string }> {
    const { data } = await apiClient.post(ENDPOINTS.AUTH.FORGOT_PASSWORD, payload);
    return data;
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<{ message: string }> {
    const { data } = await apiClient.post(ENDPOINTS.AUTH.RESET_PASSWORD, payload);
    return data;
  },
};
