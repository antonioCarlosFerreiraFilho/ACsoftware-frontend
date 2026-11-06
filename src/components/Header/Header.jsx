// Css
import styles from "./Header.module.css";
// React icons
import { useEffect, useRef, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { IoMenuSharp } from "react-icons/io5";
import { NavLink } from "react-router-dom";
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
        {/*-- Logo --*/}
        {/*-- Logo --*/}
        <article className={styles.Header_Container_Image}>
          <figure>
            <img src="/Banner/Logo.png" alt="Logo" />
          </figure>
        </article>
        {/*-- Container Links/Burger --*/}
        <article className={styles.Header_Container_burger}>
          {/*-- Container Burger --*/}
          <nav
            className={styles.Header_Container_burger_icons}
            onClick={closeORopen}
          >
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
          {/*-- Container Links --*/}
          <ul className={styles.Header_Container_burger_links}>
            <li>
              <NavLink to="/#">Ìnicio</NavLink>
            </li>
            <li>
              <NavLink>Sobre</NavLink>
            </li>
            <li>
              <NavLink>Blog</NavLink>
            </li>
            <li>
              <NavLink>Oraçamentos</NavLink>
            </li>
            <li>
              <NavLink>Serviços</NavLink>
            </li>
            <li>
              <NavLink>Contact</NavLink>
            </li>
          </ul>
        </article>
      </aside>
      {/*-- Menu Mobile --*/}
      <span>
        <MenuBox typeMenu={menuOpen} closeMenu={closeMenu} />
      </span>
    </header>
  );
};

export default Header;
