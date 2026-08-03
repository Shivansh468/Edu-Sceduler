import { apiFetch } from "./api";

export interface AttendanceRow {
  department: string;
  percentage: number;
  presentToday: number;
  total: number;
}

export const attendanceService = {
  summary: () => apiFetch<AttendanceRow[]>("/attendance/summary"),
};
