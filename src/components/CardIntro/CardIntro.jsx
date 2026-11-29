// Css
import styles from "./CardIntro.module.css";

const services = [
  "Instalação Elétrica Completa",
  "Manutenção Preventiva e Corretiva",
  "Automação Residencial",
  "Troca e Reparo de Fiação",
  "Instalação de Iluminação e Tomadas",
];

const CardIntro = () => {
  return (
    <section className={styles.cardIntro} aria-labelledby="card-intro-title">
      {/*-- Stages --*/}
      <div className={styles.content}>
        <figure
          className={styles.gallery}
          aria-label="Trabalhos de instalações elétricas"
        >
          <div className={styles.imageStack}>
            <div className={styles.primaryImage} aria-hidden="true" />
            <div className={styles.secondaryImage} aria-hidden="true" />
          </div>
        </figure>

        <div className={styles.about}>
          <p className={styles.eyebrow}>Eletricista Residencial Certificado.</p>

          <h2 className={styles.title} id="card-intro-title">
            Eletricista residencial especializado em instalação{" "}
            <strong>Elétrica.</strong>
          </h2>

          <p className={styles.description}>
            Se você está procurando um eletricista residencial qualificado e
            certificado, capaz de oferecer serviços com excelência técnica e
            segurança, você encontrou a pessoa certa. Com experiência comprovada
            em instalações e manutenções elétricas, estou à disposição para
            atender todas as necessidades da sua casa.
          </p>

          <ul className={styles.services}>
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>

          <footer className={styles.professional}>
            <img
              className={styles.photo}
              src="/Banner/ban_00.jpg"
              alt="Carlos Ferreira"
            />

            <div className={styles.professionalInfo}>
              <h3>Carlos Ferreira</h3>
              <p>Seu profissional elétrico</p>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
};

export default CardIntro;
