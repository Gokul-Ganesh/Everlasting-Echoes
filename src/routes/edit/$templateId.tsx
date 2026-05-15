import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/edit/$templateId")({
  component: EditPage,
});

const TEMPLATE_CONFIG: Record<string, any> = {
  "cinematic-creator": { label: "Cinematic Creator", color: "#8B1A1A", fields: [{ id: "groom", label: "Groom's Name", placeholder: "Aarav", required: true },{ id: "bride", label: "Bride's Name", placeholder: "Meera", required: true },{ id: "groomTamil", label: "Groom (Tamil)", placeholder: "ஆரவ்" },{ id: "brideTamil", label: "Bride (Tamil)", placeholder: "மீரா" },{ id: "date", label: "Wedding Date", placeholder: "18 December 2026", type: "date", required: true },{ id: "venue", label: "Venue", placeholder: "Sri Meenakshi Amman Temple" },{ id: "city", label: "City", placeholder: "Madurai" }], events: [{ key: "e1", label: "Event 1 (e.g. Mehendi)" },{ key: "e2", label: "Event 2 (e.g. Sangeet)" },{ key: "e3", label: "Wedding Ceremony" },{ key: "e4", label: "Reception" }] },
  "animated-worlds": { label: "Animated Worlds", color: "#1a3a5c", fields: [{ id: "groom", label: "Groom's Name", placeholder: "Étienne", required: true },{ id: "bride", label: "Bride's Name", placeholder: "Eilidh", required: true },{ id: "date", label: "Wedding Date", placeholder: "12 Sept 2026", type: "date", required: true },{ id: "venue", label: "Venue", placeholder: "Château de Glenfinnan" },{ id: "city", label: "City", placeholder: "Scottish Highlands" },{ id: "hashtag", label: "Hashtag", placeholder: "#HighlandsToParis" },{ id: "rsvp", label: "RSVP Deadline", placeholder: "1 August 2026" }], events: [{ key: "e1", label: "Event 1" },{ key: "e2", label: "Event 2" },{ key: "e3", label: "Ceremony" },{ key: "e4", label: "Reception" }] },
  "video-remix": { label: "Video Remix", color: "#5c3a1e", fields: [{ id: "groom", label: "Groom's Name", placeholder: "Arjun", required: true },{ id: "bride", label: "Bride's Name", placeholder: "Kavya", required: true },{ id: "date", label: "Wedding Date", placeholder: "20 February 2026", type: "date", required: true },{ id: "venue", label: "Venue", placeholder: "The Grand Palace Hotel" },{ id: "city", label: "City", placeholder: "Jaipur, India" },{ id: "rsvpEmail", label: "RSVP Email", placeholder: "rsvp@yournames.in" }], events: [{ key: "e1", label: "Event 1" },{ key: "e2", label: "Event 2" },{ key: "e3", label: "Ceremony" },{ key: "e4", label: "Reception" }] },
  "animated-worlds-studio": { label: "Beach Bliss", color: "#0e6b7a", fields: [{ id: "groom", label: "Groom's Name", placeholder: "Rohan", required: true },{ id: "bride", label: "Bride's Name", placeholder: "Priya", required: true },{ id: "date", label: "Wedding Date", placeholder: "12 Dec 2026", type: "date", required: true },{ id: "venue", label: "Venue", placeholder: "The Leela Palace" },{ id: "city", label: "City", placeholder: "Udaipur, India" },{ id: "groomParents", label: "Groom's Parents", placeholder: "Mr. Vikram & Mrs. Anjali Mehra" },{ id: "brideParents", label: "Bride's Parents", placeholder: "Mr. Aakash & Mrs. Shalini Iyer" },{ id: "hashtag", label: "Hashtag", placeholder: "#RohanFoundHisPriya" }], events: [{ key: "e1", label: "Mehendi" },{ key: "e2", label: "Sangeet" },{ key: "e3", label: "Wedding Ceremony" },{ key: "e4", label: "Reception" }] },
  "cinematic-scenes-studio": { label: "Around the World", color: "#5c3a10", fields: [{ id: "groom", label: "Groom's Name", placeholder: "Aarav", required: true },{ id: "bride", label: "Bride's Name", placeholder: "Meera", required: true },{ id: "date", label: "Wedding Date", placeholder: "14 Feb 2026", type: "date", required: true },{ id: "venue", label: "Venue", placeholder: "Château de Versailles" },{ id: "city", label: "Destination", placeholder: "Paris, France" },{ id: "rsvp", label: "RSVP Deadline", placeholder: "Feb 14 '26" },{ id: "hashtag", label: "Hashtag", placeholder: "#PassportToForever" }], events: [{ key: "e1", label: "Event 1" },{ key: "e2", label: "Event 2" },{ key: "e3", label: "Ceremony" },{ key: "e4", label: "Reception" }] },
};

