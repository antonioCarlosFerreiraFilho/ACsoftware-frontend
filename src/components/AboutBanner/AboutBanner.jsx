import styles from "./AboutBanner.module.css";

import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
//import { newContact, reset } from "../../slices/contactSlice";
//import MessageError from "../MessageError/MessageError";
//import { useDispatch, useSelector } from "react-redux";

const slides = [
  {
    image: "./Banner/ban_00.jpg",
    offer: "Eletricista 24Horas",
    title: "web site",
    description: "Reparações Elétricas de Imediato",
  },
  {
    image: "./Banner/ban_00.jpg",
    offer: "Instalação elétrica",
    title: "Manutenção preventiva",
    description: "Realizamos todo o tipo de serviços Elétricos",
  },
  {
    image: "./Banner/ban_00.jpg",
    offer: "Eletricista residencial 24h",
    title: "Eletricista Certificado",
    description: "Reparações Elétricas",
  },
];

const AboutBanner = () => {
  //const dispatch = useDispatch();
  //const { error, loading, message } = useSelector((state) => state.contact);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [formOpen, setFormOpen] = useState(false);

  const [contact, setContact] = useState({
    name: "",
    phone: "",
    location: "",
    description: "",
  });

  const resetTimer = useRef(null);

  // Reset do estado de contacto ao montar o componente
  //useEffect(() => {
  //  dispatch(reset());
  //
  // return () => {
  //    if (resetTimer.current) {
  //      clearTimeout(resetTimer.current);
  //    }
  //  };
  // }, [dispatch]);

  // Carrossel automático
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((previousSlide) => (previousSlide + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Atualização dos campos do formulário
  const handleChange = (event) => {
    const { name, value } = event.target;

    setContact((previousContact) => ({
      ...previousContact,
      [name]: value,
    }));
  };

  // Envio do formulário
  const handleSubmit = (event) => {
    event.preventDefault();

    dispatch(newContact(contact));

    setContact({
      name: "",
      phone: "",
      location: "",
      description: "",
    });

    if (resetTimer.current) {
      clearTimeout(resetTimer.current);
    }

    resetTimer.current = setTimeout(() => {
      dispatch(reset());
    }, 4000);
  };

  // Abrir e fechar formulário
  const toggleForm = () => {
    setFormOpen((previousState) => !previousState);
  };

  return (
    <section className={styles.hero} aria-label="Serviços de eletricidade">
      <div className={styles.heroContent}>
        {/* Imagens do banner */}
        <div className={styles.images} aria-hidden="true">
          {slides.map((slide, index) => (
            <img
              key={slide.image}
              src={slide.image}
              alt=""
              className={`${styles.image} ${
                currentSlide === index ? styles.imageActive : ""
              }`}
            />
          ))}
        </div>

        {/* Conteúdo principal */}
        <div className={styles.overlay}>
          <div className={styles.slides}>
            {slides.map((slide, index) => (
              <article
                key={slide.title}
                className={`${styles.slide} ${
                  currentSlide === index ? styles.slideActive : ""
                }`}
                aria-hidden={currentSlide !== index}
              >
                <p className={styles.eyebrow}>{slide.offer}</p>

                <h1>{slide.title}</h1>

                <p className={styles.description}>{slide.description}</p>

                <NavLink to="/about">Saiba Mais...</NavLink>
              </article>
            ))}
          </div>
        </div>

        {/* Botão do formulário */}
        <button
          type="button"
          className={styles.toggle}
          onClick={toggleForm}
          aria-expanded={formOpen}
          aria-controls="about-banner-contact"
        >
          <span className={styles.toggleIcons} aria-hidden="true">
            <IoIosArrowDown className={formOpen ? styles.arrowHidden : ""} />
            <IoIosArrowUp className={!formOpen ? styles.arrowHidden : ""} />
          </span>

          <span>Contacte-me</span>
        </button>
      </div>

      {/* Formulário de contacto */}
      <section
        id="about-banner-contact"
        className={`${styles.contactForm} ${formOpen ? styles.formOpen : ""}`}
        aria-label="Formulário de contacto"
      >
        <div className={styles.formInner}>
          <form onSubmit={handleSubmit}>
            <div className={styles.fields}>
              <input
                type="text"
                name="name"
                placeholder="Nome Completo"
                aria-label="Nome completo"
                value={contact.name}
                onChange={handleChange}
                maxLength={20}
              />

              <div className={styles.fieldRow}>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Seu numero"
                  aria-label="Número de telefone"
                  value={contact.phone}
                  onChange={handleChange}
                  maxLength={12}
                />

                <input
                  type="text"
                  name="location"
                  placeholder="Localidade"
                  aria-label="Localidade"
                  value={contact.location}
                  onChange={handleChange}
                  maxLength={15}
                />
              </div>

              <textarea
                name="description"
                placeholder="Serviço a ser resolvido"
                aria-label="Descrição do serviço"
                value={contact.description}
                onChange={handleChange}
                maxLength={140}
              />
            </div>

            <div className={styles.submit}>
              <input type="submit" value={"enviar"} />
            </div>
          </form>
        </div>

        {/* Mensagens de feedback 
        {(error || message) && (
          <div className={styles.feedback} role="status">
            <MessageError
              error={error || message}
              type={error ? "error" : "success"}
            />
          </div>
        )}
          */}
      </section>
    </section>
  );
};

export default AboutBanner;
