// Css
import styles from "./Services.module.css";
// Components
import Header from "../../components/Header/Header";
import AboutBanner from "../../components/AboutBanner/AboutBanner";
import CardServices from "../../components/CardServices/CardServices";
import BrokenBox from "../../components/BrokenBox/BrokenBox";
import InfoCustomers from "../../components/InfoCustomers/InfoCustomers";

const Services = () => {
  return (
    <section className={styles.Services}>
      <article>
        <Header />
      </article>
      <article>
        <AboutBanner />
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
      <article>
        <InfoCustomers />
      </article>
    </section>
  );
};

export default Services;
