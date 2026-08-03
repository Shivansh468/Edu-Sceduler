import { apiFetch } from "./api";

export interface Classroom {
  id: string;
  name: string;
  capacity: number;
  type: string;
  building: string;
  utilization?: number;
}

export const classroomService = {
  list: () => apiFetch<Classroom[]>("/classrooms"),
};