const DEFAULT_EVENT = { name: "", time: "", venue: "", note: "" };
function encodeData(data: object): string { return btoa(encodeURIComponent(JSON.stringify(data))); }

function EditPage() {
  const { templateId } = Route.useParams();
  const config = TEMPLATE_CONFIG[templateId];
  const storageKey = `ee_edit_${templateId}`;
  const saved = (() => { try { return JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch { return {}; } })();
  const [fields, setFields] = useState<Record<string, string>>(saved.fields || {});
  const [events, setEvents] = useState<Record<string, typeof DEFAULT_EVENT>>(saved.events || {});
  const [musicName, setMusicName] = useState<string>(saved.musicName || "");
  const [activeTab, setActiveTab] = useState<"details" | "events" | "music">("details");
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!config) return <div className="flex h-screen items-center justify-center"><p className="font-serif text-2xl text-red-600">Template not found: {templateId}</p></div>;

  useEffect(() => { localStorage.setItem(storageKey, JSON.stringify({ fields, events, musicName })); }, [fields, events, musicName]);

  const buildUrl = () => { const data = { fields, events, musicName, template: templateId }; return `${window.location.origin}/invite/${templateId}#${encodeData(data)}`; };

  const handleSave = () => {
    const newErrors: Record<string, string> = {};
    config.fields.forEach((f: any) => {
      if (f.required && !fields[f.id]?.trim()) {
        newErrors[f.id] = `${f.label} is required`;
      }
    });
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setActiveTab("details");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setErrors({});
    const url = buildUrl();
    setShareUrl(url);
    setShowConfirm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleCopy = () => { navigator.clipboard.writeText(shareUrl).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2500); }); };
  const setField = (id: string, value: string) => setFields((p) => ({ ...p, [id]: value }));
  const setEventField = (key: string, sub: string, value: string) => setEvents((p) => ({ ...p, [key]: { ...(p[key] || DEFAULT_EVENT), [sub]: value } }));
  const ac = config.color;

  return (
    <div className="min-h-screen bg-[oklch(0.97_0.008_60)]">
      <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 shadow-md" style={{ background: ac }}>
        <div className="flex items-center gap-3">
          <a href="/" className="rounded-full border border-white/30 px-3 py-1 font-serif text-xs text-white/80 hover:text-white">← Back</a>
          <div><p className="font-serif text-xs text-white/60 tracking-widest uppercase">Editing</p><h1 className="font-serif text-lg text-white">{config.label}</h1></div>
        </div>
        <button onClick={handleSave} className="rounded-full px-5 py-2.5 font-serif text-sm font-semibold text-white shadow-lg" style={{ background: "rgba(255,255,255,0.2)", border: "2px solid rgba(255,255,255,0.5)" }}>✅ Save & Get Link</button>
      </header>

      <div className="mx-auto max-w-2xl px-4 py-8">

        {showConfirm && shareUrl && (
          <div className="mb-6 rounded-2xl border-2 border-green-300 bg-green-50 p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2"><span className="text-2xl">🎉</span><div><p className="font-serif text-base font-bold text-green-800">Your invitation is ready!</p><p className="font-serif text-xs text-green-600">Share this link with your guests</p></div></div>
            <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-white p-3">
              <code className="flex-1 overflow-hidden text-ellipsis whitespace-nowrap font-mono text-xs text-green-800">{shareUrl}</code>
              <button onClick={handleCopy} className="shrink-0 rounded-lg px-4 py-2 font-serif text-sm font-semibold text-white" style={{ background: copied ? "#16a34a" : ac }}>{copied ? "✓ Copied!" : "Copy"}</button>
            </div>
            <div className="mt-3 flex gap-2">
              <a href={shareUrl} target="_blank" rel="noreferrer" className="flex-1 rounded-xl border py-2 text-center font-serif text-sm" style={{ borderColor: ac, color: ac }}>👁 Preview Invite</a>
              <button onClick={() => { if (navigator.share) navigator.share({ title: `${config.label} Wedding Invitation`, url: shareUrl }); }} className="flex-1 rounded-xl py-2 font-serif text-sm text-white" style={{ background: ac }}>📤 Share</button>
            </div>
          </div>
        )}

        <div className="mb-5 flex rounded-xl border border-[oklch(0.88_0.05_60)] bg-white p-1.5 gap-1">
          {(["details", "events", "music"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className="flex-1 rounded-lg py-2.5 font-serif text-sm capitalize transition-all" style={activeTab === tab ? { background: ac, color: "white" } : { color: "oklch(0.45 0.05 40)" }}>
              {tab === "details" ? "👤 Names & Date" : tab === "events" ? "📅 Events" : "🎵 Music"}
            </button>
          ))}
        </div>

        {activeTab === "details" && (
          <div className="rounded-2xl border border-[oklch(0.88_0.05_60)] bg-white p-6 shadow-sm">
            <h2 className="mb-5 font-serif text-xl" style={{ color: ac }}>Names, Date & Venue</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {config.fields.map((f: any) => (
                <div key={f.id} className="flex flex-col gap-1.5">
                  <label className="font-serif text-xs uppercase tracking-wider text-[oklch(0.5_0.05_40)]">{f.label}{f.required && <span className="text-red-500 ml-0.5">*</span>}</label>
                  <input type={f.type === "date" ? "date" : "text"} value={fields[f.id] || ""} onChange={(e) => setField(f.id, e.target.value)} placeholder={f.placeholder} className="rounded-lg border border-[oklch(0.85_0.05_60)] bg-[oklch(0.98_0.005_60)] px-4 py-3 font-serif text-base text-[oklch(0.25_0.05_30)] placeholder:text-[oklch(0.75_0.03_40)] outline-none focus:border-[oklch(0.65_0.13_75)] focus:ring-2 focus:ring-[oklch(0.65_0.13_75/0.2)]" />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "events" && (
          <div className="rounded-2xl border border-[oklch(0.88_0.05_60)] bg-white p-6 shadow-sm">
            <h2 className="mb-5 font-serif text-xl" style={{ color: ac }}>Wedding Events</h2>
            <div className="space-y-4">
              {config.events.map(({ key, label }: any) => (
                <div key={key} className="rounded-xl border border-[oklch(0.88_0.05_60)] bg-[oklch(0.985_0.008_60)] p-4">
                  <p className="mb-3 font-serif text-sm font-semibold" style={{ color: ac }}>{label}</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[{ sub: "name", label: "Event Name", ph: "Mehendi / Sangeet / Wedding" },{ sub: "time", label: "Time", ph: "6:00 PM onwards" },{ sub: "venue", label: "Venue", ph: "Garden Lawns, The Palace" },{ sub: "note", label: "Note (optional)", ph: "Dress code: floral pastels" }].map(({ sub, label: sl, ph }) => (
                      <div key={sub} className="flex flex-col gap-1">
                        <label className="font-serif text-xs uppercase tracking-wider text-[oklch(0.55_0.04_40)]">{sl}</label>
                        <input type="text" value={events[key]?.[sub as keyof typeof DEFAULT_EVENT] || ""} onChange={(e) => setEventField(key, sub, e.target.value)} placeholder={ph} className="rounded-lg border border-[oklch(0.85_0.05_60)] bg-white px-3 py-2.5 font-serif text-sm text-[oklch(0.25_0.05_30)] placeholder:text-[oklch(0.78_0.03_40)] outline-none focus:border-[oklch(0.65_0.13_75)]" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "music" && (
          <div className="rounded-2xl border border-[oklch(0.88_0.05_60)] bg-white p-6 shadow-sm">
            <h2 className="mb-2 font-serif text-xl" style={{ color: ac }}>Background Music</h2>
            <p className="mb-6 font-serif text-sm text-[oklch(0.5_0.04_40)]">Upload a song that plays when guests open your invitation.</p>
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 text-center" style={{ borderColor: musicName ? "#22c55e" : "oklch(0.8 0.08 75)" }}>
              <div className="mb-3 text-5xl">{musicName ? "🎵" : "🎶"}</div>
              <p className="mb-1 font-serif text-lg" style={{ color: ac }}>{musicName || "Upload your wedding song"}</p>
              <p className="mb-5 font-serif text-sm text-[oklch(0.6_0.04_40)]">MP3, WAV, or M4A</p>
              <label className="cursor-pointer rounded-full px-6 py-3 font-serif text-sm text-white" style={{ background: ac }}>
                {musicName ? "Change Song" : "Choose File"}
                <input type="file" accept="audio/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) setMusicName(f.name); }} />
              </label>
              {musicName && <button onClick={() => setMusicName("")} className="mt-3 font-serif text-xs text-[oklch(0.6_0.04_40)] hover:text-red-500">Remove</button>}
            </div>
          </div>
        )}

        <div className="mt-6 rounded-2xl border border-[oklch(0.88_0.05_60)] bg-white p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div><p className="font-serif text-sm font-semibold text-[oklch(0.3_0.05_30)]">Done editing?</p><p className="font-serif text-xs text-[oklch(0.55_0.04_40)]">Save and get your shareable invite link.</p></div>
          <button onClick={handleSave} className="w-full sm:w-auto rounded-full px-8 py-3 font-serif text-base font-semibold text-white shadow-lg hover:opacity-90 active:scale-95" style={{ background: ac }}>✅ Save & Get Invite Link</button>
        </div>
      </div>
    </div>
  );
}
