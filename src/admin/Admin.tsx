import { useState } from "react";
import { Plus, Pencil, Trash2, Upload, ArrowLeft, X } from "lucide-react";
import { call, useCol, useSettings, adminKey, type Col, type Settings } from "../lib/data";

type F = { key: string; label: string; type?: "text" | "textarea" | "date" | "month" | "select" | "tags" | "file" | "image"; options?: string[]; hint?: string };
const CONFIG: Record<string, { title: string; fields: F[]; empty: Record<string, unknown> }> = {
  projects: {
    title: "Projects",
    empty: { title: "", category: "", description: "", tags: [], github: "", demo: "", image: "", readme: "" },
    fields: [
      { key: "title", label: "Title" }, { key: "category", label: "Category (e.g. AI / ML, Web)" },
      { key: "description", label: "Description", type: "textarea" }, { key: "tags", label: "Tech tags", type: "tags", hint: "Comma separated" },
      { key: "github", label: "GitHub URL" }, { key: "demo", label: "Live demo URL" }, { key: "image", label: "Cover image", type: "image" },
      { key: "readme", label: "README (Markdown)", type: "textarea" },
    ],
  },
  certificates: {
    title: "Certificates",
    empty: { title: "", issuer: "", issueDate: "", credentialId: "", verifyUrl: "", file: "", fileType: "" },
    fields: [
      { key: "title", label: "Certificate title" }, { key: "issuer", label: "Issuing organisation" }, { key: "issueDate", label: "Issue date", type: "date" },
      { key: "credentialId", label: "Credential ID (optional)" }, { key: "verifyUrl", label: "Verification link" }, { key: "file", label: "Certificate image or PDF", type: "file" },
    ],
  },
  experience: {
    title: "Experience",
    empty: { type: "Internship", title: "", org: "", start: "", end: "", description: "", link: "" },
    fields: [
      { key: "type", label: "Type", type: "select", options: ["Internship", "Hackathon", "Workshop", "Achievement"] }, { key: "title", label: "Title" }, { key: "org", label: "Organisation" },
      { key: "start", label: "Start", type: "month" }, { key: "end", label: "End (leave empty if single date)", type: "month" },
      { key: "description", label: "Description", type: "textarea" }, { key: "link", label: "Link (optional)" },
    ],
  },
};
const inp = "w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-sm outline-none focus:border-lime-300";

function Editor({ col, item, onClose }: { col: Col; item: Record<string, unknown>; onClose: (saved: boolean) => void }) {
  const cfg = CONFIG[col];
  const [v, setV] = useState<Record<string, unknown>>(item);
  const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const set = (k: string, val: unknown) => setV((o) => ({ ...o, [k]: val }));
  async function up(f: File, key: string) {
    setBusy(true); setErr("");
    try {
      const fd = new FormData(); fd.append("file", f);
      const r = await call<{ url: string; kind: string }>("/upload", { method: "POST", body: fd });
      set(key, r.url); if (key === "file") set("fileType", r.kind);
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }
  async function save() {
    setBusy(true); setErr("");
    try {
      const body = JSON.stringify({ ...v, placeholder: false });
      if (item.id) await call(`/${col}/${item.id}`, { method: "PUT", body }); else await call(`/${col}`, { method: "POST", body });
      onClose(true);
    } catch (e) { setErr((e as Error).message); setBusy(false); }
  }
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-[#262045] p-5">
        <div className="mb-4 flex items-center justify-between"><h3 className="font-bold">{item.id ? "Edit" : "Add"} {cfg.title.toLowerCase().replace(/s$/, "")}</h3><button onClick={() => onClose(false)} aria-label="Close"><X size={18} /></button></div>
        <div className="space-y-3">
          {cfg.fields.map((f) => (
            <label key={f.key} className="block text-xs font-semibold text-white/70">{f.label}
              {f.type === "textarea" ? <textarea rows={4} className={`${inp} mt-1`} value={String(v[f.key] ?? "")} onChange={(e) => set(f.key, e.target.value)} />
                : f.type === "select" ? <select className={`${inp} mt-1`} value={String(v[f.key] ?? "")} onChange={(e) => set(f.key, e.target.value)}>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
                : f.type === "tags" ? <input className={`${inp} mt-1`} value={(v[f.key] as string[] ?? []).join(", ")} onChange={(e) => set(f.key, e.target.value.split(",").map((x) => x.trim()).filter(Boolean))} placeholder={f.hint} />
                : f.type === "file" || f.type === "image" ? (
                  <div className="mt-1 flex items-center gap-3">
                    <span className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-white/30 px-3 py-2"><Upload size={14} /> Choose file
                      <input type="file" className="hidden" accept={f.type === "image" ? "image/*" : "image/*,application/pdf"} onChange={(e) => e.target.files?.[0] && up(e.target.files[0], f.key)} /></span>
                    {v[f.key] ? <span className="truncate text-lime-300">Uploaded ✓</span> : null}
                  </div>)
                : <input type={f.type ?? "text"} className={`${inp} mt-1`} value={String(v[f.key] ?? "")} onChange={(e) => set(f.key, e.target.value)} />}
            </label>
          ))}
        </div>
        {err && <p className="mt-3 text-sm text-red-300">{err}</p>}
        <button disabled={busy} onClick={save} className="mt-5 w-full rounded-xl bg-lime-300 py-2.5 font-bold text-[#221b3d] disabled:opacity-50">{busy ? "Working…" : "Save"}</button>
      </div>
    </div>
  );
}

function List({ col }: { col: Col }) {
  const { items, reload } = useCol<Record<string, unknown>>(col);
  const [edit, setEdit] = useState<Record<string, unknown> | null>(null);
  const cfg = CONFIG[col];
  return (
    <div>
      <button onClick={() => setEdit(cfg.empty)} className="mb-4 flex items-center gap-2 rounded-xl bg-lime-300 px-4 py-2 text-sm font-bold text-[#221b3d]"><Plus size={16} /> Add new</button>
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={String(it.id)} className="flex items-center justify-between gap-3 rounded-xl bg-white/5 p-3">
            <div className="min-w-0"><p className="truncate font-semibold">{String(it.title)}{it.placeholder ? <span className="ml-2 rounded bg-white/15 px-1.5 text-[10px]">placeholder</span> : null}</p><p className="truncate text-xs text-white/50">{String(it.category ?? it.issuer ?? it.type ?? "")}</p></div>
            <div className="flex shrink-0 gap-2">
              <button aria-label="Edit" onClick={() => setEdit(it)} className="rounded-lg bg-white/10 p-2"><Pencil size={14} /></button>
              <button aria-label="Delete" onClick={async () => { if (confirm("Delete this item?")) { await call(`/${col}/${it.id}`, { method: "DELETE" }); reload(); } }} className="rounded-lg bg-red-400/20 p-2 text-red-300"><Trash2 size={14} /></button>
            </div>
          </li>
        ))}
        {!items.length && <p className="text-white/50">Nothing here yet.</p>}
      </ul>
      {edit && <Editor col={col} item={edit} onClose={(s) => { setEdit(null); if (s) reload(); }} />}
    </div>
  );
}

