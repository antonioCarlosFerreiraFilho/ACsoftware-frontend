// Css
import styles from "./Service.module.css";
// React
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
// Slices
import { uploads } from "../../utils/config";
import { getArticle } from "../../slices/articleSlice";

const Service = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { article } = useSelector((state) => state.article);

  useEffect(() => {
    dispatch(getArticle(id));
  }, [dispatch, id]);

  return (
    <main className={styles.Service}>
      <div className={styles.Service_container}>
        <article className={styles.Service_article}>
          {/* Imagem principal e identificação do artigo */}
          <header className={styles.Service_header}>
            {article.images?.[1] && (
              <img
                className={styles.Service_mainImage}
                src={`${uploads}/Article/${article.images[1]}`}
                alt={article.title2 || "Imagem do serviço"}
              />
            )}

            <div className={styles.Service_heading}>
              <p className={styles.Service_metadata}>
                {article.data} / {article.category}
              </p>

              <h1 className={styles.Service_title}>{article.title2}</h1>
            </div>
          </header>

          {/* Descrição do serviço */}
          <section className={styles.Service_description}>
            <h2>{article.title3}</h2>
            <p>{article.description2}</p>

            <h2>{article.title4}</h2>
            <p>{article.description3}</p>
          </section>

          {/* Galeria de imagens */}
          <section className={styles.Service_gallery}>
            <div className={styles.Service_galleryImages}>
              {article.images?.[2] && (
                <img
                  src={`${uploads}/Article/${article.images[2]}`}
                  alt={`Imagem ilustrativa de ${article.title2}`}
                  loading="lazy"
                />
              )}

              {article.images?.[3] && (
                <img
                  src={`${uploads}/Article/${article.images[3]}`}
                  alt={`Detalhe do serviço ${article.title2}`}
                  loading="lazy"
                />
              )}
            </div>

            <p className={styles.Service_galleryDescription}>
              {article.description4}
            </p>
          </section>

          {/* Informações complementares e lista */}
          <section className={styles.Service_details}>
            <header className={styles.Service_detailsHeader}>
              <h2>{article.title5}</h2>
              <p>{article.description5}</p>
            </header>

            <div className={styles.Service_detailsContent}>
              {article.images?.[4] && (
                <img
                  className={styles.Service_detailsImage}
                  src={`${uploads}/Article/${article.images[4]}`}
                  alt={`Imagem complementar de ${article.title2}`}
                  loading="lazy"
                />
              )}

              <ul className={styles.Service_list}>
                {[article.list1, article.list2, article.list3, article.list4]
                  .filter(Boolean)
                  .map((item, index) => (
                    <li key={`${index}-${item}`}>{item}</li>
                  ))}
              </ul>
            </div>
          </section>

          {/* Citação institucional */}
          <aside className={styles.Service_quote}>
            <div className={styles.Service_quoteOverlay}>
              <blockquote className={styles.Service_quoteContent}>
                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Animi molestias debitis qui reiciendis voluptatum,
                  necessitatibus quia exercitationem quod omnis aperiam
                  perferendis porro libero placeat quaerat esse explicabo iste
                  id eaque?
                </p>

                <footer className={styles.Service_quoteAuthor}>
                  <cite>Jehovah Perfecto - CEO</cite>
                </footer>
              </blockquote>
            </div>
          </aside>
        </article>
      </div>
    </main>
  );
};

export default Service;
