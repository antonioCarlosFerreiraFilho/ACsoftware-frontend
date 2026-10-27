// Css
import styles from "./Footer.module.css";
// Components
import FooterTop from "../../components/FooterTop/FooterTop";

const Footer = () => {
  return (
    <main className={styles.Footer}>
      {/*-- FooterTop --*/}
      <section>
        <FooterTop />
      </section>
    </main>
  );
};

export default Footer;
