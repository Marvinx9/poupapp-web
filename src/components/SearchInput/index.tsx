import styles from "./search-input.module.css";
import { IconSearch } from "../Icons";

type SearchInputProps = {
  placeholder: string;
  type: string;
  id: string;
};

export function SearchInput(props: SearchInputProps) {
  return (
    <div className={styles.container}>
      <IconSearch />
      <input className={styles.input} {...props} />
    </div>
  );
}
