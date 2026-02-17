import styles from "./aside.module.css";
import logo from "../../assets/logo.svg";
import logo_smal from "../../assets/logo-small.svg";

export function Aside() {
  return (
    <aside className={styles.aside}>
      <img className={styles.logo} src={logo} alt="" />
      <img className={styles.logo_smal} src={logo_smal} alt="" />
      <p className={styles.footer}>
        Desenvolvido por Alura. Projeto fictício sem fins comerciais.
      </p>
    </aside>
  );
}
