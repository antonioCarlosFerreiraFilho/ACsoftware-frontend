import { useEffect, useState } from "react";
import { IoIosArrowUp } from "react-icons/io";

import styles from "./ScrollToTop.module.css";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      const pageHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const middlePage = pageHeight / 2;

      setIsVisible(scrollPosition >= middlePage);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      className={styles.ScrollToTop_button}
      onClick={scrollToTop}
      style={{ display: isVisible ? "flex" : "none" }}
      aria-label="Voltar ao início da página"
      title="Voltar ao topo"
    >
      <IoIosArrowUp />
    </button>
  );
};

export default ScrollToTop;
