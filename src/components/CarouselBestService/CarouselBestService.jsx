// Css
import styles from "./CarouselBestService.module.css";
// Icons
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { FaStar } from "react-icons/fa";
// Redux
import { useSelector, useDispatch } from "react-redux";
// Slice
import { fetchCarouselBestService } from "../../slices/AllSlice";

const CarouselBestService = () => {
  // Redux
  const dispatch = useDispatch();
  const { carouselBestService } = useSelector((state) => state.dataSlice);

  // Scroll Carousel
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

  // Fetch Services
  useEffect(() => {
    dispatch(fetchCarouselBestService());
  }, [dispatch]);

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
              {carouselBestService.map((service, index) => (
                <NavLink
                  key={service.id}
                  ref={(element) => {
                    cardsRef.current[index] = element;
                  }}
                  className={styles.card}
                >
                  <figure className={styles.imageContainer}>
                    <img src={service.cover} alt={service.alt} />
                    <div className={styles.imageOverlay} />
                  </figure>

                  <ul className={styles.cardContent}>
                    <li>
                      <h1 className={styles.cardTitle}>{service.category}</h1>
                    </li>

                    <li>
                      <h2 className={styles.cardSubtitle}>{service.title}</h2>
                    </li>

                    <li className={styles.stars}>
                      {Array.from({ length: 5 }, (_, starIndex) => (
                        <FaStar key={starIndex} className={styles.starIcon} />
                      ))}
                    </li>

                    <li>
                      <p className={styles.description}>
                        {service.description}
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
