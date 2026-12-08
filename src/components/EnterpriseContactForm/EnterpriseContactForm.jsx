// Css
import styles from "./EnterpriseContactForm.module.css";
// React
import { useState, useEffect } from "react";

const EnterpriseContactForm = () => {
  //States Contact
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");

  return (
    <main className={styles.EnterpriseContactForm}>
      <section className={styles.EnterpriseContactForm_container}>
        <header>
          <article>
            <h1>Contact Form</h1>
            <h2>Get A Quote</h2>
          </article>
        </header>
        <article>
          <form action="">
            <input
              type="name"
              placeholder="Nome Completo*"
              onChange={(e) => setName(e.target.value)}
              value={name || ""}
              maxLength={30}
            />
            <input
              type="text"
              placeholder="Email ( Opcional )"
              onChange={(e) => setEmail(e.target.value)}
              value={email || ""}
              maxLength={50}
            />
            <input
              type="number"
              placeholder="Numero*"
              onChange={(e) => setPhone(e.target.value)}
              value={phone || ""}
              maxLength={10}
            />
            <input
              type="text"
              placeholder="O que deseja*"
              onChange={(e) => setSubject(e.target.value)}
              value={subject || ""}
              maxLength={50}
            />
            <textarea
              name=""
              id=""
              placeholder="Descreva o que deseja*"
              onChange={(e) => setDescription(e.target.value)}
              value={description || ""}
              maxLength={140}
            ></textarea>

            <button type="submit">Enviar</button>
          </form>
        </article>
      </section>
    </main>
  );
};

export default EnterpriseContactForm;
