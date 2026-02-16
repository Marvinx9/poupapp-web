import styles from "./typography.module.css";
import type { ElementType, ReactNode } from "react";

type TypographyProps = {
  children: ReactNode;
  variant: "h1" | "h2" | "body";
};

const TAGS: Record<TypographyProps["variant"], ElementType> = {
  h1: "h1",
  h2: "h2",
  body: "p",
};

export function Typography({ children, variant }: TypographyProps) {
  const Component = TAGS[variant] || "p";
  const variantClass = styles[variant] || styles.p;

  return <Component className={variantClass}>{children}</Component>;
}
