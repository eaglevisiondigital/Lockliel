"use client";

import { useEffect, useState } from "react";

type Clip = {ref: string; label: string};
const endpoint = "/api/lockliel/preview-player";
const source = /^https:\/\/iframe\.mediadelivery\.net\/embed\/[1-9]\d*\/[a-f0-9-]{36}\?token=[a-f0-9]{64}&expires=\d+&autoplay=false$/i;

export default function MemberPlayer({reference}: {reference?: string}) {
  const [items, setItems] = useState<Clip[] | null>(null);
  const [active, setActive] = useState<{clip: Clip; src: string} | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(endpoint, {cache: "no-store", signal: controller.signal})
      .then(async r => r.ok ? (await r.json()).items : [])
      .then(list => {
        if (!controller.signal.aborted && Array.isArray(list)) {
          setItems(reference ? list.filter(item => item.ref === reference) : list);
        }
      }).catch(() => { if (!controller.signal.aborted) setItems([]); });
    return () => controller.abort();
  }, [reference]);

  async function open(clip: Clip) {
    setBusy(true);
    setActive(null);
    setError(false);
    try {
      const result = await fetch(endpoint + "?ref=" + encodeURIComponent(clip.ref), {cache: "no-store"});
      if (!result.ok) throw new Error();
      const {src} = await result.json();
      if (typeof src !== "string" || !source.test(src)) throw new Error();
      setActive({clip, src});
    } catch { setError(true); } finally { setBusy(false); }
  }

  if (!items?.length) return reference ? <small>{items ? "No preview media linked." : "Checking media…"}</small> : null;
  return <section className={reference ? "" : "ml-panel"} aria-label="Private video preview">
    {!reference && <h2>Private video preview</h2>}
    <div style={{display:"flex", flexWrap:"wrap", gap:8}}>
      {items.map(clip => <button className="ml-action" type="button" key={clip.ref}
        disabled={busy} onClick={() => open(clip)}>Watch {clip.label}</button>)}
    </div>
    {busy && <p role="status">Opening player…</p>}
    {error && <p role="alert">Video unavailable. Try again or sign in again.</p>}
    {active && <>
      <iframe src={active.src} title={active.clip.label} allowFullScreen
        referrerPolicy="no-referrer" allow="fullscreen; picture-in-picture; encrypted-media"
        style={{width:"100%", aspectRatio:"16 / 9", border:0, marginBlock:12, background:"#102536"}}/>
      <button type="button" onClick={() => setActive(null)}>Close player</button>
    </>}
  </section>;
}
