// Css
import styles from "./AboutEnterprise.module.css";
// React
import { NavLink } from "react-router-dom";
// Components
import CarouselServices from "../CarouselServices/CarouselServices";

const AboutEnterprise = () => {
  return (
    <main className={styles.AboutEnterprise}>
      <section className={styles.AboutEnterprise_sec}>
        {/*-- Container Images --*/}
        <figure className={styles.AboutEnterprise_fig}>
          <aside className={styles.AboutEnterprise_ContainerImg_First}>
            <img
              src="/IntroInfo/AboutIntro_01.png"
              alt="images"
              className={styles.AboutEnterprise_img}
            />
          </aside>

          <span className={styles.AboutEnterprise_ContainerImg_Experience}>
            <h1>
              25 <strong>+</strong>
            </h1>
            <h2>Years of Experience</h2>
          </span>

          <aside className={styles.AboutEnterprise_ContainerImg_Last}>
            <img
              src="/IntroInfo/AboutIntro_02.png"
              alt=""
              className={styles.AboutEnterprise_img}
            />
          </aside>
        </figure>
        {/*-- Container About Card --*/}
        <article className={styles.AboutEnterprise_Art}>
          {/*-- Card Header --*/}
          <header>
            <span>
              <h1>Who We Are</h1>
              <h2>We Do Design & Develop Software Finally Launch</h2>
            </span>
          </header>
          {/*-- Card Content --*/}
          <ul>
            <li>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quos
                dolore earum debitis doloremque aspernatur officia assumenda
                dicta iusto voluptates, tempore nobis nemo! Rem ratione ea, modi
                mollitia cum facere delectus.
              </p>
            </li>
            <li>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quos
                dolore earum debitis doloremque aspernatur officia assumenda
                dicta iusto voluptates, tempore nobis nemo! Rem ratione ea, modi
                mollitia cum facere delectus. dolore earum debitis doloremque
                aspernatur officia assumenda dicta iusto voluptates, tempore
                nobis nemo! Rem ratione ea, modi mollitia cum facere delectus.
              </p>
            </li>
          </ul>
          {/*-- Card Footer --*/}
          <footer>
            <nav>
              <NavLink>Read More</NavLink>
            </nav>
          </footer>
          {/*-- Carousel --*/}
          <aside className={styles.AboutEnterprise_CarouselServices}>
            <CarouselServices />
          </aside>
        </article>
      </section>
    </main>
  );
};

export default AboutEnterprise;
