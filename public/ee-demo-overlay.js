/**
 * ee-demo-overlay.js — Everlasting Echoes
 * 1. Watermark (removed when paid=1)
 * 2. Music button (locked until paid)
 * 3. Name/date patcher — reads inviteData from URL and replaces hardcoded text
 */
(function () {
  const params = new URLSearchParams(window.location.search);
  const paid = params.get("paid") === "1";
  const rawData = params.get("inviteData");

  /* ── DECODE invite data ───────────────────────────────────────── */
  let invite = null;
  if (rawData) {
    try { invite = JSON.parse(decodeURIComponent(atob(decodeURIComponent(rawData)))); } catch (e) {}
  }

  /* ── HARDCODED names per template (what to find & replace) ────── */
  // Detect which template we're in from the URL path
  const path = window.location.pathname;
  const templateId =
    path.includes("cinematic-creator") ? "cinematic-creator" :
    path.includes("animated-worlds-studio") ? "animated-worlds-studio" :
    path.includes("animated-worlds") ? "animated-worlds" :
    path.includes("video-remix") ? "video-remix" :
    path.includes("cinematic-scenes-studio") ? "cinematic-scenes-studio" : null;

  const DEFAULTS = {
    "cinematic-creator":      { groom: "Aarav",   bride: "Meera",  date: "18 December 2026",  venue: "Sri Meenakshi Amman Temple", city: "Madurai" },
    "animated-worlds":        { groom: "Étienne", bride: "Eilidh", date: "12 Sept 2026",       venue: "Château de Glenfinnan",      city: "Scottish Highlands" },
    "animated-worlds-studio": { groom: "Rohan",   bride: "Priya",  date: "12 Dec 2026",        venue: "The Leela Palace",           city: "Udaipur, India" },
    "video-remix":            { groom: "Arjun",   bride: "Kavya",  date: "20 February 2026",   venue: "The Grand Palace Hotel",     city: "Jaipur, India" },
    "cinematic-scenes-studio":{ groom: "Aarav",   bride: "Meera",  date: "14 Feb 2026",        venue: "Château de Versailles",      city: "Paris, France" },
  };

  /* ── TEXT NODE REPLACER ───────────────────────────────────────── */
  function replaceTextInNode(node, find, replace) {
    if (!find || !replace || find.trim() === replace.trim()) return;
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.textContent.includes(find)) {
        node.textContent = node.textContent.split(find).join(replace);
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      // Skip script/style tags
      if (node.tagName === "SCRIPT" || node.tagName === "STYLE") return;
      node.childNodes.forEach(child => replaceTextInNode(child, find, replace));
    }
  }

  function patchNames() {
    if (!invite || !templateId) return;
    const defaults = DEFAULTS[templateId];
    if (!defaults) return;

    const f = invite.fields || {};

    // Build replacement pairs: [find, replace]
    const pairs = [
      [defaults.groom,  f.groom  || defaults.groom],
      [defaults.bride,  f.bride  || defaults.bride],
      [defaults.venue,  f.venue  || defaults.venue],
      [defaults.city,   f.city   || defaults.city],
    ];

    // Date: format the date input value nicely
    if (f.date) {
      const d = new Date(f.date);
      if (!isNaN(d)) {
        const formatted = d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
        // Also handle short formats like "18 · DECEMBER · 2026"
        const dayNum = d.getDate().toString();
        const monthUpper = d.toLocaleString("en-IN", { month: "long" }).toUpperCase();
        const year = d.getFullYear().toString();
        pairs.push([defaults.date, formatted]);
        // Try to patch dot-separated date format too
        pairs.push([
          `${new Date(defaults.date).getDate()} · ${new Date(defaults.date).toLocaleString("en-IN",{month:"long"}).toUpperCase()} · ${new Date(defaults.date).getFullYear()}`,
          `${dayNum} · ${monthUpper} · ${year}`
        ]);
      }
    }

    // Tamil names for cinematic-creator
    if (templateId === "cinematic-creator") {
      if (f.groomTamil) pairs.push(["ஆரவ்", f.groomTamil]);
      if (f.brideTamil) pairs.push(["மீரா", f.brideTamil]);
    }

    // Animated worlds extras
    if (templateId === "animated-worlds") {
      if (f.hashtag) pairs.push(["#HighlandsToParis", f.hashtag]);
      if (f.rsvp) pairs.push(["Before 1 August 2026", f.rsvp]);
    }
    if (templateId === "animated-worlds-studio") {
      if (f.groomParents) pairs.push(["Mr. Vikram & Mrs. Anjali Mehra", f.groomParents]);
      if (f.brideParents) pairs.push(["Mr. Aakash & Mrs. Shalini Iyer", f.brideParents]);
      if (f.hashtag) pairs.push(["#RohanFoundHisPriya", f.hashtag]);
    }
    if (templateId === "cinematic-scenes-studio") {
      if (f.hashtag) pairs.push(["#PassportToForever", f.hashtag]);
      if (f.rsvp) pairs.push(["Feb 14 '26", f.rsvp]);
    }

    // Apply all replacements to the whole document body
    pairs.forEach(([find, replace]) => {
      if (find && replace) replaceTextInNode(document.body, find, replace);
    });
  }

  /* ── Run patcher after React has rendered ─────────────────────── */
  if (paid && invite) {
    // Try immediately, then retry after React hydration
    setTimeout(patchNames, 500);
    setTimeout(patchNames, 1500);
    setTimeout(patchNames, 3000);

    // Also use MutationObserver to catch late renders
    const observer = new MutationObserver(() => { patchNames(); });
    observer.observe(document.body, { childList: true, subtree: true });
    // Stop observing after 8 seconds
    setTimeout(() => observer.disconnect(), 8000);
  }

  /* ── 1. WATERMARK ─────────────────────────────────────────────── */
  if (!paid) {
    const wm = document.createElement("div");
    wm.id = "ee-watermark";
    wm.setAttribute("aria-hidden", "true");
    wm.style.cssText = [
      "position:fixed", "inset:0", "z-index:9998",
      "pointer-events:none", "overflow:hidden",
      "user-select:none", "-webkit-user-select:none",
    ].join(";");

    const rows = 8, cols = 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const span = document.createElement("span");
        span.textContent = "Everlasting Echoes";
        span.style.cssText = [
          "position:absolute",
          `top:${r * 14 - 4}%`,
          `left:${c * 28 - 6}%`,
          "transform:rotate(-35deg)",
          "color:rgba(255,255,255,0.35)",
          "font-size:1.3rem",
          "font-family:Georgia,serif",
          "font-style:italic",
          "letter-spacing:0.12em",
          "white-space:nowrap",
          "text-shadow:0 1px 4px rgba(0,0,0,0.45)",
        ].join(";");
        wm.appendChild(span);
      }
    }
    document.body.appendChild(wm);
  }

  /* ── 2. MUSIC BUTTON ──────────────────────────────────────────── */
  let audio = null;
  let playing = false;

  const btn = document.createElement("button");
  btn.id = "ee-music-btn";
  btn.setAttribute("aria-label", paid ? "Toggle music" : "Music locked — purchase to unlock");
  btn.style.cssText = [
    "position:fixed", "bottom:24px", "right:24px", "z-index:9999",
    "width:52px", "height:52px", "border-radius:50%",
    "border:2.5px solid rgba(212,175,55,0.85)",
    "background:" + (paid ? "rgba(50,20,10,0.85)" : "rgba(80,60,40,0.45)"),
    "color:white", "font-size:1.35rem",
    "cursor:" + (paid ? "pointer" : "not-allowed"),
    "display:flex", "align-items:center", "justify-content:center",
    "box-shadow:0 4px 18px rgba(0,0,0,0.35)",
    "backdrop-filter:blur(6px)",
    "transition:transform 0.15s,background 0.2s",
  ].join(";");
  btn.textContent = paid ? "🎵" : "🔒";

  let uploadPanel = null;
  if (paid) {
    uploadPanel = document.createElement("div");
    uploadPanel.style.cssText = [
      "position:fixed", "bottom:86px", "right:24px", "z-index:9999",
      "background:rgba(255,252,245,0.97)", "border:1px solid rgba(212,175,55,0.5)",
      "border-radius:14px", "padding:14px 16px", "display:none",
      "box-shadow:0 8px 32px rgba(0,0,0,0.2)", "backdrop-filter:blur(8px)",
      "min-width:200px",
    ].join(";");
    uploadPanel.innerHTML = `
      <p style="font-size:11px;font-family:serif;color:#5a3a1a;margin:0 0 8px;letter-spacing:0.08em;">🎵 Upload your song</p>
      <input type="file" id="ee-music-file" accept="audio/*" style="font-size:11px;color:#5a3a1a;width:100%;cursor:pointer;" />
      <p style="font-size:10px;color:#9a7a5a;margin:6px 0 0;font-family:serif;font-style:italic;">MP3, WAV, M4A supported</p>`;
    document.body.appendChild(uploadPanel);

    uploadPanel.querySelector("#ee-music-file").addEventListener("change", function (e) {
      const file = e.target.files[0];
      if (!file) return;
      if (audio) { audio.pause(); audio = null; }
      audio = new Audio(URL.createObjectURL(file));
      audio.loop = true;
      audio.play().catch(() => {});
      playing = true;
      btn.textContent = "⏸";
      uploadPanel.style.display = "none";
    });
  }

  btn.addEventListener("mouseenter", () => { btn.style.transform = "scale(1.08)"; });
  btn.addEventListener("mouseleave", () => { btn.style.transform = "scale(1)"; });
  btn.addEventListener("click", function () {
    if (!paid) { showToast("🔒 Music unlocks after purchase"); return; }
    if (!audio && uploadPanel) {
      uploadPanel.style.display = uploadPanel.style.display === "none" ? "block" : "none";
      return;
    }
    if (!audio) return;
    if (playing) { audio.pause(); playing = false; btn.textContent = "🎵"; }
    else { audio.play().catch(() => {}); playing = true; btn.textContent = "⏸"; }
  });

  document.body.appendChild(btn);

  /* ── 3. TOAST ─────────────────────────────────────────────────── */
  function showToast(msg) {
    const t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText = [
      "position:fixed", "bottom:90px", "right:24px", "z-index:10000",
      "background:rgba(30,15,5,0.92)", "color:rgba(255,245,220,0.95)",
      "font-family:Georgia,serif", "font-size:12px", "letter-spacing:0.06em",
      "padding:10px 18px", "border-radius:999px",
      "border:1px solid rgba(212,175,55,0.4)",
      "box-shadow:0 4px 16px rgba(0,0,0,0.3)",
      "animation:ee-fadein 0.2s ease",
    ].join(";");
    document.body.appendChild(t);
    setTimeout(() => { t.style.opacity = "0"; t.style.transition = "opacity 0.4s"; }, 2000);
    setTimeout(() => t.remove(), 2500);
  }

  /* ── 4. CSS ───────────────────────────────────────────────────── */
  const style = document.createElement("style");
  style.textContent = `@keyframes ee-fadein { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }`;
  document.head.appendChild(style);
})();