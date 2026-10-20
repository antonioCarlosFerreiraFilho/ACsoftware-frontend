// Css
import styles from "./FastQuote.module.css";
// React
import { useState, useEffect } from "react";
//react icons
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";

const FastQuote = () => {
  //States Contact
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  //Contact Submit
  function newContactSubmit(e) {
    e.preventDefault();

    const ContactSend = {
      name,
      phone,
      location,
      description,
    };

    dispatch(newContact(ContactSend));

    setName("");
    setPhone("");
    setLocation("");
    setDescription("");

    setTimeout(() => {
      dispatch(reset());
    }, 4000);
  }

  const [isFormOpen, setIsFormOpen] = useState(false);

  const ViewForm = () => {
    setIsFormOpen((prev) => !prev);
  };

  return (
    <main className={styles.FastQuote}>
      <section>
        <button
          type="button"
          className={styles.Banner_clickViews}
          onClick={ViewForm}
          aria-expanded={isFormOpen}
        >
          <div className={styles.Banner_box_arrow}>
            <IoIosArrowUp
              className={`${styles.Banner_arrowTop} ${
                isFormOpen ? styles.Banner_arrowTopJS : ""
              }`}
            />

            <IoIosArrowDown
              className={`${styles.Banner_arrowDow} ${
                isFormOpen ? styles.Banner_arrowDowJS : ""
              }`}
            />
          </div>

          <div className={styles.Banner_box_infoForm}>
            <p>Contacte-me</p>
          </div>
        </button>
      </section>

      <div
        className={`${styles.Banner_content_form} ${
          isFormOpen ? styles.Banner_content_formJS : ""
        }`}
      >
        <div className={styles.Banner_form_content}>
          <form
            className={styles.Banner_form_styleDesk}
            onSubmit={newContactSubmit}
          >
            <div className={styles.Banner_form}>
              <input
                type="text"
                placeholder="Nome Completo"
                onChange={(e) => setName(e.target.value)}
                value={name || ""}
                maxLength={20}
              />

              <div className={styles.Banner_form_row}>
                <input
                  type="text"
                  placeholder="Seu numero"
                  onChange={(e) => setPhone(e.target.value)}
                  value={phone || ""}
                  maxLength={12}
                />
                <input
                  type="text"
                  placeholder="Localidade"
                  onChange={(e) => setLocation(e.target.value)}
                  value={location || ""}
                  maxLength={15}
                />
              </div>

              <textarea
                name=""
                id=""
                placeholder="Serviço a ser resolvido"
                onChange={(e) => setDescription(e.target.value)}
                value={description || ""}
                maxLength={140}
              ></textarea>
            </div>
            <div className={styles.Banner_form_boxSubmit}>
              <input type="submit" value="Contactar" />
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};

export default FastQuote;
