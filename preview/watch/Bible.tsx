import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { BookOpen, ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import styles from "./bible.module.css";

type Chapter = { book: string; chapter: number; verses: string[] };

type BibleProps = {
  chapter: Chapter;
  verse: number;
  endVerse: number;
  following?: boolean;
  onFollow?: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  onPage: (verse: number) => void;
  input: ReactNode;
};

// Balance complete verses across pairs of leaves so a lookup always lands
// on the same page, independently of viewport width and font loading.
function paginate(verses: string[], leaves?: number, offset = 0) {
  const total = verses.reduce((sum, verse) => sum + verse.length, 0);
  const count = Math.min(verses.length, leaves ?? 2 * Math.ceil(total / 1350));
  let next = 0;
  let characters = 0;
  return Array.from({ length: count }, (_, index) => {
    const start = next;
    const target = total * (index + 1) / count;
    // Reserve one verse for every remaining page.
    const limit = verses.length - (count - index - 1);
    do {
      characters += verses[next++].length;
    } while (next < limit && characters + verses[next].length / 2 < target);
    return { first: offset + start + 1, last: offset + next, verses: verses.slice(start, next) };
  });
}

function rustle(audio: AudioContext) {
  // A brief band-limited sweep with a softer second peak as the leaf settles.
  const paper = audio.createBuffer(1, Math.round(audio.sampleRate * 0.39), audio.sampleRate);
  const samples = paper.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const source = audio.createBufferSource();
  source.buffer = paper;
  const filter = audio.createBiquadFilter();
  filter.type = "bandpass";
  const now = audio.currentTime;
  filter.frequency.setValueAtTime(2300, now);
  filter.frequency.exponentialRampToValueAtTime(520, now + 0.39);
  const envelope = audio.createGain();
  envelope.gain.setValueCurveAtTime([0, 0.05, 0.026, 0.012, 0.028, 0.008, 0], now, 0.39);
  source.connect(filter).connect(envelope).connect(audio.destination);
  source.start(now);
}

function usePageTurn(book: string, chapter: number, first: number, last: number) {
  const [sound, setSound] = useState(true);
  const audio = useRef<AudioContext | null>(null);
  const leaf = useRef<HTMLDivElement>(null);
  const previous = useRef({ book, chapter, first, last });

  // Browsers require user activation before a later video cue can play sound.
  const unlock = useCallback(() => {
    if (!window.AudioContext) return;
    try {
      const context = audio.current ??= new AudioContext();
      if (context.state === "suspended") void context.resume().catch(() => {});
    } catch {
      // A browser or device can disallow audio. Navigation works silently.
    }
  }, []);

  useEffect(() => {
    if (!sound) return;
    document.addEventListener("pointerup", unlock, true);
    document.addEventListener("keydown", unlock, true);
    return () => {
      document.removeEventListener("pointerup", unlock, true);
      document.removeEventListener("keydown", unlock, true);
      void audio.current?.close().catch(() => {});
      audio.current = null;
    };
  }, [sound, unlock]);

  useLayoutEffect(() => {
    const old = previous.current;
    if (book === old.book && chapter === old.chapter && first === old.first && last === old.last) return;
    previous.current = { book, chapter, first, last };
    if (sound && audio.current?.state === "running") rustle(audio.current);
    if (!leaf.current?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const backwards = book === old.book && (chapter < old.chapter || (chapter === old.chapter && first < old.first));
    const direction = backwards ? 1 : -1;
    leaf.current.style.left = backwards ? "0" : "";
    leaf.current.style.transformOrigin = backwards ? "right center" : "";
    const turn = leaf.current.animate([
      { transform: "rotateY(0deg)", opacity: 0.93 },
      { transform: `rotateY(${direction * 83}deg)`, opacity: 1, offset: 0.42 },
      { transform: `rotateY(${direction * 163}deg)`, opacity: 0.76, offset: 0.8 },
      { transform: `rotateY(${direction * 180}deg)`, opacity: 0 },
    ], { duration: 520, easing: "ease-in-out" });
    return () => turn.cancel();
  }, [book, chapter, first, last, sound]);

  function toggleSound() {
    if (!sound) unlock();
    setSound(!sound);
  }
  return { leaf, sound, toggleSound };
}

export function Bible({
  chapter: { book, chapter, verses }, verse, endVerse, following,
  onFollow, onPrevious, onNext, onPage, input,
}: BibleProps) {
  const cover = useRef<HTMLDivElement>(null);
  const [single, setSingle] = useState(false);
  const { leaf, sound, toggleSound } = usePageTurn(book, chapter, verse, endVerse);
  const pages = useMemo(() => paginate(verses), [verses]);
  const step = single ? 1 : 2;
  const index = pages.findIndex(page => page.last >= verse);
  const start = index - index % step;
  // If a range crosses the fold, open all affected spreads together. Keep
  // the surrounding page boundaries so that the arrows never skip a verse.
  const last = pages.findIndex(page => page.last >= endVerse);
  const next = last - last % step + step;
  const offset = pages[start].first - 1;
  const visible = next === start + step
    ? pages.slice(start, next)
    : paginate(verses.slice(offset, pages[next - 1].last), step, offset);
  const reference = `${book} ${chapter}:${verse}${endVerse > verse ? "–" + endVerse : ""}`;

  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSingle(entry.contentRect.width < 680));
    observer.observe(cover.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.reader} aria-label="Holy Bible, King James Version">
      <header className={styles.toolbar}>
        <h2><BookOpen size={24} strokeWidth={1.6} aria-hidden="true" /> Holy Bible <abbr title="King James Version">KJV</abbr></h2>
        <div className={styles.lookup}>{input}</div>
        <div className={styles.options}>
          {onFollow && (
            <button type="button" aria-pressed={following} onClick={onFollow} className={styles.follow}>
              <span aria-hidden="true" /> Follow video
            </button>
          )}
          <button type="button" className={styles.volume} aria-pressed={sound} aria-label="Page-turn sound"
            title={sound ? "Mute page turns" : "Enable page turns"} onClick={toggleSound}>
            {sound ? <Volume2 size={19} /> : <VolumeX size={19} />}
          </button>
        </div>
      </header>
      <div ref={cover} className={styles.cover} data-single={single}>
        <div className={styles.spread}>
          {visible.map(page => (
            <article key={page.first} className={styles.page}>
              <header>
                <span>{book}</span>
                <span>{chapter}:{page.first}{page.last > page.first && `–${page.last}`}</span>
              </header>
              <p>
                {page.first === 1 && <span className={styles.chapter}>{chapter}</span>}
                {page.verses.map((text, offset) => {
                  const n = page.first + offset;
                  const Tag = n >= verse && n <= endVerse ? "mark" : "span";
                  return <Tag key={n}><sup>{n}</sup> {text}{" "}</Tag>;
                })}
              </p>
            </article>
          ))}
          <div aria-hidden="true" ref={leaf} className={styles.turn} />
        </div>
      </div>
      <nav className={styles.paging} aria-label="Bible navigation">
        <button type="button" disabled={!onPrevious} onClick={onPrevious} aria-label="Previous chapter">
          <ChevronFirst size={18} aria-hidden="true" /><span>Previous chapter</span>
        </button>
        <div>
          {pages.length > step && (
            <button type="button" disabled={start === 0} aria-label="Previous page"
              onClick={() => onPage(pages[start - step].first)}>
              <ChevronLeft size={19} aria-hidden="true" />
            </button>
          )}
          <span role="status">{reference}</span>
          {pages.length > step && (
            <button type="button" disabled={next >= pages.length} aria-label="Next page"
              onClick={() => onPage(pages[next].first)}>
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          )}
        </div>
        <button type="button" disabled={!onNext} onClick={onNext} aria-label="Next chapter">
          <span>Next chapter</span><ChevronLast size={18} aria-hidden="true" />
        </button>
      </nav>
    </section>
  );
}
