/// <reference types="vite/client" />
import { useEffect, useEffectEvent, useRef, useState, type ReactNode, type RefObject } from "react";
import { ClosedCaption, Maximize, Minimize, Pause, Play, Video, Volume2, VolumeX } from "lucide-react";
import styles from "./player.module.css";
import { streamUrl } from "./media.mjs";

type Source =
  | { type: "test"; src: string; poster: string; captions?: string }
  | { type: "bunny"; videoId: string };

type PlayerProps = {
  source: Source;
  videoRef: RefObject<HTMLVideoElement | null>;
  vertical?: boolean;
  onTime: (seconds: number) => void;
  children?: ReactNode;
};

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

function fill(fraction: number) {
  const progress = `${fraction * 100}%`;
  return { backgroundImage: `linear-gradient(to right, #efd09a ${progress}, #ffffff60 ${progress})` };
}

export function Player({ source, videoRef, vertical = false, onTime, children }: PlayerProps) {
  const frame = useRef<HTMLDivElement>(null);
  const src = source.type === "test" ? source.src : streamUrl(import.meta.env.VITE_LOCKLIEL_BUNNY_HOST, source.videoId);
  const captions = !vertical && source.type === "test" ? source.captions : undefined;
  const trackRef = useRef<HTMLTrackElement>(null);
  const [showCaptions, setShowCaptions] = useState(false);
  const [caption, setCaption] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [rate, setRate] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [failed, setFailed] = useState(false);

  // Let the browser parse and time WebVTT, but render above our controls.
  useEffect(() => {
    const track = trackRef.current?.track;
    if (!track) return;
    function readCues() {
      const active = Array.from(track?.activeCues ?? []) as VTTCue[];
      setCaption(active.map((cue) => cue.text).join(" "));
    }
    track.addEventListener("cuechange", readCues);
    track.mode = "hidden";
    return () => track.removeEventListener("cuechange", readCues);
  }, [captions]);

  // Match cues to the media clock between the browser's coarse timeupdates.
  // timeupdate also covers browsers without a frame callback.
  const notifyFrame = useEffectEvent(onTime);
  useEffect(() => {
    const video = videoRef.current;
    if (!playing || !video?.requestVideoFrameCallback) return;
    function tick() {
      if (!video || video.paused) return;
      notifyFrame(video.currentTime);
      id = video.requestVideoFrameCallback(tick);
    }
    let id = video.requestVideoFrameCallback(tick);
    return () => video.cancelVideoFrameCallback(id);
  }, [playing, videoRef]);

  useEffect(() => {
    function sync() {
      setExpanded(!!document.fullscreenElement?.contains(frame.current));
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && !document.fullscreenElement) setExpanded(false);
    }
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  async function toggleFullscreen() {
    if (document.fullscreenElement) return document.exitFullscreen();
    const target = vertical ? frame.current?.closest("main") : frame.current;
    if (expanded) return setExpanded(false);
    try {
      await target?.requestFullscreen();
    } catch {
      // Inline fullscreen keeps our controls available on mobile Safari.
      if (!vertical) setExpanded(true);
    }
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) return video.pause();
    video.play().catch((error) => {
      if (error.name !== "AbortError") setFailed(true);
    });
  }

  function updateTime(video: HTMLVideoElement) {
    setElapsed(video.currentTime);
    onTime(video.currentTime);
  }

  function seek(seconds: number) {
    const video = videoRef.current;
    if (!video || !duration) return;
    video.currentTime = Math.max(0, Math.min(duration, seconds));
    updateTime(video);
  }

  function setSound(value: number) {
    const video = videoRef.current;
    if (!video) return;
    video.volume = value;
    video.muted = value === 0;
  }

  const action = playing ? "Pause" : "Play";
  const size = expanded ? "Exit fullscreen" : "Fullscreen";

  return (
    <div
      ref={frame}
      role="group"
      aria-label={vertical ? "Short video player" : "Teaching video player"}
      className={`${styles.player} ${vertical ? styles.vertical : ""} ${expanded ? styles.expanded : ""}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={source.type === "test" ? source.poster : undefined}
        playsInline
        preload="metadata"
        disablePictureInPicture={vertical}
        onPlay={() => setPlaying(true)}
        onPause={({ currentTarget }) => { setPlaying(false); updateTime(currentTarget); }}
        onTimeUpdate={({ currentTarget }) => updateTime(currentTarget)}
        onSeeking={({ currentTarget }) => updateTime(currentTarget)}
        onSeeked={({ currentTarget }) => updateTime(currentTarget)}
        onDurationChange={({ currentTarget }) => {
          setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0);
        }}
        onVolumeChange={({ currentTarget }) => setVolume(currentTarget.muted ? 0 : currentTarget.volume)}
        onRateChange={({ currentTarget }) => setRate(currentTarget.playbackRate)}
        onError={(event) => {
          if (event.target === event.currentTarget) setFailed(true);
        }}
      >
        {captions && (
          <track ref={trackRef} kind="captions" src={captions} srcLang="en" label="English"
            onError={() => setCaption("Captions unavailable.")} />
        )}
      </video>
      {source.type === "test" && (
        <span className={styles.badge}><Video size={15} aria-hidden /> Test asset</span>
      )}
      {failed || !src ? (
        <div className={styles.error} role="alert">
          Video unavailable.
          {src && <button type="button" onClick={() => {
            setFailed(false);
            videoRef.current?.load();
            togglePlay();
          }}>Try again</button>}
        </div>
      ) : (
        <button
          type="button"
          aria-label={`${action} video`}
          className={styles.surface}
          onClick={togglePlay}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              seek(elapsed + (event.key === "ArrowLeft" ? -5 : 5));
            }
          }}
        >
          {!playing && <span><Play size="39%" fill="currentColor" strokeWidth={1} aria-hidden /></span>}
        </button>
      )}
      {children}
      <div className={styles.controls}>
        {captions && showCaptions && caption && <div className={styles.caption}>{caption}</div>}
        <input
          type="range"
          aria-label="Seek"
          aria-valuetext={`${clock(elapsed)} of ${clock(duration)}`}
          min={0}
          max={duration}
          step={0.01}
          value={elapsed}
          disabled={!duration}
          style={fill(duration ? elapsed / duration : 0)}
          onChange={(event) => seek(event.currentTarget.valueAsNumber)}
        />
        <div className={styles.row}>
          <button type="button" aria-label={action} title={action} onClick={togglePlay} disabled={failed || !src}>
            {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
          </button>
          <button
            type="button"
            aria-label={volume ? "Mute" : "Unmute"}
            title={volume ? "Mute" : "Unmute"}
            onClick={() => {
              const video = videoRef.current;
              if (!video) return;
              if (!video.volume) setSound(1);
              else video.muted = !video.muted;
            }}
          >
            {volume ? <Volume2 /> : <VolumeX />}
          </button>
          <input
            className={styles.volume}
            type="range"
            aria-label="Volume"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            style={fill(volume)}
            onChange={(event) => setSound(event.currentTarget.valueAsNumber)}
          />
          <span className={styles.time}>{clock(elapsed)} <span>/</span> {clock(duration)}</span>
          {captions && (
            <button
              type="button"
              aria-label="Closed captions"
              aria-pressed={showCaptions}
              title={showCaptions ? "Hide captions" : "Show captions"}
              onClick={() => setShowCaptions((visible) => !visible)}
            >
              <ClosedCaption />
            </button>
          )}
          <select
            aria-label="Playback speed"
            title="Playback speed"
            value={rate}
            onChange={(event) => {
              if (videoRef.current) videoRef.current.playbackRate = Number(event.currentTarget.value);
            }}
          >
            {[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map((value) => (
              <option key={value} value={value}>{value}×</option>
            ))}
          </select>
          {(!vertical || document.fullscreenEnabled) && (
            <button type="button" aria-label={size} title={size} onClick={toggleFullscreen}>
              {expanded ? <Minimize /> : <Maximize />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
