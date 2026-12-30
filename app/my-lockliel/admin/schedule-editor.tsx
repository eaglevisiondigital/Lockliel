"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import MemberPlayer from "../member-player";
import styles from "./schedule.module.css";

type Slot = {title: string; time: string; media: string; startsAt?: string};
type Draft = {day: string; slots: Slot[]};
type Saved = {version: string | null; draft: Draft | null};
const endpoint = "/api/lockliel/admin/schedule";
const empty: Draft = {day: "", slots: Array.from({length: 3}, () => ({
  title: "", time: "", media: ""
}))};

export default function ScheduleEditor() {
  const [state, setState] = useState<Saved | null>(null);
  const [hidden, setHidden] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [dirty, setDirty] = useState(false);
  const lock = useRef(false);

  async function sync(signal?: AbortSignal, changes?: Draft, version?: string | null) {
    if (lock.current && !signal) return;
    lock.current = true;
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch(endpoint, {
        cache: "no-store", signal,
        ...(changes ? {
          method: "POST", headers: {"Content-Type": "application/json"},
          body: JSON.stringify({...changes, version})
        } : {})
      });
      if (signal?.aborted) return;
      if ([401,403].includes(response.status)) { setHidden(true); return; }
      const body = await response.json();
      if (signal?.aborted) return;
      if (!response.ok) throw new Error(body.error || "Could not open the schedule.");
      if (!("version" in body) || !("draft" in body) ||
        (changes && !body.draft) || (body.draft && body.draft.slots?.length !== 3)) {
        throw new Error("Could not confirm the saved schedule.");
      }
      setState(body);
      setGeneration(previous => previous + 1);
      setDirty(false);
      if (changes) setMessage("Draft saved and verified. No broadcast was published.");
    } catch (error) {
      if (!signal?.aborted) setMessage(error instanceof Error ? error.message : "Schedule unavailable.");
    } finally {
      if (!signal?.aborted) { lock.current = false; setBusy(false); }
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    void sync(controller.signal);
    return () => controller.abort();
  }, []);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) || "");
    void sync(undefined, {day: value("day"), slots: empty.slots.map((_, i) => ({
      title: value("title" + i), time: value("time" + i), media: value("media" + i)
    }))}, state?.version);
  }
  if (hidden) return null;
  const draft = state?.draft || empty;
  return <section className="ml-panel" aria-labelledby="schedule-heading">
    <div className="ml-kicker">Staff draft only</div>
    <h2 id="schedule-heading">Broadcast schedule</h2>
    <p>All times are Central. Saving this draft will not start a broadcast.</p>
    {state && <form key={generation} onSubmit={save} onChange={() => { setDirty(true); setMessage(""); }}>
      <fieldset disabled={busy} className={styles.editor}>
        <legend>Schedule details</legend>
        <label>Broadcast date<input required type="date" name="day" min="2000-01-01" max="2099-12-31" defaultValue={draft.day}/></label>
        <div className={styles.slots}>
          {draft.slots.map((slot,i) => <fieldset key={i} className={styles.slot}>
            <legend>Slot {i+1}{!dirty && slot.title ? " · " + slot.title : ""}</legend>
            <label>Program<input required name={"title"+i} maxLength={80} defaultValue={slot.title}/></label>
            <label>Start time (CT)<input required type="time" name={"time"+i} defaultValue={slot.time}/></label>
            <label>Media reference<input required pattern={"[a-z][a-z0-9_\\-]{0,39}"} name={"media"+i} defaultValue={slot.media}/></label>
            <small>Use a catalog reference, never a URL or secret.</small>
            {!dirty && slot.startsAt && <>
              <time dateTime={slot.startsAt}>Saved start {slot.time} CT</time>
              <div className={styles.preview}>
                <MemberPlayer reference={slot.media}/>
              </div>
            </>}
          </fieldset>)}
        </div>
        <button type="submit" className="ml-action" disabled={!dirty}>{busy ? "Working…" : "Save draft"}</button>
      </fieldset>
    </form>}
    <p role="status">{message}</p>
    <button type="button" className="ml-auth-home" disabled={busy} onClick={() => {
      if (!dirty || window.confirm("Discard unsaved changes and reload?")) void sync();
    }}>Reload saved schedule</button>
  </section>;
}
