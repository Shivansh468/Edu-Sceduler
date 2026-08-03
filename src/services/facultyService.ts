import { apiFetch } from "./api";

export interface Faculty {
  id: string;
  userId?: string;
  name: string;
  email: string;
  department: string;
  weeklyLoad?: number;
  maxLoad?: number;
  availability?: number;
  initials?: string;
  subjects?: string[];
}

export const facultyService = {
  list: () => apiFetch<Faculty[]>("/faculty"),
  byId: (id: string) => apiFetch<Faculty | undefined>(`/faculty/${id}`),
};
