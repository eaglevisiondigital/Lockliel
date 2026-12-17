import { useId, useMemo, useRef, useState } from "react";
import { Check, ClockPlus, NotebookPen, Play } from "lucide-react";
import { NOTE_LIMIT, noteKey, noteTimes, readNote, saveNote, stamp } from "./notes.mjs";
import styles from "./notes.module.css";

type NotesProps = {
  viewerId: string;
  teachingId: string;
  currentTime: number;
  onSeek: (seconds: number) => void;
};

export function Notes({ viewerId, teachingId, ...props }: NotesProps) {
  // Remount on either change, so the old viewer's text never appears in
  // another editor, even for one render. Each edit is saved synchronously.
  const storageKey = noteKey(viewerId, teachingId);
  return <Editor key={storageKey} storageKey={storageKey} {...props} />;
}

function Editor({ storageKey, currentTime, onSeek }: Pick<NotesProps, "currentTime" | "onSeek"> & { storageKey: string }) {
  const input = useRef<HTMLTextAreaElement>(null);
  const hint = useId();
  const [note, setNote] = useState(() => readNote(storageKey));
  const times = useMemo(() => noteTimes(note.text), [note.text]);
  const timestamp = stamp(currentTime);
  const token = "[" + timestamp + "] ";

  function update(text: string) {
    setNote({ text, saved: saveNote(storageKey, text) });
  }

  function insertTimestamp() {
    const el = input.current;
    if (!el) return;
    const index = el.selectionStart;
    update(note.text.slice(0, index) + token + note.text.slice(index));
    el.focus();
    requestAnimationFrame(() => el.setSelectionRange(index + token.length, index + token.length));
  }

  return (
    <section className={styles.notes} aria-label="Teaching notes">
      <div className={styles.header}>
        <h2><NotebookPen size={21} aria-hidden="true" />My notes</h2>
        <span role="status" className={note.saved ? styles.status : styles.warning}>
          {note.saved ? (note.text ? <><Check size={15} aria-hidden="true" /> Saved</> : "Autosave") : "Unsaved"}
        </span>
      </div>
      <textarea
        ref={input}
        aria-label="My notes"
        aria-describedby={hint}
        value={note.text}
        maxLength={NOTE_LIMIT}
        rows={3}
        placeholder="Write your thoughts here…"
        autoComplete="off"
        onChange={event => update(event.target.value)}
      />
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.insert}
          onClick={insertTimestamp}
          disabled={note.text.length + token.length > NOTE_LIMIT}
          aria-label={"Insert timestamp at " + timestamp}
          title="Insert timestamp"
        >
          <ClockPlus size={16} aria-hidden="true" />
          {times.length === 0 && "Add time "}{timestamp}
        </button>
        {times.length > 0 && (
          <div className={styles.links} aria-label="Jump to time" role="group">
            {times.map(time => (
              <button key={time} type="button" onClick={() => onSeek(time)} aria-label={"Jump to " + stamp(time)}>
                <Play size={11} aria-hidden="true" fill="currentColor" />{stamp(time)}
              </button>
            ))}
          </div>
        )}
        {note.text.length >= NOTE_LIMIT - 100 && <small>{NOTE_LIMIT - note.text.length} left</small>}
      </div>
      <p id={hint} className={note.saved ? undefined : styles.warning}>
        {note.saved ? "Test notes only. Anyone using this browser can read them." : "Storage unavailable. Copy your notes before leaving."}
      </p>
    </section>
  );
}
