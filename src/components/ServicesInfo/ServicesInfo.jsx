import { NavLink } from "react-router-dom";

import styles from "./ServicesInfo.module.css";

const projects = [
  {
    id: "6757980bf91ca95aec5b126a",
    date: "25 Nov, 2024",
    dateTime: "2024-11-25",
    title: "Coluna Predial Completa",
    description:
      "A coluna predial é responsável por receber a energia elétrica da concessionária e distribuí-la para os diversos andares e unidades do prédio...",
  },
  {
    id: "675edfcf2a72abacdb0c5ce1",
    date: "03 Nov, 2024",
    dateTime: "2024-11-03",
    title: "Circuito De Tomada Direto Para Cozinha",
    description:
      "a potência total do forno e da placa, que pode variar entre 1.000 W a 7.000 W ou mais, dependendo do modelo. A carga elétrica total será essencial para dimensionar corretamente os cabos e disjuntores...",
  },
  {
    id: "6757a1b0f91ca95aec5b1290",
    date: "14 Ago, 2024",
    dateTime: "2024-08-14",
    title: "Instalação Elétrica Externa Completa",
    description:
      "Como a instalação será externa, os cabos devem ser adequados para áreas externas ou internas que são mais resistentes às intempéries ou Os cabos isentos de halogéneos estão livres de elementos como o ...",
  },
  {
    id: "67579f4bf91ca95aec5b1286",
    date: "25 Jul, 2024",
    dateTime: "2024-07-25",
    title: "Manutenção Eletrica + Quadro Elétrico",
    description:
      "E levado em consideração a quantidade de circuitos e os disjuntores que serão necessários. Isso inclui o tipo de circuitos iluminação, tomadas, ar-condicionado...",
  },
];

const ServicesInfo = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className={styles.services}>
      <div className={styles.container}>
        <header className={styles.header}>
          <p>Serviços Recentes</p>
          <h2>Projetos executados</h2>
        </header>

        <div className={styles.projects}>
          {projects.map((project) => (
            <article className={styles.project} key={project.id}>
              <time className={styles.date} dateTime={project.dateTime}>
                {project.date}
              </time>

              <div className={styles.title}>
                <span aria-hidden="true" />
                <h3>{project.title}</h3>
              </div>

              <p className={styles.description}>{project.description}</p>

              <NavLink
                className={styles.link}
                to={`/article/${project.id}`}
                onClick={scrollToTop}
              >
                Saiba Mais...
              </NavLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesInfo;
