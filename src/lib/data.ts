import { useCallback, useEffect, useState } from "react";

export interface Project { id: string; placeholder?: boolean; title: string; category: string; description: string; tags: string[]; github: string; demo: string; image: string; readme?: string }
export interface Certificate { id: string; placeholder?: boolean; title: string; issuer: string; issueDate: string; credentialId: string; verifyUrl: string; file: string; fileType: string }
export interface Experience { id: string; placeholder?: boolean; type: string; title: string; org: string; start: string; end: string; description: string; link: string }
export interface Message { id: string; name: string; email: string; message: string; _created: number }
export interface Settings { email: string; github: string; linkedin: string; location: string; photo: string; resume: string }
export type Col = "projects" | "certificates" | "experience" | "messages";

export const adminKey = {
  get: () => localStorage.getItem("adminKey") ?? "",
  set: (v: string) => localStorage.setItem("adminKey", v),
};

export async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = { "X-Admin-Key": adminKey.get(), ...(init.headers as Record<string, string>) };
  if (init.body && !(init.body instanceof FormData)) headers["Content-Type"] = "application/json";
  const res = await fetch(`/api/site${path}`, { ...init, headers });
  if (!res.ok) {
    let msg = res.statusText;
    try { msg = (await res.json()).detail ?? msg; } catch { /* ignore */ }
    throw new Error(String(msg));
  }
  if (res.status === 204) return undefined as T;
  const ct = res.headers.get("content-type") ?? "";
  if (!ct.includes("application/json")) {
    throw new Error("Non-JSON response");
  }
  return res.json();
}

export function useCol<T>(col: Col) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const reload = useCallback(async () => {
    try { setItems(await call<T[]>(`/${col}`)); } catch { setItems([]); } finally { setLoading(false); }
  }, [col]);
  useEffect(() => { void reload(); }, [reload]);
  return { items, loading, reload };
}

export function useSettings() {
  const [s, setS] = useState<Settings>({ email: "", github: "", linkedin: "", location: "", photo: "", resume: "" });
  useEffect(() => { call<Settings>("/settings").then(setS).catch(() => {}); }, []);
  return s;
}

export function fmtDate(d: string) {
  if (!d) return "";
  const dt = new Date(d.length === 7 ? d + "-01" : d);
  if (isNaN(+dt)) return d;
  return dt.toLocaleDateString("en-GB", d.length === 7 ? { month: "short", year: "numeric" } : { day: "numeric", month: "short", year: "numeric" });
}