function Messages() {
  const { items, reload } = useCol<{ id: string; name: string; email: string; message: string; _created: number }>("messages");
  return (
    <ul className="space-y-3">
      {items.map((m) => (
        <li key={m.id} className="rounded-xl bg-white/5 p-4">
          <div className="flex justify-between gap-2"><p className="font-semibold">{m.name} <a className="text-lime-300" href={`mailto:${m.email}`}>{m.email}</a></p>
            <button aria-label="Delete" onClick={async () => { await call(`/messages/${m.id}`, { method: "DELETE" }); reload(); }} className="text-red-300"><Trash2 size={14} /></button></div>
          <p className="mt-2 whitespace-pre-wrap text-sm text-white/80">{m.message}</p>
          <p className="mt-2 text-xs text-white/40">{new Date(m._created * 1000).toLocaleString()}</p>
        </li>
      ))}
      {!items.length && <p className="text-white/50">No messages yet.</p>}
    </ul>
  );
}

function SettingsTab() {
  const loaded = useSettings();
  const [s, setS] = useState<Settings | null>(null); const [msg, setMsg] = useState("");
  const cur = s ?? loaded;
  const set = (k: keyof Settings, v: string) => setS({ ...cur, [k]: v });
  async function up(f: File, k: keyof Settings) {
    const fd = new FormData(); fd.append("file", f);
    try { set(k, (await call<{ url: string }>("/upload", { method: "POST", body: fd })).url); } catch (e) { setMsg((e as Error).message); }
  }
  const text: [keyof Settings, string][] = [["email", "Email"], ["github", "GitHub profile URL"], ["linkedin", "LinkedIn profile URL"], ["location", "Location"]];
  return (
    <div className="max-w-lg space-y-3">
      {text.map(([k, l]) => <label key={k} className="block text-xs font-semibold text-white/70">{l}<input className={`${inp} mt-1`} value={cur[k]} onChange={(e) => set(k, e.target.value)} /></label>)}
      {([["photo", "Profile photo", "image/*"], ["resume", "CV (PDF)", "application/pdf"]] as const).map(([k, l, a]) => (
        <label key={k} className="block text-xs font-semibold text-white/70">{l} {cur[k] && <span className="text-lime-300">✓ uploaded</span>}
          <input type="file" accept={a} className="mt-1 block text-sm" onChange={(e) => e.target.files?.[0] && up(e.target.files[0], k)} /></label>
      ))}
      <button onClick={async () => { try { await call("/settings", { method: "PUT", body: JSON.stringify(cur) }); setMsg("Saved ✓"); } catch (e) { setMsg((e as Error).message); } }} className="rounded-xl bg-lime-300 px-5 py-2.5 font-bold text-[#221b3d]">Save</button>
      {msg && <p className="text-sm text-white/70">{msg}</p>}
    </div>
  );
}

export function Admin() {
  const tabs = ["projects", "certificates", "experience", "messages", "settings"] as const;
  const [tab, setTab] = useState<(typeof tabs)[number]>("projects");
  const [needKey, setNeedKey] = useState(false);
  useState(() => { fetch("/api/site/auth").then((r) => r.json()).then((d) => setNeedKey(d.protected && !adminKey.get())); });
  return (
    <div className="min-h-screen bg-[#1c1633] px-4 py-8 text-white" style={{ cursor: "auto" }}>
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between"><h1 className="font-display text-2xl font-extrabold">Admin dashboard</h1><a href="/" className="flex items-center gap-1 text-sm text-lime-300"><ArrowLeft size={14} /> View site</a></div>
        {needKey && <input type="password" placeholder="Admin password" className={`${inp} mb-4`} onKeyDown={(e) => { if (e.key === "Enter") { adminKey.set(e.currentTarget.value); location.reload(); } }} />}
        <div className="mb-6 flex flex-wrap gap-2">{tabs.map((t) => <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-1.5 text-sm font-bold capitalize ${tab === t ? "bg-lime-300 text-[#221b3d]" : "bg-white/10"}`}>{t}</button>)}</div>
        {tab === "messages" ? <Messages /> : tab === "settings" ? <SettingsTab /> : <List key={tab} col={tab} />}
      </div>
    </div>
  );
}
