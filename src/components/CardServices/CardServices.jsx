// Css
import styles from "./CardServices.module.css";
// React
import { NavLink } from "react-router-dom";
// Icons
import { IoCalendarSharp } from "react-icons/io5";
import { IoIosArrowDropright } from "react-icons/io";

const CardServices = () => {
  return (
    <section className={styles.CardServices}>
      <main>
        <article className={styles.CardServices_Card}>
          <NavLink to="/service/12345">
            <figure>
              <img src="/Banner/ban_00.jpg" alt="Paisagem, Paris" />
            </figure>
            <h1>Holiday, Resort</h1>
            <h2>Las Terrazas Resort</h2>
            <div>
              <IoCalendarSharp className={styles.CardServices_Card_icon} />
              <p>Janeiro 14, 2026</p>
            </div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil
              voluptates enim velit dolorum porro sequi corrupti possimus magnam
              quis! Voluptatem vitae maxime possimus sed. Quidem laboriosam
              incidunt soluta repellat voluptate.
            </p>
            <ul>
              <li>
                <IoIosArrowDropright
                  className={styles.CardServices_Card_icon_arrow}
                />
              </li>
              <li>
                <p>Saiba Mais.....</p>
              </li>
            </ul>
          </NavLink>
          <NavLink>
            <figure>
              <img src="/Banner/ban_01.jpg" alt="Paisagem, Paris" />
            </figure>
            <h1>Holiday, Resort</h1>
            <h2>Las Terrazas Resort</h2>
            <div>
              <IoCalendarSharp className={styles.CardServices_Card_icon} />
              <p>Janeiro 14, 2026</p>
            </div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil
              voluptates enim velit dolorum porro sequi corrupti possimus magnam
              quis! Voluptatem vitae maxime possimus sed. Quidem laboriosam
              incidunt soluta repellat voluptate.
            </p>
            <ul>
              <li>
                <IoIosArrowDropright
                  className={styles.CardServices_Card_icon_arrow}
                />
              </li>
              <li>
                <p>Saiba Mais.....</p>
              </li>
            </ul>
          </NavLink>
          <NavLink>
            <figure>
              <img src="/Banner/ban_02.jpg" alt="Paisagem, Paris" />
            </figure>
            <h1>Holiday, Resort</h1>
            <h2>Las Terrazas Resort</h2>
            <div>
              <IoCalendarSharp className={styles.CardServices_Card_icon} />
              <p>Janeiro 14, 2026</p>
            </div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil
              voluptates enim velit dolorum porro sequi corrupti possimus magnam
              quis! Voluptatem vitae maxime possimus sed. Quidem laboriosam
              incidunt soluta repellat voluptate.
            </p>
            <ul>
              <li>
                <IoIosArrowDropright
                  className={styles.CardServices_Card_icon_arrow}
                />
              </li>
              <li>
                <p>Saiba Mais.....</p>
              </li>
            </ul>
          </NavLink>
        </article>
      </main>
      <aside className={styles.CardServices_Pagination}>
        <div>
          <h4>1</h4>
          <h4>2</h4>
          <h4>3</h4>
          <h4>4</h4>
        </div>
      </aside>
    </section>
  );
};

export default CardServices;
