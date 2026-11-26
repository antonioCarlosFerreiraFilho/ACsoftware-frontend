import { useEffect, useState } from "react";
import { FaPhoneAlt } from "react-icons/fa";

import styles from "./InfoCustomers.module.css";

const reviews = [
  {
    company: "Carlos Eletricista 24h",
    title: "Serviço de Qualidade e Pontualidade",
    comment:
      "Contratei o Carlos para modernizar o sistema elétrico da minha casa, e fiquei impressionado com o resultado. Ele foi muito profissional, pontual e deixou tudo funcionando perfeitamente. Recomendo de olhos fechados!",
    author: "André Silva",
  },
  {
    company: "Carlos Eletricista 24h",
    title: "Iluminação Perfeita para Minha Sala",
    comment:
      "Queria uma iluminação especial para destacar os quadros na minha sala, e o Carlos fez um trabalho incrível. Ele entendeu exatamente o que eu queria e entregou um serviço impecável. Muito obrigado!",
    author: "Cláudia Almeida",
  },
  {
    company: "Carlos Eletricista 24h",
    title: "Profissionalismo e Segurança",
    comment:
      "Precisei trocar toda a fiação da minha casa antiga, e o Carlos foi extremamente cuidadoso e eficiente. Ele explicou cada etapa do processo e me deixou tranquila quanto à segurança. Excelente profissional!",
    author: "Mariana Costa",
  },
  {
    company: "Carlos Eletricista 24h",
    title: "Automação Residencial",
    comment:
      "Sempre quis integrar dispositivos inteligentes na minha casa, mas achava complicado. O Carlos cuidou de tudo, desde a instalação até as configurações. Agora, controlo tudo pelo celular, graças a ele!",
    author: "Ricardo Menezes",
  },
];

const statistics = [
  {
    value: "430",
    prefix: "+",
    suffix: "",
    description: "Projetos Executados",
  },
  {
    value: "97",
    prefix: "",
    suffix: "%",
    description: "dos Orçamentos Aprovados",
  },
  {
    value: "100",
    prefix: "",
    suffix: "%",
    description: "de Satisfação Garantida",
  },
];

const InfoCustomers = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let interval;

    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        setCurrentIndex(
          (previousIndex) => (previousIndex + 1) % reviews.length,
        );
      }, 6000);
    }, 1000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <section className={styles.infoCustomers}>
      <div className={styles.container}>
        {/* Statistics */}
        <header className={styles.information}>
          <div>
            <p className={styles.eyebrow}>Estatísticas de Sucesso</p>

            <h2>Destaques dos Meus Projetos</h2>
          </div>

          <div className={styles.statistics}>
            {statistics.map((statistic) => (
              <article key={statistic.description}>
                <dl>
                  <dd>
                    {statistic.prefix}
                    {statistic.value}
                    {statistic.suffix}
                  </dd>

                  <dt>{statistic.description}</dt>
                </dl>
              </article>
            ))}
          </div>
        </header>

        {/* Customer Reviews */}
        <section
          className={styles.reviews}
          aria-label="Depoimentos de clientes"
        >
          <div className={styles.reviewsViewport}>
            <div
              className={styles.reviewsTrack}
              style={{
                transform: `translateX(-${currentIndex * 25}%)`,
              }}
            >
              {reviews.map((review) => (
                <article className={styles.reviewCard} key={review.author}>
                  <header>
                    <div className={styles.avatar} aria-hidden="true" />

                    <div className={styles.reviewHeading}>
                      <p>{review.company}</p>
                      <h3>{review.title}</h3>
                    </div>
                  </header>

                  <blockquote>
                    <p>{`"${review.comment}"`}</p>
                  </blockquote>

                  <footer>
                    <cite>- {review.author}</cite>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency Services */}
        <section className={styles.emergency} aria-labelledby="emergency-title">
          <div className={styles.emergencyPanel}>
            <div>
              <h2 id="emergency-title">Emergência Elétrica</h2>

              <p>
                Problemas elétricos podem acontecer a qualquer momento, ofereço
                serviços de emergência 24 horas.
              </p>

              <a href="tel:+351974897540">
                <FaPhoneAlt aria-hidden="true" />
                <span>+(351) 974 897 540</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};

export default InfoCustomers;
