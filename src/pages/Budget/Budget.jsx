// Css
import styles from "./Budget.module.css";
// Components
import AboutBanner from "../../components/AboutBanner/AboutBanner";
import AboutProfessionals from "../../components/AboutProfessionals/AboutProfessionals";
import InfoCustomers from "../../components/InfoCustomers/InfoCustomers";
import AboutCarrossel from "../../components/AboutCarrossel/AboutCarrossel";
import FormContact from "../../components/FormContact/FormContact";

const Budget = () => {
  return (
    <main className={styles.Budget}>
      <section>
        <AboutBanner />
      </section>
      <section className={styles.Budget_container_FormContact_AboutCarrossel}>
        <aside>
          <article className={styles.Budget_FormContact}>
            <FormContact />
          </article>
          <article className={styles.Budget_AboutCarrossel}>
            <AboutCarrossel />
          </article>
        </aside>
      </section>
      <section className={styles.Budget_AboutProfessionals}>
        <AboutProfessionals />
      </section>
      <section>
        <InfoCustomers />
      </section>
    </main>
  );
};

export default Budget;
