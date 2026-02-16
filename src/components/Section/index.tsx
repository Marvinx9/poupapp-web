import styles from "./section.module.css";
import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
};

export function Section({ children }: SectionProps) {
  return <section className={styles.container}>{children}</section>;
}
