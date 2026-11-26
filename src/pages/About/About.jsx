// Css
import styles from "./About.module.css";
// Components
import BannerServices from "../../components/BannerServices/BannerServices";
import CarouselBestService from "../../components/CarouselBestService/CarouselBestService";
import AboutEnterprise from "../../components/AboutEnterprise/AboutEnterprise";
import BestExpert from "../../components/BestExpert/BestExpert";
import FrequentlyQuestion from "../../components/FrequentlyQuestion/FrequentlyQuestion";

const About = () => {
  return (
    <main className={styles.About}>
      <section>
        <BannerServices />
      </section>
      <section>
        <AboutEnterprise />
      </section>
      <section>
        <CarouselBestService />
      </section>
      <section>
        <BestExpert />
      </section>
      <section>
        <FrequentlyQuestion />
      </section>
    </main>
  );
};

export default About;
