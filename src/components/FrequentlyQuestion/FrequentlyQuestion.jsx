// Css
import styles from "./FrequentlyQuestion.module.css";
// React Icons
import { FaArrowDown } from "react-icons/fa";

const FrequentlyQuestion = () => {
  return (
    <main className={styles.FrequentlyQuestion}>
      <section>
        <article className={styles.FrequentlyQuestion_Quest}>
          <h1>Frequently Asked Questions</h1>
          <nav>
            <ul>
              <li>
                <p>Vivamus rhoncus ante a ipsum imperdiet ?</p>
                <span>
                  <FaArrowDown />
                </span>
              </li>
              <li>
                <p>Integer id dolor at nisi laoreet iaculis vitae ?</p>
                <span>
                  <FaArrowDown />
                </span>
              </li>
              <li>
                <p>Donec venenatis elit dignissim, posuere ?</p>
                <span>
                  <FaArrowDown />
                </span>
              </li>
              <li>
                <p>Donec venenatis elit dignissim, posuere ?</p>
                <span>
                  <FaArrowDown />
                </span>
              </li>
            </ul>
          </nav>
        </article>
        <article className={styles.FrequentlyQuestion_Quest_image}>
          <figure>
            <img src="/Banner/FrequentlyQuests.png" alt="viewsCam" />
          </figure>
        </article>
      </section>
    </main>
  );
};

export default FrequentlyQuestion;
