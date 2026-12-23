// CSS
import styles from "./CarouselServices.module.css";
// React
import { useEffect, useState } from "react";
// Router
import { NavLink } from "react-router-dom";
// Icons
import { IoIosArrowForward } from "react-icons/io";
// Redux
import { useSelector, useDispatch } from "react-redux";
// Slice
import { fetchCarouselService } from "../../slices/AllSlice";

const CarouselServices = () => {
  // Redux
  const dispatch = useDispatch();

  const { carouselServices } = useSelector((state) => state.dataSlice);

  // Carousel Index
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch Services
  useEffect(() => {
    dispatch(fetchCarouselService());
  }, [dispatch]);

  // Carousel Scroll
  useEffect(() => {
    const totalServices = carouselServices.length;

    if (totalServices <= 1) {
      setCurrentIndex(0);
      return;
    }

    const interval = setInterval(() => {
      setCurrentIndex((previousIndex) => (previousIndex + 1) % totalServices);
    }, 6000);

    return () => clearInterval(interval);
  }, [carouselServices.length]);

  // Scroll Top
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
            {carouselServices.map((service, index) => (
              <article
                className={styles.carouselServices_card}
                key={service.id}
              >
                <figure className={styles.carouselServices_image}>
                  <img
                    src={service.cover}
                    alt={service.title}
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
