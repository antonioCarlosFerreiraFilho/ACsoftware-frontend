// Css
import styles from "./ScrollBox.module.css";
// React
import { NavLink } from "react-router-dom";
// Icons
import { FaArrowRight } from "react-icons/fa";

const ScrollBox = () => {
  return (
    <aside className={styles.ScrollBox}>
      {/*- container -*/}
      <section className={styles.ScrollBox_Services_list}>
        <article>
          <h1>
            <strong>|</strong> Services List
          </h1>
          <nav>
            <NavLink>
              <p>IT Design</p>
              <span>
                <FaArrowRight />
              </span>
            </NavLink>
            <NavLink>
              <p>IT Management</p>
              <span>
                <FaArrowRight />
              </span>
            </NavLink>
            <NavLink>
              <p>Web Site</p>
              <span>
                <FaArrowRight />
              </span>
            </NavLink>
            <NavLink>
              <p>SEO & Content</p>
              <span>
                <FaArrowRight />
              </span>
            </NavLink>
          </nav>
        </article>
      </section>
      <footer>
        <article>
          <aside>
            <h2>If You Need Any Help Contact With Us</h2>
            <span></span>
          </aside>
          <p>+351 932 015 787</p>
        </article>
      </footer>
    </aside>
  );
};

export default ScrollBox;
