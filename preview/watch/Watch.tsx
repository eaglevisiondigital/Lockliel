import { useEffect, useRef, useState } from "react";
import { ArrowLeft, BookOpen, ChevronDown, CircleUserRound, ListVideo, MonitorPlay, Smartphone } from "lucide-react";
import { Bible } from "./Bible";
import { Notes } from "./Notes";
import { Player } from "./Player";
import { ReferenceInput } from "./ReferenceInput";
import { Short, ScriptureCard } from "./Short";
import { Teaching } from "./Teaching";
import { cueAt, lastCueAt } from "./timeline.mjs";
import { stamp } from "./notes.mjs";
import type { Passage, Reading, Scripture } from "./scripture.mjs";
import mark from "../../public/lockliel-mark.png?url";
import teachingVideo from "./media/test-teaching.mp4";
import teachingPoster from "./media/test-teaching.jpg?url";
import captions from "./media/test-teaching.vtt?url";
import shortVideo from "./media/test-short.mp4";
import shortPoster from "./media/test-short.jpg?url";

type WatchProps = {
  scripture: Scripture;
  teaching: Reading[];
  short: Reading[];
  teachingId: string;
  shortId: string;
};

type ReaderProps = {
  scripture: Scripture;
  passage: Passage;
  setManual: (passage: Passage) => void;
  following?: boolean;
  onFollow?: () => void;
};

function Reader({ scripture, passage, setManual, following, onFollow }: ReaderProps) {
  const { index, verse, endVerse } = passage;
  const open = (index: number, verse = 1) => setManual({ index, verse, endVerse: verse });
  const input = <ReferenceInput onLookup={reference => {
    const passage = scripture.lookup(reference);
    if (!passage) return false;
    setManual(passage);
    return true;
  }} />;

  return (
    <Bible
      chapter={scripture.chapters[index]}
      verse={verse}
      endVerse={endVerse}
      input={input}
      following={following}
      onFollow={onFollow}
      onPage={verse => open(index, verse)}
      onPrevious={index > 0 ? () => open(index - 1) : undefined}
      onNext={index + 1 < scripture.chapters.length ? () => open(index + 1) : undefined}
    />
  );
}

function ShortView({ scripture, short, shortId, onClose }: Pick<WatchProps, "scripture" | "short" | "shortId"> & { onClose: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const [cue, setCue] = useState(() => cueAt(short, 0));
  const [reading, setReading] = useState<Passage | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const resume = useRef(false);

  function showPassage(passage: Passage) {
    if (!video.current) return;
    resume.current = !video.current.paused;
    video.current.pause();
    setReading(passage);
    dialog.current?.showModal();
  }

  function closePassage() {
    setReading(null);
    if (resume.current) void video.current?.play().catch(() => {});
  }

  return (
    <Short onClose={() => { if (!dialog.current?.open) onClose(); }} player={
      <>
        <Player
          videoRef={video}
          vertical
          onTime={time => setCue(cueAt(short, time))}
          source={shortId === "test-short"
            ? { type: "test", src: shortVideo, poster: shortPoster }
            : { type: "bunny", videoId: shortId }}
        >
          {cue && (
            <ScriptureCard
              key={cue.start}
              reference={cue.reference}
              text={scripture.chapters[cue.passage.index].verses.slice(cue.passage.verse - 1, cue.passage.endVerse).join(" ")}
              onOpen={() => showPassage(cue.passage)}
            />
          )}
        </Player>
        <dialog ref={dialog} className="reading" aria-label="Read scripture" onClose={closePassage}>
          <button className="back" onClick={() => dialog.current?.close()}>
            <ArrowLeft size={18} aria-hidden /> Back to short
          </button>
          {reading && <Reader scripture={scripture} passage={reading} setManual={setReading} />}
        </dialog>
      </>
    } />
  );
}

export function Watch({ scripture, teaching, short, teachingId, shortId }: WatchProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [vertical, setVertical] = useState(location.hash === "#short");
  const [viewer, setViewer] = useState("1");
  const [time, setTime] = useState(0);
  const [current, setCue] = useState(teaching[0]);
  const [manual, setManual] = useState<Passage | null>(null);

  useEffect(() => {
    function navigate() {
      const isShort = location.hash === "#short";
      setVertical(isShort);
      if (isShort) video.current?.pause();
      requestAnimationFrame(() => {
        if (location.hash === "#teaching") {
          document.getElementById("teaching")?.focus();
          window.scrollTo(0, 0);
        }
        if (location.hash === "#bible" || location.hash === "#notes") {
          document.getElementById(location.hash.slice(1))?.scrollIntoView();
        }
      });
    }
    navigate();
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  function onTime(seconds: number) {
    setTime(Math.floor(seconds));
    setCue(lastCueAt(teaching, seconds) ?? teaching[0]);
  }

  function seek(seconds: number) {
    const player = video.current;
    if (!player) return;
    player.currentTime = Number.isFinite(player.duration) ? Math.min(seconds, player.duration) : seconds;
    onTime(player.currentTime);
  }

  return (
    <>
      <div hidden={vertical} id="teaching" tabIndex={-1}>
        <header className="mast">
          <div className="shell mast-row">
            <div className="brand"><span style={{ backgroundImage: 'url(' + mark + ')' }} />Lockliel <small>Preview</small></div>
            <nav aria-label="Watch modes">
              <a aria-current="page" href="#teaching"><MonitorPlay size={18} />Teaching</a>
              <a href="#short"><Smartphone size={17} />Short</a>
            </nav>
            <label className="viewer">
              <CircleUserRound size={21} strokeWidth={1.6} aria-hidden />
              Viewer {viewer} <ChevronDown size={15} aria-hidden />
              <select aria-label="Preview viewer" value={viewer} onChange={e => setViewer(e.target.value)}>
                <option value="1">Viewer 1</option>
                <option value="2">Viewer 2</option>
              </select>
            </label>
          </div>
        </header>
        <main className="shell">
          <div className="title-row">
            <h1>Walking by Faith</h1>
            <div className="jumps">
              <a href="#bible" onClick={() => setManual(null)}><BookOpen size={17} aria-hidden />{current.reference}</a>
              <label>
                <ListVideo size={18} aria-hidden />Passages <ChevronDown size={15} aria-hidden />
                <select aria-label="Jump to a passage in the video" value="" onChange={e => { setManual(null); seek(Number(e.target.value)); }}>
                  <option value="" disabled>Jump to passage</option>
                  {teaching.map(c => <option key={c.start} value={c.start}>{stamp(c.start)} · {c.reference}</option>)}
                </select>
              </label>
            </div>
          </div>
          <Teaching
            player={<Player videoRef={video} onTime={onTime}
              source={teachingId === "test-teaching"
                ? { type: "test", src: teachingVideo, poster: teachingPoster, captions }
                : { type: "bunny", videoId: teachingId }} />}
            notes={<div id="notes"><Notes viewerId={viewer} teachingId={teachingId} currentTime={time} onSeek={seek} /></div>}
            bible={
              <div id="bible">
                <Reader scripture={scripture} passage={manual ?? current.passage}
                  setManual={setManual} following={!manual}
                  onFollow={() => setManual(manual ? null : current.passage)} />
              </div>
            }
          />
        </main>
      </div>
      {vertical && <ShortView scripture={scripture} short={short} shortId={shortId} onClose={() => { location.hash = "teaching"; }} />}
    </>
  );
}
