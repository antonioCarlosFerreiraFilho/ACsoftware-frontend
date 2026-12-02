// Css
import styles from "./FormContact.module.css";
// React
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// Components
//import MessageError from "../MessageError/MessageError";
//import { newContact, reset } from "../../slices/contactSlice";

const FormContact = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  //const dispatch = useDispatch();
  //const resetTimeout = useRef(null);

  //const { error, loading, message } = useSelector((state) => state.contact);

  //useEffect(() => {
  //  dispatch(reset());
  //
  //  return () => {
  //    if (resetTimeout.current) {
  //      clearTimeout(resetTimeout.current);
  //    }
  //  };
  // }, [dispatch]);

  const newContactSubmit = (event) => {
    event.preventDefault();

    const contactData = {
      name,
      phone,
      location,
      description,
    };

    dispatch(newContact(contactData));

    setName("");
    setPhone("");
    setLocation("");
    setDescription("");

    if (resetTimeout.current) {
      clearTimeout(resetTimeout.current);
    }

    resetTimeout.current = setTimeout(() => {
      dispatch(reset());
      resetTimeout.current = null;
    }, 4000);
  };

  return (
    <section className={styles.FormContact}>
      <div className={styles.FormContact_content}>
        <div className={styles.FormContact_boxInfos}>
          <header className={styles.FormContact_header}>
            <h1>Eletricista em Sua Casa</h1>

            <p className={styles.FormContact_slogan}>
              Solicitação de Atendimento
            </p>

            <p className={styles.FormContact_description}>
              Estou pronto para resolver o seu problema elétrico com rapidez e
              segurança. Para que possa atendê-lo diretamente em sua residência,
              pedimos que você preencha o formulário abaixo com suas
              informações.
            </p>
          </header>

          <div className={styles.FormContact_formContent}>
            <form
              className={styles.FormContact_form}
              onSubmit={newContactSubmit}
            >
              <label className={styles.FormContact_field}>
                <span>Nome</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Nome"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={20}
                  required
                />
              </label>

              <label className={styles.FormContact_field}>
                <span>Telefone para contacto</span>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Telefone para contacto"
                  autoComplete="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  maxLength={12}
                  required
                />
              </label>

              <label className={styles.FormContact_field}>
                <span>Localidade</span>
                <input
                  type="text"
                  name="location"
                  placeholder="Localidade"
                  autoComplete="address-level2"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  maxLength={15}
                  required
                />
              </label>

              <label className={styles.FormContact_field}>
                <span>Descrição do problema</span>
                <textarea
                  name="description"
                  placeholder="Descrição do problema a ser resolvido."
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  maxLength={140}
                  required
                />
              </label>

              <footer className={styles.FormContact_submit}>
                <p>
                  Após o envio, vou entrar em contacto para confirmar os
                  detalhes e agendar o atendimento no melhor horário para você.
                </p>

                <div className={styles.FormContact_submitAction}>
                  <button>Enviar</button>
                  {/*<button type="submit" disabled={loading}> {loading ? "Aguarde..." : "Enviar"} </button>*/}
                </div>
              </footer>
            </form>
          </div>
        </div>

        {/* {(message || error) && (
          <div className={styles.FormContact_feedback}>
            {message && (
              <div role="status" aria-live="polite">
                <MessageError error={message} type="success" />
              </div>
            )}

            {error && (
              <div role="alert">
                <MessageError error={error} type="error" />
              </div>
            )}
          </div>
        )} */}
      </div>
    </section>
  );
};

export default FormContact;
