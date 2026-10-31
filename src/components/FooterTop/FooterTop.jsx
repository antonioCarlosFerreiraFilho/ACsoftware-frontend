// Css
import styles from "./FooterTop.module.css";
// React
import { NavLink } from "react-router-dom";
// Icons
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

const FooterTop = () => {
  return (
    <main className={styles.FooterTop}>
      <section className={styles.FooterTop_Container}>
        {/*-- Container: FooterTop_Header, FooterTop_OurLinks --*/}
        <aside className={styles.FooterTop_container}>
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
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptates, delectus? Cum, asperiores officiis. Officia deleniti
                necessitatibus.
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
        </aside>
        {/*-- LastedPosts --*/}
        <article className={styles.FooterTop_LastedPosts}>
          <aside>
            <h3>Lasted Posts</h3>
            <nav>
              <NavLink>
                <figure>
                  <img src="/Banner/FrequentlyQuests.png" alt="image Post" />
                </figure>
                <article>
                  <h4>Nothing Impossible to neet hard work</h4>
                  <p>07 / 03 / 2025</p>
                </article>
              </NavLink>

              <NavLink>
                <figure>
                  <img src="/Banner/FrequentlyQuests.png" alt="image Post" />
                </figure>
                <article>
                  <h4>Nothing Impossible to neet hard work</h4>
                  <p>07 / 03 / 2025</p>
                </article>
              </NavLink>
            </nav>
          </aside>
        </article>
        {/*-- LastedPosts --*/}
        <article className={styles.FooterTop_Social}>
          <nav>
            <NavLink>
              <FaInstagram className={styles.FooterTop_Social_incos} />
            </NavLink>
            <NavLink>
              <FaFacebookF className={styles.FooterTop_Social_incos} />
            </NavLink>
            <NavLink>
              <FaWhatsapp className={styles.FooterTop_Social_incos} />
            </NavLink>
          </nav>
        </article>
      </section>
    </main>
  );
};

export default FooterTop;
