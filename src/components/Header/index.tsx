import styles from "./header.module.css";
import type { ReactNode } from "react";

type HeaderProps = {
  children: ReactNode;
};

export function Header({ children }: HeaderProps) {
  return <div className={styles.header}>{children}</div>;
}
