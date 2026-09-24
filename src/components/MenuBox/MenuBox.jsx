// Css
import styles from "./MenuBox.module.css";
// React
import { NavLink } from "react-router-dom";

const MenuBox = ({ typeMenu, closeMenu }) => {
  return (
    <nav className={styles.MenuBox}>
      {/*-- Menu Desktop --*/}
      <ul className={typeMenu ? styles.active : ""}>
        <li>
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink onClick={closeMenu}>About</NavLink>
        </li>
        <li>
          <NavLink onClick={closeMenu}>Services</NavLink>
        </li>
        <li>
          <NavLink onClick={closeMenu}>Blog</NavLink>
        </li>
        <li>
          <NavLink onClick={closeMenu}>Contact</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default MenuBox;
