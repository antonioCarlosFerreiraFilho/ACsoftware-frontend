// Css
import styles from "./Home.module.css";
// Components
import Header from "../../components/Header/Header";
import BannerIntro from "../../components/BannerIntro/BannerIntro";
import FastQuote from "../../components/FastQuote/FastQuote";
import AboutEnterprise from "../../components/AboutEnterprise/AboutEnterprise";
import TechYourProject from "../../components/TechYourProject/TechYourProject";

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
    </main>
  );
};

export default Home;
