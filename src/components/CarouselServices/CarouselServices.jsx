import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";

import styles from "./CarouselServices.module.css";

const services = [
  {
    title: "Quem Somos",
    description:
      "Conheça melhor a nossa equipa e descubra o que nos diferencia.",
    image: "./Banner/ban_00.jpg",
    to: "/About",
  },
  {
    title: "Instalações Elétricas",
    description:
      "Soluções completas para instalações elétricas residenciais e comerciais.",
    image: "./Banner/ban_01.jpg",
    to: "/Services",
  },
  {
    title: "Manutenção",
    description: "Serviços de manutenção para garantir segurança e eficiência.",
    image: "./Banner/ban_02.jpg",
    to: "/Services",
  },
  {
    title: "Reparações",
    description:
      "Resolvemos problemas elétricos com profissionalismo e rapidez.",
    image: "./Banner/ban_00.jpg",
    to: "/Services",
  },
  {
    title: "Os Nossos Projetos",
    description: "Descubra alguns dos trabalhos e projetos que realizamos.",
    image: "./Banner/ban_01.jpg",
    to: null,
  },
  {
    title: "Entre em Contacto",
    description: "Tem alguma questão? Entre em contacto connosco.",
    image: "./Banner/ban_02.jpg",
    to: null,
  },
];

const CarouselServices = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((previousIndex) =>
        previousIndex >= services.length - 1 ? 0 : previousIndex + 1,
      );
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  };

  return (
    <section className={styles.carouselServices}>
      <div className={styles.carouselServices_container}>
        <div className={styles.carouselServices_viewport}>
          <div
            className={styles.carouselServices_track}
            style={{
              transform: `translateX(-${currentIndex * 16.8}%)`,
            }}
            aria-live="off"
          >
            {services.map((service, index) => (
              <article
                className={styles.carouselServices_card}
                key={`${service.title}-${index}`}
              >
                <figure className={styles.carouselServices_image}>
                  <img
                    src={service.image}
                    alt=""
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </figure>

                <div className={styles.carouselServices_info}>
                  <div className={styles.carouselServices_details}>
                    <h3 className={styles.carouselServices_title}>
                      {service.title}
                    </h3>

                    <p className={styles.carouselServices_description}>
                      {service.description}
                    </p>
                  </div>

                  {service.to ? (
                    <NavLink
                      to={service.to}
                      className={styles.carouselServices_projectLink}
                      onClick={scrollToTop}
                    >
                      Saiba Mais
                      <IoIosArrowForward />
                    </NavLink>
                  ) : (
                    <span className={styles.carouselServices_projectLink}>
                      Saiba Mais
                      <IoIosArrowForward />
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CarouselServices;
