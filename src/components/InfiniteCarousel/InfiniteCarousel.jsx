import styles from "./InfiniteCarousel.module.css";

import { FaReact, FaNodeJs, FaPython, FaDocker, FaAws } from "react-icons/fa";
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
];

const InfiniteCarousel = () => {
  // Duplicamos a lista para criar o efeito infinito.
  const items = [...technologies, ...technologies];

  return (
    <section className={styles.carousel}>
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
    </section>
  );
};

export default InfiniteCarousel;
