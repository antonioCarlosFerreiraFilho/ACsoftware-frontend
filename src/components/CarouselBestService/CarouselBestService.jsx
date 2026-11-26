import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { FaStar } from "react-icons/fa";

import styles from "./CarouselBestService.module.css";

const CarouselBestService = () => {
  const cardsRef = useRef([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    let interval;

    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        setCurrentIndex((previousIndex) => {
          const totalCards = cardsRef.current.length;
          const nextIndex = (previousIndex + 1) % totalCards;

          // Mantém a classe de animação global, caso esteja definida noutro CSS.
          cardsRef.current[nextIndex]?.classList.add("BannerCarousel");

          return nextIndex;
        });
      }, 4000);
    }, 1000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  const services = [
    {
      country: "França",
      city: "Paris",
      image: "./Banner/ban_02.jpg",
      alt: "Paris, França",
    },
    {
      country: "Itália",
      city: "Roma",
      image: "./Banner/ban_01.jpg",
      alt: "Roma, Itália",
    },
    {
      country: "Japão",
      city: "Tokyo",
      image: "./Banner/ban_02.jpg",
      alt: "Tokyo, Japão",
    },
    {
      country: "Brasil",
      city: "Rio de Janeiro",
      image: "./Banner/ban_00.jpg",
      alt: "Rio de Janeiro, Brasil",
    },
  ];

  return (
    <main>
      <section className={styles.carouselBestService}>
        <aside className={styles.content}>
          <article className={styles.viewport}>
            <nav
              className={styles.track}
              style={{
                transform: `translateX(-${currentIndex * 25}%)`,
              }}
            >
              {services.map((service, index) => (
                <NavLink
                  key={`${service.country}-${service.city}`}
                  ref={(element) => {
                    cardsRef.current[index] = element;
                  }}
                  className={styles.card}
                >
                  <figure className={styles.imageContainer}>
                    <img src={service.image} alt={service.alt} />
                    <div className={styles.imageOverlay} />
                  </figure>

                  <ul className={styles.cardContent}>
                    <li>
                      <h1 className={styles.cardTitle}>{service.country}</h1>
                    </li>

                    <li>
                      <h2 className={styles.cardSubtitle}>{service.city}</h2>
                    </li>

                    <li className={styles.stars}>
                      {Array.from({ length: 5 }, (_, starIndex) => (
                        <FaStar key={starIndex} className={styles.starIcon} />
                      ))}
                    </li>

                    <li>
                      <p className={styles.description}>
                        Lorem ipsum dolor sit amet consectetur, adipisicing
                        elit. Corrupti veniam incidunt ipsam aliquam molestias
                        sint.
                      </p>
                    </li>
                  </ul>
                </NavLink>
              ))}
            </nav>
          </article>
        </aside>
      </section>
    </main>
  );
};

export default CarouselBestService;
