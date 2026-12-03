// Css
import styles from "./Service.module.css";
// React
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
// Slices
//import { uploads } from "../../utils/config";
//import { getArticle } from "../../slices/articleSlice";

const Service = () => {
  //const { id } = useParams();
  //const dispatch = useDispatch();

  //const { article } = useSelector((state) => state.article);

  //useEffect(() => {
  //  dispatch(getArticle(id));
  //}, [dispatch, id]);

  return (
    <main className={styles.Service}>
      <div className={styles.Service_container}>
        <article className={styles.Service_article}>
          {/* Imagem principal e identificação do artigo */}
          <header className={styles.Service_header}>
            <img
              className={styles.Service_mainImage}
              src="/Banner/ban_00.jpg"
              alt="article"
            />

            <div className={styles.Service_heading}>
              <p className={styles.Service_metadata}>
                23 | 02 | 2026 / Segurança_Web
              </p>

              <h1 className={styles.Service_title}>
                Criptografia de ponta a ponta.
              </h1>
            </div>
          </header>

          {/* Descrição do serviço */}
          <section className={styles.Service_description}>
            <h2>Ate onde pode ir um Hacker ?</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet
              itaque fugiat commodi. Blanditiis vel voluptatem animi iure minus
              cupiditate, ipsum aut non sunt, tenetur veritatis quibusdam odio,
              ab ex? Consectetur.
            </p>

            <h2>Testes de Intrussão.</h2>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quia
              accusantium quam nemo maiores? Iure eum deleniti, nobis tenetur
              laudantium, neque porro dicta reprehenderit impedit quam
              quibusdam, omnis qui sequi repellat?
            </p>
          </section>

          {/* Galeria de imagens */}
          <section className={styles.Service_gallery}>
            <div className={styles.Service_galleryImages}>
              <img src="/Banner/ban_01.jpg" alt="Testes" loading="lazy" />

              <img src="/Banner/ban_02.jpg" alt="Testes" loading="lazy" />
            </div>
            <p className={styles.Service_galleryDescription}>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam
              facilis, labore earum itaque doloribus aliquam doloremque magnam
              rem animi temporibus tenetur quasi fuga? Corrupti consectetur
              veniam vero, accusamus facilis libero?
            </p>
          </section>

          {/* Informações complementares e lista */}
          <section className={styles.Service_details}>
            <header className={styles.Service_detailsHeader}>
              <h2>Saiba como se proteger.</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Deserunt officia error inventore expedita quae? Minus nam culpa
                voluptates sunt ullam alias quia architecto soluta corporis, ad
                reiciendis hic. Eos, eligendi!
              </p>
            </header>

            <div className={styles.Service_detailsContent}>
              <img
                className={styles.Service_detailsImage}
                src="/Banner/ban_02.jpg"
                alt="Testes"
                loading="lazy"
              />

              <ul className={styles.Service_list}>
                <li>Segurança</li>
                <li>Criptografia</li>
                <li>JWT</li>
                <li>BcriptJS</li>
                <li>Java</li>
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
                  <cite>Carlos Filho - CEO</cite>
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
