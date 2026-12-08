// Css
import styles from "./EnterpriseContact.module.css";
// Components
import AboutBanner from "../../components/AboutBanner/AboutBanner";
import ServicesInfo from "../../components/ServicesInfo/ServicesInfo";
import EnterpriseContactForm from "../../components/EnterpriseContactForm/EnterpriseContactForm";
import AboutProfessionals from "../../components/AboutProfessionals/AboutProfessionals";
import CardIntro from "../../components/CardIntro/CardIntro";

const EnterpriseContact = () => {
  return (
    <main className={styles.EnterpriseContact}>
      {/* Container: AboutBanner */}
      <header>
        <AboutBanner />
      </header>
      {/* Container: EnterpriseContactForm */}
      <nav>
        <ul>
          <li className={styles.EnterpriseContact_EnterpriseContactForm}>
            <EnterpriseContactForm />
          </li>
          <li className={styles.EnterpriseContact_ServicesInfo}>
            <ServicesInfo />
          </li>
          <li className={styles.EnterpriseContact_CardIntro}>
            <CardIntro />
          </li>
        </ul>
      </nav>
      {/* Container: AboutProfessionals */}
      <article>
        <AboutProfessionals />
      </article>
    </main>
  );
};

export default EnterpriseContact;
