// Css
import styles from "./Header.module.css";
// React icons
import { useEffect, useRef, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { IoMenuSharp } from "react-icons/io5";
// Components
import MenuBox from "../MenuBox/MenuBox";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeORopen() {
    setMenuOpen((prev) => !prev);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className={styles.Header}>
      <aside>
        <article className={styles.Header_Container_Image}>
          <figure>
            <img src="/Banner/Logo.png" alt="" />
          </figure>
        </article>
        <article className={styles.Header_Container_burger}>
          <nav onClick={closeORopen}>
            {menuOpen ? (
              <i className={styles.Header_Icon_Close}>
                <IoMdClose />
              </i>
            ) : (
              <i className={styles.Header_Icon_burger}>
                <IoMenuSharp />
              </i>
            )}
          </nav>
        </article>
      </aside>
      <MenuBox typeMenu={menuOpen} closeMenu={closeMenu} />
    </header>
  );
};

export default Header;
