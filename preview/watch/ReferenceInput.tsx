import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Mic, Search, Square, X } from "lucide-react";
import styles from "./reference.module.css";

type Recognition = {
  lang: string;
  start(): void;
  abort(): void;
  onresult: (event: { results: SpeechRecognitionResultList }) => void;
  onend: () => void;
  onerror: () => void;
};

function speechApi() {
  type Constructor = new () => Recognition;
  const browser = window as Window & { SpeechRecognition?: Constructor; webkitSpeechRecognition?: Constructor };
  return browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
}

const hints = {
  confirm: "Your browser may send audio to its speech service. Say a reference like “John three sixteen.”",
  listening: "Listening for a reference…",
  unsupported: "Voice lookup is unavailable in this browser. Type a reference instead.",
  failed: "Couldn’t hear a reference. Check microphone access or type a reference.",
  invalid: "Reference unavailable. Try a book, chapter and verse like John 3:16.",
};

export function ReferenceInput({ onLookup }: { onLookup: (reference: string) => boolean }) {
  const [value, setValue] = useState("");
  const [mode, setMode] = useState<keyof typeof hints | null>(null);
  const session = useRef<Recognition | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const hint = useId();
  const listening = mode === "listening";

  function dismiss() {
    const active = session.current;
    session.current = null;
    active?.abort();
    setMode(null);
  }

  useEffect(() => () => {
    const active = session.current;
    session.current = null;
    active?.abort();
  }, []);

  useEffect(() => {
    if (!mode) return;
    function outside(event: Event) {
      if (event.target instanceof Node && !form.current?.contains(event.target)) dismiss();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [mode]);

  function lookup(reference: string) {
    dismiss();
    if (!reference.trim() || !onLookup(reference.trim())) setMode("invalid");
  }

  function listen() {
    const Api = speechApi();
    if (!Api) return setMode("unsupported");
    try {
      const active = new Api();
      session.current = active;
      active.lang = "en-US";
      active.onresult = event => {
        if (session.current !== active) return;
        const spoken = event.results[0]?.[0]?.transcript;
        if (!spoken) return active.onerror();
        setValue(spoken);
        lookup(spoken);
      };
      active.onerror = active.onend = () => {
        if (session.current !== active) return;
        session.current = null;
        setMode("failed");
      };
      setMode("listening");
      active.start();
    } catch {
      session.current = null;
      setMode("failed");
    }
  }

  return (
    <form
      role="search"
      ref={form}
      aria-label="Find a Bible reference"
      className={styles.form}
      onSubmit={event => { event.preventDefault(); lookup(value); }}
      onKeyDown={event => { if (event.key === "Escape" && mode) { event.stopPropagation(); dismiss(); } }}
    >
      <Search size={16} aria-hidden="true" />
      <input
        aria-label="Bible reference"
        aria-invalid={mode === "invalid"}
        aria-describedby={mode ? hint : undefined}
        maxLength={200}
        placeholder="Try John 3:16"
        value={value}
        autoComplete="off"
        onChange={event => { dismiss(); setValue(event.target.value); }}
      />
      <button
        className={styles.mic}
        type="button"
        aria-label={listening ? "Stop listening" : "Voice lookup"}
        title={listening ? "Stop listening" : "Voice lookup"}
        aria-expanded={mode === "confirm" || listening}
        onClick={() => {
          if (listening || mode === "confirm") dismiss();
          else setMode(speechApi() ? "confirm" : "unsupported");
        }}
      >
        {listening ? <Square size={15} fill="currentColor" /> : <Mic size={18} />}
      </button>
      <button className={styles.go} type="submit" aria-label="Look up reference" title="Look up reference">
        <ArrowRight size={18} />
      </button>
      {mode && (
        <div className={styles.hint}>
          <p role="status" id={hint}>{hints[mode]}</p>
          <button type="button" className={styles.close} aria-label="Dismiss" onClick={dismiss}><X size={16} /></button>
          {mode === "confirm" && <button className={styles.start} type="button" onClick={listen}>Start listening</button>}
        </div>
      )}
    </form>
  );
}
