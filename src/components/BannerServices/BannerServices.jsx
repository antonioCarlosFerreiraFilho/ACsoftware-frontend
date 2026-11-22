// CSS
import styles from "./BannerServices.module.css";
// React
import { NavLink } from "react-router-dom";

const BannerServices = () => {
  return (
    <section className={styles.BannerServices}>
      <figure>
        <aside>
          <h1>Services Details</h1>
          <nav>
            <NavLink>Home</NavLink>
            <p>|</p>
            <NavLink>Services Details</NavLink>
          </nav>
        </aside>
      </figure>
    </section>
  );
};

export default BannerServices;
