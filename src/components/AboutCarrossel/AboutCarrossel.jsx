// Css
import styles from "./AboutCarrossel.module.css";
// React
import { useEffect, useState } from "react";
import { RiDoubleQuotesL } from "react-icons/ri";

const testimonials = [
  {
    title: "Troca Completa de Toda a Fiação Antiga",
    description:
      "Excelente trabalho! A fiação antiga foi substituída com segurança, e o serviço foi realizado com muita organização e cuidado.",
    author: "João Ferreira",
  },
  {
    title: "Instalação de Painel de LED em Todos os Cômodos",
    description:
      "Serviço impecável! As luzes foram instaladas com perfeição, e o trabalho foi concluído dentro do prazo combinado.",
    author: "Mariana Costa",
  },
  {
    title: "Reparo em Tomadas com Mau Contato e Curto",
    description:
      "As tomadas agora estão perfeitas! O profissional foi super atencioso e resolveu tudo rapidamente. Recomendo muito.",
    author: "Ana Paula Martins",
  },
  {
    title: "Correção de Problemas no Quadro de Energia",
    description:
      "Serviço rápido e eficiente! Meu quadro de energia foi ajustado, e agora tudo funciona sem quedas de luz. Excelente!",
    author: "Lucas Andrade",
  },
];

const AboutCarrossel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let interval;

    const initialTimeout = setTimeout(() => {
      interval = setInterval(() => {
        setCurrentIndex((previousIndex) =>
          previousIndex >= testimonials.length - 1 ? 0 : previousIndex + 1,
        );
      }, 10000);
    }, 1000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <section className={styles.AboutCarrossel}>
      <div className={styles.AboutCarrossel_container}>
        <div className={styles.AboutCarrossel_background} aria-hidden="true" />
        <div className={styles.AboutCarrossel_carousel}>
          <div className={styles.AboutCarrossel_viewport}>
            <div
              className={styles.AboutCarrossel_track}
              style={{
                transform: `translateX(-${currentIndex * 25}%)`,
              }}
              aria-live="off"
            >
              {testimonials.map((testimonial) => (
                <article
                  className={styles.AboutCarrossel_card}
                  key={testimonial.author}
                >
                  <header className={styles.AboutCarrossel_cardHeader}>
                    <div
                      className={styles.AboutCarrossel_authorImage}
                      aria-hidden="true"
                    />

                    <RiDoubleQuotesL
                      className={styles.AboutCarrossel_quoteIcon}
                      aria-hidden="true"
                    />

                    <div className={styles.AboutCarrossel_opinion}>
                      <p className={styles.AboutCarrossel_company}>
                        Carlos Eletricista
                      </p>

                      <h2 className={styles.AboutCarrossel_title}>
                        {testimonial.title}
                      </h2>
                    </div>
                  </header>

                  <blockquote className={styles.AboutCarrossel_testimonial}>
                    <p>{testimonial.description}</p>

                    <cite className={styles.AboutCarrossel_author}>
                      — {testimonial.author}
                    </cite>
                  </blockquote>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCarrossel;
