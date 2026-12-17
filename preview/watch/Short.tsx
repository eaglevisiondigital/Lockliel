import { useEffect, useEffectEvent, useId, useRef, type ReactNode } from "react";
import { ArrowRight, BookOpen, X } from "lucide-react";
import styles from "./short.module.css";

export function Short({ player, onClose }: { player: ReactNode; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  const dismiss = useEffectEvent(onClose);

  useEffect(() => {
    close.current?.focus({ preventScroll: true });
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented && !document.fullscreenElement) {
        dismiss();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main className={styles.stage} aria-label="Short video">
      <div className={styles.frame}>
        <button
          ref={close}
          className={styles.close}
          type="button"
          aria-label="Back to teaching"
          title="Back to teaching"
          onClick={onClose}
        >
          <X aria-hidden="true" size={22} />
        </button>
        {player}
      </div>
    </main>
  );
}

export function ScriptureCard({
  reference,
  text,
  onOpen,
}: {
  reference: string;
  text: string;
  onOpen: () => void;
}) {
  const verseId = useId();

  return (
    <button
      className={styles.card}
      type="button"
      aria-label={`Read ${reference} in the Bible, KJV`}
      aria-describedby={verseId}
      onClick={onOpen}
    >
      <span className={styles.reference}>
        <BookOpen aria-hidden="true" size={18} strokeWidth={1.8} />
        {reference}
        <span className={styles.translation}>KJV</span>
      </span>
      <span id={verseId} className={styles.verse}>{text}</span>
      <span className={styles.link}>
        Read in Bible
        <ArrowRight aria-hidden="true" size={16} />
      </span>
    </button>
  );
}
