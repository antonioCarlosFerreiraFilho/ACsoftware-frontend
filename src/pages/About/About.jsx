// Css
import styles from "./About.module.css";
// Components
import AboutBanner from "../../components/AboutBanner/AboutBanner";
import InfoCustomers from "../../components/InfoCustomers/InfoCustomers";

const About = () => {
  return (
    <main className={styles.About}>
      <section>
        <AboutBanner />
      </section>
    </main>
  );
};

export default About;
