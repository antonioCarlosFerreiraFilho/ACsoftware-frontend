// Css
import styles from "./Home.module.css";
// Components
import Header from "../../components/Header/Header";
import BannerIntro from "../../components/BannerIntro/BannerIntro";
import AboutEnterprise from "../../components/AboutEnterprise/AboutEnterprise";
import TechYourProject from "../../components/TechYourProject/TechYourProject";
import InfiniteCarousel from "../../components/InfiniteCarousel/InfiniteCarousel";
import BestExpert from "../../components/BestExpert/BestExpert";
import FrequentlyQuestion from "../../components/FrequentlyQuestion/FrequentlyQuestion";

const Home = () => {
  return (
    <main className={styles.Home}>
      {/*-- Header --*/}
      <section>
        <Header />
      </section>
      {/*-- Banner --*/}
      <section>
        <BannerIntro />
      </section>
      {/*-- AboutEnterprise --*/}
      <section>
        <AboutEnterprise />
      </section>
      {/*-- TechYourProject --*/}
      <section>
        <TechYourProject />
      </section>
      {/*-- BestExpert --*/}
      <section>
        <BestExpert />
      </section>
      {/*-- FrequentlyQuestion --*/}
      <section>
        <FrequentlyQuestion />
      </section>
    </main>
  );
};

export default Home;
