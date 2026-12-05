// Css
import styles from "./BrokenBox.module.css";
// React icons
// React icons
import { IoSearchSharp } from "react-icons/io5";
import { FaInstagram } from "react-icons/fa";
import { MdOutlineWhatsapp } from "react-icons/md";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { IoMdCall } from "react-icons/io";
import { TfiEmail } from "react-icons/tfi";
// React
import { NavLink } from "react-router-dom";

const BrokenBox = () => {
  return (
    <section className={styles.BrokenBox}>
      <main>
        {/* Form Search 
        <article>
          <form>
            <label>
              <input type="text" placeholder="Buscar..." />
            </label>
            <div className={styles.BrokenBox_BoxiconSearch}>
              <IoSearchSharp />
            </div>
          </form>
        </article>
        */}
        {/* Categories */}
        <article>
          <h2>Categorias</h2>
          <nav>
            <NavLink to="/service/1264">Gallery Classic</NavLink>
            <NavLink>Gallery Grid</NavLink>
            <NavLink>Gallery Masonry</NavLink>
            <NavLink>Gallery Alternative</NavLink>
            <NavLink>Gallery Paris</NavLink>
            <NavLink>Gallery Italia</NavLink>
            <NavLink>Gallery Grid</NavLink>
            <NavLink>Gallery Masonry</NavLink>
            <NavLink>Gallery Alternative</NavLink>
          </nav>
        </article>
        {/* Posts Recent */}
        <article>
          <h2>Postagens Recentes</h2>
          <aside>
            <NavLink to="/service/473254">
              <figure>
                <img src="/Banner/ban_01.jpg" alt="Recent Post" />
              </figure>
              <div>
                <h3>França Paris</h3>
                <h3>01 / 14 / 2025</h3>
              </div>
            </NavLink>
            <NavLink>
              <figure>
                <img src="/Banner/ban_02.jpg" alt="Recent Post" />
              </figure>
              <div>
                <h3>França Paris</h3>
                <h3>01 / 14 / 2025</h3>
              </div>
            </NavLink>
            <NavLink>
              <figure>
                <img src="/Banner/ban_00.jpg" alt="Recent Post" />
              </figure>
              <div>
                <h3>França Paris</h3>
                <h3>01 / 14 / 2025</h3>
              </div>
            </NavLink>
            <NavLink>
              <figure>
                <img src="/Banner/ban_01.jpg" alt="Recent Post" />
              </figure>
              <div>
                <h3>França Paris</h3>
                <h3>01 / 14 / 2025</h3>
              </div>
            </NavLink>
          </aside>
        </article>
        {/* Profile */}
        <article className={styles.BrokenBox_Profile}>
          <h2>FOLLOW US</h2>
          <aside>
            <figure>
              <img src="/Banner/logo_01.png" alt="Imagem de Perfil" />
            </figure>
            <div>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto
                omnis dicta, quam nisi, harum voluptatem molestiae laboriosam
              </p>
            </div>
            <ul>
              <NavLink>
                <FaInstagram className={styles.BrokenBox_Profile_icons} />
              </NavLink>
              <NavLink>
                <MdOutlineWhatsapp className={styles.BrokenBox_Profile_icons} />
              </NavLink>
              <NavLink>
                <FaFacebookF className={styles.BrokenBox_Profile_icons} />
              </NavLink>
              <NavLink>
                <FaTwitter className={styles.BrokenBox_Profile_icons} />
              </NavLink>
            </ul>
          </aside>
        </article>
        {/* Call And Email */}
        <article className={styles.BrokenBox_Call_And_Email}>
          <ul>
            <li>
              <figure>
                <IoMdCall className={styles.BrokenBox_Call_And_Email_icons} />
              </figure>
              <h5>PHONE</h5>
              <p>+351 932 015 787</p>
            </li>
            <li>
              <figure>
                <TfiEmail className={styles.BrokenBox_Call_And_Email_icons} />
              </figure>
              <h5>EMAIL</h5>
              <p>ACFsoftware&hardware.PT@gmail.com</p>
            </li>
          </ul>
        </article>
      </main>
    </section>
  );
};

export default BrokenBox;
