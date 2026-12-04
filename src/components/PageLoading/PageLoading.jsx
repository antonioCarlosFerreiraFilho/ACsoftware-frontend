import styles from "./PageLoading.module.css";
import useLoadingPages from "../../hooks/LoadingPages";

const PageLoading = () => {
  const isLoadingVisible = useLoadingPages();

  return (
    <div
      className={`${styles.loading} ${isLoadingVisible ? styles.visible : ""}`}
      aria-hidden={!isLoadingVisible}
      role="status"
      aria-label="Carregando página"
    >
      <div className={styles.spinner}></div>
    </div>
  );
};

export default PageLoading;
