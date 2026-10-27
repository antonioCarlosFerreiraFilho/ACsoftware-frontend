// Css
import styles from "./FooterTop.module.css";
// React
import { NavLink } from "react-router-dom";

const FooterTop = () => {
  return (
    <main className={styles.FooterTop}>
      {/*-- Header --*/}
      <header className={styles.FooterTop_Header}>
        <article>
          <figure>
            <img src="/Banner/Logo.png" alt="" />
          </figure>
          <h1>
            Software<strong>&</strong>hardware
          </h1>
        </article>
        <aside>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates,
            delectus? Cum, asperiores officiis. Officia deleniti necessitatibus.
          </p>
        </aside>
      </header>
      {/*-- OurLinks --*/}
      <section className={styles.FooterTop_OurLinks}>
        <aside>
          <h2>Our Links</h2>
          <nav>
            <NavLink>home</NavLink>
            <NavLink>About Us</NavLink>
            <NavLink>Services</NavLink>
            <NavLink>Contact Us</NavLink>
            <NavLink>Blog</NavLink>
            <NavLink>Segurança</NavLink>
            <NavLink>Horarios</NavLink>
          </nav>
        </aside>
      </section>
      {/*-- LastedPosts --*/}
      <article className={styles.FooterTop_LastedPosts}>
        <aside>
          <h3>Lasted Posts</h3>
          <nav>
            <NavLink></NavLink>
          </nav>
        </aside>
      </article>
    </main>
  );
};

export default FooterTop;
