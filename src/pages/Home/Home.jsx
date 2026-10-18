// Css
import styles from "./Home.module.css";
// Components
import BannerIntro from "../../components/BannerIntro/BannerIntro";
import AboutEnterprise from "../../components/AboutEnterprise/AboutEnterprise";
import InfiniteCarousel from "../../components/InfiniteCarousel/InfiniteCarousel";
import TechYourProject from "../../components/TechYourProject/TechYourProject";

const Home = () => {
  return (
    <main className={styles.Home}>
      {/*-- Banner --*/}
      <section>
        <BannerIntro />
      </section>
      {/*-- AboutEnterprise --*/}
      <section>
        <AboutEnterprise />
      </section>
      {/*-- InfiniteCarousel --*/}
      <section>
        <InfiniteCarousel />
      </section>
      {/*-- TechYourProject --*/}
      <section>
        <TechYourProject />
      </section>
    </main>
  );
};

export default Home;
