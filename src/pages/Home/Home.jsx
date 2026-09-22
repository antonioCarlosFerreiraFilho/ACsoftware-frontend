// Css
import styles from "./Home.module.css";
// Components
import BannerIntro from "../../components/BannerIntro/BannerIntro";
import AboutEnterprise from "../../components/AboutEnterprise/AboutEnterprise";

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
    </main>
  );
};

export default Home;
