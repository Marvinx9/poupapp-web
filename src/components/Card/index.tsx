import styles from "./card.module.css";
import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
};

function Card({ children }: CardProps) {
  return <div className={styles.card}>{children}</div>;
}

export function CardHeader({ children }: CardProps) {
  return <div className={styles.header}>{children}</div>;
}

export function CardBody({ children }: CardProps) {
  return <div className={styles.body}>{children}</div>;
}

Card.Header = CardHeader;
Card.Body = CardBody;

export default Card;
