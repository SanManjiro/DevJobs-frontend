import axios from "axios";
import { API_BASE } from "./endpoints";

/**
 * Central Axios instance.
 * - Base URL from env
 * - Automatically attaches Bearer token from localStorage
 * - Handles 401 globally (clears token + redirects to /login)
 */
const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request interceptor — attach token
apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("devjobs_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Response interceptor — handle 401
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("devjobs_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default apiClient;
