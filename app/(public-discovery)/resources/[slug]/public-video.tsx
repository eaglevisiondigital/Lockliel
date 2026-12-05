"use client";

import { useState } from "react";
import styles from "../resource.module.css";

type PublicVideoProps = {
  title: string;
  videoId: string;
  videoUrl: string;
};

export function PublicVideo({ title, videoId, videoUrl }: PublicVideoProps) {
  const [showPlayer, setShowPlayer] = useState(false);

  return (
    <section className={styles.video} aria-label="Resource video">
      <div className={styles.videoControls}>
        <button
          type="button"
          className={styles.primaryLink}
          aria-expanded={showPlayer}
          aria-controls="resource-player"
          onClick={() => setShowPlayer(!showPlayer)}
        >
          {showPlayer ? "Hide video player" : "Load YouTube player"}
        </button>
        <a href={videoUrl} referrerPolicy="no-referrer">Watch on YouTube</a>
      </div>
      <p className={styles.videoNote}>Loading the player connects to YouTube, which may collect data.</p>
      <div id="resource-player" hidden={!showPlayer}>
        {showPlayer && (
          <iframe
            title={title}
            className={styles.player}
            src={`https://www.youtube-nocookie.com/embed/${videoId}`}
            referrerPolicy="strict-origin"
            allowFullScreen
          />
        )}
      </div>
    </section>
  );
}
