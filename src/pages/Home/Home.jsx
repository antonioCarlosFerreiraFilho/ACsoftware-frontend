// Css
import styles from "./Home.module.css";
// Components
import Header from "../../components/Header/Header";
import BannerIntro from "../../components/BannerIntro/BannerIntro";
import AboutEnterprise from "../../components/AboutEnterprise/AboutEnterprise";
import CarouselBestService from "../../components/CarouselBestService/CarouselBestService";
import TechYourProject from "../../components/TechYourProject/TechYourProject";
import BestExpert from "../../components/BestExpert/BestExpert";
import FrequentlyQuestion from "../../components/FrequentlyQuestion/FrequentlyQuestion";
import ScrollBox from "../../components/ScrollBox/ScrollBox";
import InfoCustomers from "../../components/InfoCustomers/InfoCustomers";
import CarouselServices from "../../components/CarouselServices/CarouselServices";

const Home = () => {
  return (
    <main className={styles.Home}>
      <section>
        <Header />
      </section>

      <section>
        <BannerIntro />
      </section>

      <section className={styles.Home_Container}>
        <div className={styles.Home_Container_Content}>
          <AboutEnterprise />
          <TechYourProject />
          <BestExpert />
          <FrequentlyQuestion />
          <CarouselBestService />
        </div>

        <aside className={styles.Home_Container_ScrollBox}>
          <ScrollBox />
        </aside>
      </section>

      <InfoCustomers />
    </main>
  );
};

export default Home;
