import { authClient } from "./auth-client";

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const { data } = await authClient.token();
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  if (data?.token) headers.set("Authorization", `Bearer ${data.token}`);

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, { ...options, headers });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.message ?? "Request failed");
  return body as T;
}