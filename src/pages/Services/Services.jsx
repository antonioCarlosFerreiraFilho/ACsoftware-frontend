// Css
import styles from "./Services.module.css";
// Components
import Header from "../../components/Header/Header";
import BannerServices from "../../components/BannerServices/BannerServices";
import CardServices from "../../components/CardServices/CardServices";
import BrokenBox from "../../components/BrokenBox/BrokenBox";

const Services = () => {
  return (
    <section className={styles.Services}>
      <article>
        <Header />
      </article>
      <article className={styles.Services_BannerServices}>
        <BannerServices />
      </article>
      <article className={styles.Services_CardServices_BrokenBox}>
        <div>
          <aside className={styles.Services_CardServices}>
            <CardServices />
          </aside>
          <aside className={styles.Services_BrokenBox}>
            <BrokenBox />
          </aside>
        </div>
      </article>
    </section>
  );
};

export default Services;
