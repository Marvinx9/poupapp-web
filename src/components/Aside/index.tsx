import styles from "./aside.module.css";
import logo from "../../assets/logo.svg";

export function Aside() {
  return (
    <aside className={styles.aside}>
      <img className={styles.logo} src={logo} alt="" />
      <p className={styles.footer}>
        Desenvolvido por Alura. Projeto fictício sem fins comerciais.
      </p>
    </aside>
  );
}
