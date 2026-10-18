// Css
import styles from "./InfiniteCarousel.module.css";
// Components
import Background from "../Background/Background";

const InfiniteCarousel = () => {
  return (
    <main className={styles.InfiniteCarousel}>
      <Background />
      <section>
        <ul>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
          <li></li>
        </ul>
      </section>
    </main>
  );
};

export default InfiniteCarousel;
