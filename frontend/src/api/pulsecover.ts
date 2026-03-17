import { api } from "./client";

export const pulsecoverApi = {
  login: async (payload: { email: string; password: string }) => (await api.post("/auth/login", payload)).data,
  register: async (payload: Record<string, unknown>) => (await api.post("/auth/register", payload)).data,
  dashboard: async (userId = "usr_001") => (await api.get(`/dashboard/${userId}`)).data,
  adminOverview: async () => (await api.get("/admin/overview")).data,
  quote: async (payload: Record<string, unknown>) => (await api.post("/insurance/quote", payload)).data,
  subscribe: async (payload: Record<string, unknown>) => (await api.post("/insurance/subscribe", payload)).data,
  claims: async (userId = "usr_001") => (await api.get(`/claims/${userId}`)).data,
  triggerClaim: async (payload: Record<string, unknown>) => (await api.post("/claims/trigger", payload)).data
};
