// Mock API client. Designed to mirror a future Spring Boot REST integration.
// Swap `mockFetch` with a real fetch wrapper (baseURL + JWT) when wiring backend.

export interface ApiError {
  status: number;
  message: string;
}

const BASE_LATENCY = 280; // ms — simulate network

function delay<T>(value: T, ms = BASE_LATENCY): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export async function mockGet<T>(_endpoint: string, data: T): Promise<T> {
  // _endpoint kept in signature so call sites read like real REST calls
  return delay(structuredClone(data));
}

export async function mockPost<T, R>(_endpoint: string, _body: T, response: R): Promise<R> {
  return delay(structuredClone(response));
}

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("edusched.token");
}

export function setAuthToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) localStorage.setItem("edusched.token", token);
  else localStorage.removeItem("edusched.token");
}

// Future real fetch wrapper — kept for reference and easy switch-over.
export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getAuthToken();
  const res = await fetch(`http://localhost:5001/api${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers ?? {}),
    },
  });
  if (!res.ok) {
    const err: ApiError = { status: res.status, message: await res.text() };
    throw err;
  }
  return res.json() as Promise<T>;
}
