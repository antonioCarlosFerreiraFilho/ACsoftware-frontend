// Css
import styles from "./Home.module.css";
// Components
import BannerIntro from "../../components/BannerIntro/BannerIntro";

const Home = () => {
  return (
    <main className={styles.Home}>
      <section>
        <BannerIntro />
      </section>
    </main>
  );
};

export default Home;
