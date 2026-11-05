import styles from "./BestExpert.module.css";

const professionals = [
  {
    id: 1,
    cover: "./Banner/ban_00.jpg",
    name: "Camila Gomes",
    role: "Designer",
  },
  {
    id: 2,
    cover: "./Banner/ban_01.jpg",
    name: "Ella Thompson",
    role: "Designer",
  },
  {
    id: 3,
    cover: "./Banner/ban_02.jpg",
    name: "James Wilson",
    role: "Developer",
  },
  {
    id: 4,
    cover: "./Banner/ban_00.jpg",
    name: "Antonio Rato",
    role: "( CEO ) - Developer",
  },
];

const BestExpert = () => {
  return (
    <section className={styles.Professionals}>
      <header className={styles.Header}>
        <span>Our Team</span>
        <h2>Best Expert Designer</h2>
      </header>

      <div className={styles.Container}>
        <div className={styles.Carousel}>
          {professionals.map((professional) => (
            <article className={styles.Card} key={professional.id}>
              {/* Adiciona a imagem aqui posteriormente */}
              <div className={styles.Image}>
                <img src={professional.cover} alt={professional.name} />
              </div>

              <div className={styles.Information}>
                <h3>{professional.name}</h3>
                <p>{professional.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestExpert;
