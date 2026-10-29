// Css
import styles from "./TechYourProject.module.css";
// React Icons
import { MdDesignServices } from "react-icons/md";
import { TbWorldSearch } from "react-icons/tb";
import { TbWorldCode } from "react-icons/tb";
import { MdSecurity } from "react-icons/md";
import { RiCustomerService2Fill } from "react-icons/ri";
import { BsDatabaseFillGear } from "react-icons/bs";

const TechYourProject = () => {
  return (
    <main className={styles.TechYourProject}>
      <section>
        {/*-- Card Title --*/}
        <header>
          <h1>Our Services</h1>
          <h2>That Wow Your Success</h2>
        </header>
        {/*-- Cards Services --*/}
        <aside className={styles.TechYourProject_Card}>
          <ul>
            <li>
              <figure>
                <MdDesignServices />
              </figure>
              <nav>
                <h1>Web Design</h1>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic
                  quas quis voluptatum reiciendis reprehenderit, beatae nihil
                  velit deleniti iure, earum, libero natus. Aperiam eligendi
                  tenetur veniam quidem fugit iste dolores.
                </p>
              </nav>
            </li>

            <li>
              <figure>
                <TbWorldCode />
              </figure>
              <nav>
                <h1>Web Build</h1>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic
                  quas quis voluptatum reiciendis reprehenderit, beatae nihil
                  velit deleniti iure, earum, libero natus. Aperiam eligendi
                  tenetur veniam quidem fugit iste dolores.
                </p>
              </nav>
            </li>

            <li>
              <figure>
                <MdSecurity />
              </figure>
              <nav>
                <h1>Data Security</h1>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic
                  quas quis voluptatum reiciendis reprehenderit, beatae nihil
                  velit deleniti iure, earum, libero natus. Aperiam eligendi
                  tenetur veniam quidem fugit iste dolores.
                </p>
              </nav>
            </li>

            <li>
              <figure>
                <BsDatabaseFillGear />
              </figure>
              <nav>
                <h1>Databases</h1>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic
                  quas quis voluptatum reiciendis reprehenderit, beatae nihil
                  velit deleniti iure, earum, libero natus. Aperiam eligendi
                  tenetur veniam quidem fugit iste dolores.
                </p>
              </nav>
            </li>

            <li>
              <figure>
                <TbWorldSearch />
              </figure>
              <nav>
                <h1>SEO</h1>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic
                  quas quis voluptatum reiciendis reprehenderit, beatae nihil
                  velit deleniti iure, earum, libero natus. Aperiam eligendi
                  tenetur veniam quidem fugit iste dolores.
                </p>
              </nav>
            </li>

            <li>
              <figure>
                <RiCustomerService2Fill />
              </figure>
              <nav>
                <h1>Support 24H</h1>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic
                  quas quis voluptatum reiciendis reprehenderit, beatae nihil
                  velit deleniti iure, earum, libero natus. Aperiam eligendi
                  tenetur veniam quidem fugit iste dolores.
                </p>
              </nav>
            </li>

            <li>
              <figure>
                <BsDatabaseFillGear />
              </figure>
              <nav>
                <h1>Databases</h1>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic
                  quas quis voluptatum reiciendis reprehenderit, beatae nihil
                  velit deleniti iure, earum, libero natus. Aperiam eligendi
                  tenetur veniam quidem fugit iste dolores.
                </p>
              </nav>
            </li>

            <li>
              <figure>
                <TbWorldSearch />
              </figure>
              <nav>
                <h1>SEO</h1>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic
                  quas quis voluptatum reiciendis reprehenderit, beatae nihil
                  velit deleniti iure, earum, libero natus. Aperiam eligendi
                  tenetur veniam quidem fugit iste dolores.
                </p>
              </nav>
            </li>
          </ul>
        </aside>
      </section>
    </main>
  );
};

export default TechYourProject;
