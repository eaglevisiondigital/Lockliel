"use client";

import { Share2 } from "lucide-react";
import { useId, useRef, useState } from "react";
import styles from "./share-hope.module.css";

type ShareHopeProps = Readonly<{
  path: string;
  title: string;
}>;

export function ShareHope({ path, title }: ShareHopeProps) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const linkInput = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState("");
  const [hasNativeShare, setHasNativeShare] = useState(false);
  const [status, setStatus] = useState("");

  const openShare = () => {
    const canonical = new URL(window.location.origin);
    canonical.pathname = path.split(/[?#]/, 1)[0];
    const nextUrl = canonical.href;
    setUrl(nextUrl);
    setStatus("");
    setHasNativeShare(
      typeof navigator.share === "function" &&
        (navigator.canShare?.({ title, url: nextUrl }) ?? true),
    );
    dialog.current?.showModal();
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied.");
    } catch {
      linkInput.current?.focus();
      linkInput.current?.select();
      setStatus("Copy the link from the selected field.");
    }
  };

  const shareNatively = async () => {
    setStatus("");
    try {
      await navigator.share({ title, url });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setStatus("Device sharing is unavailable. You can copy the link instead.");
      }
    }
  };

  return (
    <div className={styles.bar}>
      <button
        type="button"
        ref={trigger}
        className={styles.trigger}
        aria-haspopup="dialog"
        onClick={openShare}
      >
        <Share2 aria-hidden="true" size={18} />
        Share Hope
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-resource`}
        onClose={() => trigger.current?.focus()}
      >
        <div className={styles.dialogHeading}>
          <h2 id={`${id}-title`}>Share Hope</h2>
          <button
            type="button"
            className={styles.secondary}
            onClick={() => dialog.current?.close()}
          >
            Close
          </button>
        </div>
        <p id={`${id}-resource`} className={styles.resource}>{title}</p>
        <label htmlFor={`${id}-link`} className={styles.label}>Share link</label>
        <input
          ref={linkInput}
          id={`${id}-link`}
          className={styles.linkInput}
          type="url"
          value={url}
          readOnly
          spellCheck={false}
        />
        <div className={styles.actions}>
          <button type="button" className={styles.secondary} onClick={copyLink}>
            Copy link
          </button>
          {hasNativeShare && (
            <button type="button" className={styles.trigger} onClick={shareNatively}>
              Share using your device
            </button>
          )}
        </div>
        <p className={styles.status} role="status">{status}</p>
      </dialog>
    </div>
  );
}
