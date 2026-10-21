// Css
import styles from "./BannerIntro.module.css";
// React
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
//redux
import { useSelector, useDispatch } from "react-redux";
//Slice
import { showBanner } from "../../slices/bannerSlice";
// Components
import FastQuote from "../FastQuote/FastQuote";

const BannerIntro = () => {
  // Redux
  const dispatch = useDispatch();
  // Slices
  const { banner, loading } = useSelector((state) => state.banner);
  const [activeIndex, setActiveIndex] = useState(0);
  // Slices
  // Banner Scrool
  useEffect(() => {
    if (!banner?.length) return;
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) =>
        prevIndex === banner.length - 1 ? 0 : prevIndex + 1,
      );
    }, 9000);
    return () => clearInterval(interval);
  }, [banner]);

  // Rederizando
  useEffect(() => {
    dispatch(showBanner());
  }, [dispatch]);

  return (
    <main className={styles.Banner}>
      {/*-- Loading Banner --*/}
      {loading ? (
        <p>loading...</p>
      ) : (
        <>
          <nav>
            {Array.isArray(banner) &&
              banner.map((ban, index) => (
                <figure
                  key={ban.id}
                  className={index === activeIndex ? styles.active : ""}
                >
                  {/*-- Banner Image --*/}
                  <img src={ban.cover} alt={ban.title} />
                  {/*-- Banner Title --*/}
                  <div
                    className={`${styles.Banner_box_Title} ${
                      index === activeIndex
                        ? "animate__animated animate__backInDown"
                        : ""
                    }`}
                  >
                    <figcaption>
                      {ban.title} <strong>{ban.slogan}</strong>
                    </figcaption>
                  </div>
                  {/*-- Banner Text --*/}
                  <div
                    className={`${styles.Banner_box_Text} ${
                      index === activeIndex
                        ? "animate__animated animate__fadeInUp"
                        : ""
                    }`}
                  >
                    <p>{ban.body}</p>
                  </div>
                  {/*-- Banner Links --*/}
                  <div className={styles.Banner_box_Links}>
                    <Link
                      className={`${
                        index === activeIndex
                          ? "animate__animated animate__fadeInLeft"
                          : ""
                      }`}
                    >
                      Descobrir
                    </Link>
                    <Link
                      className={`${
                        index === activeIndex
                          ? "animate__animated animate__fadeInRight"
                          : ""
                      }`}
                    >
                      Orçamentos
                    </Link>
                  </div>
                </figure>
              ))}
          </nav>
          <FastQuote />
        </>
      )}
    </main>
  );
};

export default BannerIntro;
