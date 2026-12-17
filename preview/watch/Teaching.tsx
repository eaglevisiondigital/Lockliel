import type { ReactNode } from "react";
import styles from "./teaching.module.css";

type TeachingProps = {
  player: ReactNode;
  notes: ReactNode;
  bible: ReactNode;
};

export function Teaching({ player, notes, bible }: TeachingProps) {
  return (
    <div className={styles.teaching}>
      <div className={styles.top}>
        {player}
        <div className={styles.notes}>{notes}</div>
      </div>
      {bible}
    </div>
  );
}
