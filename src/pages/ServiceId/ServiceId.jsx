// Css
import styles from "./ServiceId.module.css";
// Components
import AboutBanner from "../../components/AboutBanner/AboutBanner";
import Service from "../../components/Service/Service";
import BrokenBox from "../../components/BrokenBox/BrokenBox";
import InfoCustomers from "../../components/InfoCustomers/InfoCustomers";

const ServiceId = () => {
  return (
    <main className={styles.ServiceId}>
      <section>
        <AboutBanner />
      </section>
      <section className={styles.ServiceId_container}>
        <aside className={styles.ServiceId_container_Service_BrokenBox}>
          <article className={styles.ServiceId_container_Service}>
            <Service />
          </article>
          <article className={styles.ServiceId_container_BrokenBox}>
            <BrokenBox />
          </article>
        </aside>
      </section>
      <section>
        <InfoCustomers />
      </section>
    </main>
  );
};

export default ServiceId;
