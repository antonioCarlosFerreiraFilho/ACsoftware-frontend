import DescriptionServices from "../DescriptionServices/DescriptionServices";

import styles from "./AboutProfessionals.module.css";

const AboutProfessionals = () => {
  return (
    <section className={styles.aboutProfessionals}>
      <div className={styles.container}>
        {/* Apresentação */}
        <header className={styles.intro}>
          <div className={styles.introTitle}>
            <p>Qualidade para Sua Casa</p>
            <h2>Seu eletricista de confiança</h2>
          </div>

          <div className={styles.introDescription}>
            <p>
              Trabalho sempre com materiais de qualidade, seguindo todas as
              normas de segurança para garantir um serviço confiável e
              duradouro. Sua casa merece um cuidado especial, e meu compromisso
              é entregar um serviço impecável para sua tranquilidade.
            </p>
          </div>
        </header>

        {/* Imagens e estatísticas */}
        <div className={styles.content}>
          <section
            className={styles.gallerySection}
            aria-label="Experiência e resultados"
          >
            <div className={styles.gallery}>
              <div className={styles.imageOne} aria-hidden="true" />

              <div className={styles.imageTwo} aria-hidden="true" />

              <div className={styles.imageThree} aria-hidden="true" />

              <aside className={styles.statistics}>
                <dl className={styles.statisticsList}>
                  <div className={styles.statistic}>
                    <dt>Projetos</dt>
                    <dd>
                      <span>+</span>
                      430
                    </dd>
                  </div>

                  <div className={styles.separator} aria-hidden="true" />

                  <div className={styles.statistic}>
                    <dt>De Satisfação</dt>
                    <dd>
                      100
                      <span>%</span>
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </section>

          {/* Descrição dos serviços */}
          <section
            className={styles.services}
            aria-label="Descrição dos serviços"
          >
            <DescriptionServices />
          </section>
        </div>
      </div>
    </section>
  );
};

export default AboutProfessionals;
