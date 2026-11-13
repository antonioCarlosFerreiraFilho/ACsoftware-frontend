// Css
import styles from "./Background.module.css";
// React
import { useMemo } from "react";

// Function Animated
function generateStars(amount) {
  return Array.from({ length: amount }, () => {
    const x = Math.floor(Math.random() * 2000);
    const y = Math.floor(Math.random() * 2000);

    return `${x}px ${y}px #FFF`;
  }).join(", ");
}

export default function Background() {
  const smallStars = useMemo(() => generateStars(700), []);
  const mediumStars = useMemo(() => generateStars(200), []);
  const bigStars = useMemo(() => generateStars(100), []);

  return (
    <div className={styles.background} aria-hidden="true">
      <div
        className={styles.starsSmall}
        style={{ "--star-shadow": smallStars }}
      />

      <div
        className={styles.starsMedium}
        style={{ "--star-shadow": mediumStars }}
      />

      <div className={styles.starsBig} style={{ "--star-shadow": bigStars }} />
    </div>
  );
}
