import styles from "./InfiniteCarousel.module.css";

import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaAws,
  FaJava,
} from "react-icons/fa";
import {
  SiNestjs,
  SiJavascript,
  SiTypescript,
  SiMongodb,
  SiPostgresql,
  SiGit,
} from "react-icons/si";

const technologies = [
  { name: "React", icon: FaReact },
  { name: "Node.js", icon: FaNodeJs },
  { name: "NestJS", icon: SiNestjs },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Python", icon: FaPython },
  { name: "Docker", icon: FaDocker },
  { name: "MongoDB", icon: SiMongodb },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Git", icon: SiGit },
  { name: "AWS", icon: FaAws },
  { name: "Java", icon: FaJava },
  { name: "React", icon: FaReact },
  { name: "Node.js", icon: FaNodeJs },
  { name: "NestJS", icon: SiNestjs },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Python", icon: FaPython },
  { name: "Docker", icon: FaDocker },
  { name: "MongoDB", icon: SiMongodb },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Git", icon: SiGit },
  { name: "AWS", icon: FaAws },
  { name: "Java", icon: FaJava },
];

const InfiniteCarousel = () => {
  // Duplicamos a lista para criar o efeito infinito.
  const items = [...technologies, ...technologies];

  return (
    <section className={styles.carousel}>
      {/*-- Container Logo --*/}
      <figure className={styles.carousel_Logo}>
        <img src="/Banner/Logo.png" alt="logo" />
      </figure>
      {/*-- Carousel --*/}
      <aside>
        <div className={styles.track}>
          {items.map((tech, index) => {
            const Icon = tech.icon;

            return (
              <div
                className={styles.item}
                key={`${tech.name}-${index}`}
                title={tech.name}
                aria-label={tech.name}
              >
                <Icon />
              </div>
            );
          })}
        </div>
      </aside>
      {/*-- Container Logo --*/}
      <figure className={styles.carousel_Logo}>
        <img src="/Banner/Logo.png" alt="logo" />
      </figure>
    </section>
  );
};

export default InfiniteCarousel;
