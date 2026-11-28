// Css
import styles from "./About.module.css";
// Components
import AboutBanner from "../../components/AboutBanner/AboutBanner";
import CardIntro from "../../components/CardIntro/CardIntro";
import ServicesInfo from "../../components/ServicesInfo/ServicesInfo";
import AboutProfessionals from "../../components/AboutProfessionals/AboutProfessionals";
import InfoCustomers from "../../components/InfoCustomers/InfoCustomers";

const About = () => {
  return (
    <main className={styles.About}>
      {/* Container: AboutBanner */}
      <header>
        <AboutBanner />
      </header>
      {/* Container: CardIntro, ServicesInfo */}
      <nav>
        <ul>
          <li className={styles.About_container_CardIntro}>
            <CardIntro />
          </li>
          <li className={styles.About_container_ServicesInfo}>
            <ServicesInfo />
          </li>
        </ul>
      </nav>
      {/*-- Container: AboutProfessionals */}
      <article>
        <AboutProfessionals />
      </article>
      {/*-- Container: InfoCustomers */}
      <footer>
        <InfoCustomers />
      </footer>
    </main>
  );
};

export default About;
