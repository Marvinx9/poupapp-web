import styles from "./main.module.css";
import type { ReactNode } from "react";

type MainProps = {
  children: ReactNode;
};

export function Main({ children }: MainProps) {
  return <main className={styles.container}>{children}</main>;
}
