// Css
import styles from "./Footer.module.css";
// Components
import FooterTop from "../../components/FooterTop/FooterTop";
import FooterLow from "../../components/FooterLow/FooterLow";

const Footer = () => {
  return (
    <main className={styles.Footer}>
      {/*-- FooterTop --*/}
      {/*-- FooterTop --*/}
      <section>
        <FooterTop />
      </section>
      {/*-- FooterLow --*/}
      <section>
        <FooterLow />
      </section>
    </main>
  );
};

export default Footer;
