import type { ReactNode } from "react";
import styles from "./faq.module.css";
export function FaqHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className={styles.heading}>
      {children}
    </h2>
  );
}
