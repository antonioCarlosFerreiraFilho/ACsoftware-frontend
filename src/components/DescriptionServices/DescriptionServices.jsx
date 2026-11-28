import styles from "./DescriptionServices.module.css";

// React Icons
import { FaHelmetSafety } from "react-icons/fa6";
import { GrCertificate } from "react-icons/gr";
import { GiTeamIdea } from "react-icons/gi";

// React Router
import { NavLink } from "react-router-dom";

const services = [
  {
    id: 1,
    title: "Obras e remodelações",
    description:
      "Tenho experiência em obras e remodelações de casas, realizando instalações elétricas, ajustes e melhorias para garantir segurança e eficiência.",
    Icon: FaHelmetSafety,
  },
  {
    id: 2,
    title: "Projetos certificados",
    description:
      "Trabalho em parceria com engenheiros em projetos que exigem certificação, garantindo qualidade e conformidade com as normas técnicas.",
    Icon: GrCertificate,
  },
  {
    id: 3,
    title: "Trabalho em Equipe",
    description:
      "Já trabalhei em equipes grandes em construções, onde um único eletricista não seria suficiente devido ao prazo apertado para entrega, aonde o tempo e eficiência fazem a diferença.",
    Icon: GiTeamIdea,
  },
];

const DescriptionServices = () => {
  return (
    <section className={styles.services} aria-label="Serviços e experiência">
      <div className={styles.content}>
        <div className={styles.serviceList}>
          {services.map(({ id, title, description, Icon }) => (
            <article className={styles.service} key={id}>
              <div className={styles.iconWrapper} aria-hidden="true">
                <div className={styles.iconBackground} />
                <Icon className={styles.icon} />
              </div>

              <div className={styles.serviceInfo}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}

          <aside className={styles.contact}>
            <div className={styles.contactContent}>
              <div className={styles.contactButton}>
                <NavLink to="/contact">Contacte-me</NavLink>
              </div>

              <address className={styles.phoneContact}>
                <div className={styles.phoneImage}></div>

                <div className={styles.phoneInfo}>
                  <a href="tel:+351934897540">+(351) 934 897 540</a>
                  <p>Clique e entre em contato agora mesmo!</p>
                </div>
              </address>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default DescriptionServices;
