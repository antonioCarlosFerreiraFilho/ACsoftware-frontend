// Css
import styles from "./Home.module.css";
// Components
import Header from "../../components/Header/Header";
import BannerIntro from "../../components/BannerIntro/BannerIntro";
import AboutEnterprise from "../../components/AboutEnterprise/AboutEnterprise";
import TechYourProject from "../../components/TechYourProject/TechYourProject";
import BestExpert from "../../components/BestExpert/BestExpert";
import FrequentlyQuestion from "../../components/FrequentlyQuestion/FrequentlyQuestion";
import ScrollBox from "../../components/ScrollBox/ScrollBox";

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
      {/*-- Container --*/}
      <section className={styles.Home_Container}>
        {/*-- AboutEnterprise --*/}
        <aside className={styles.Home_Container_ScrollBox}>
          <ScrollBox />
        </aside>
        <AboutEnterprise />
        {/*-- TechYourProject --*/}
        <TechYourProject />
        {/*-- BestExpert --*/}
        <BestExpert />
        {/*-- FrequentlyQuestion --*/}
        <FrequentlyQuestion />
      </section>
    </main>
  );
};

export default Home;
