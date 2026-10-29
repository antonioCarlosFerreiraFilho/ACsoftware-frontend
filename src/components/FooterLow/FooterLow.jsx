// Css
import styles from "./FooterLow.module.css";
// React
import { NavLink } from "react-router-dom";

const FooterLow = () => {
  return (
    <main className={styles.FooterLow}>
      <section>
        <h1>
          Copyright ACFsoftware<strong>&</strong>hardware.
        </h1>
        <h2>All rights reserved.</h2>
      </section>
      <nav>
        <NavLink>Privacy</NavLink>
        <NavLink>Terms & Conditions</NavLink>
        <NavLink>Legal</NavLink>
      </nav>
    </main>
  );
};

export default FooterLow;
