import "../assets/css/Formulario.css";
import { useRef, useState } from "react";
import icono_enviar from "../assets/statics/enviar.webp";
import emailjs from "@emailjs/browser";

const SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

export default function Formulario() {
  const form = useRef();
  const [estado, setEstado] = useState("idle");

  const sendEmail = (event) => {
    event.preventDefault();

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setEstado("error");
      return;
    }

    setEstado("sending");

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(
        () => {
          setEstado("success");
          form.current.reset();
        },
        () => {
          setEstado("error");
        },
      );
  };

  return (
    <div className="wraper-contacto">
      <h2 className="titulo-contacto">
        Llena el formulario para contactarnos
      </h2>

      <div className="formulario-estado" role="status" aria-live="polite">
        {estado === "success" && (
          <p className="mensaje-exito">¡Mensaje enviado con éxito!</p>
        )}
        {estado === "error" && (
          <p className="mensaje-error">
            No pudimos enviar el mensaje. Escribinos por WhatsApp o intentá de
            nuevo.
          </p>
        )}
      </div>

      <form ref={form} onSubmit={sendEmail} className="formulario">
        <input type="hidden" name="source" value="Kreta Landing" />
        <input
          type="hidden"
          name="page_url"
          value={typeof window !== "undefined" ? window.location.href : ""}
        />

        <label htmlFor="user_name">Nombre</label>
        <input
          id="user_name"
          className="entrada"
          type="text"
          name="user_name"
          placeholder="Ingresa tu nombre"
          autoComplete="name"
          required
        />

        <label htmlFor="user_email">Correo</label>
        <input
          id="user_email"
          className="entrada"
          type="email"
          name="user_email"
          placeholder="Correo electrónico"
          autoComplete="email"
          required
        />

        <label htmlFor="message">Mensaje</label>
        <textarea
          id="message"
          className="textarea"
          name="message"
          placeholder="Escribe tu mensaje aquí"
          required
        />

        <button
          type="submit"
          className="boton-enviar"
          aria-label="Enviar mensaje"
          disabled={estado === "sending"}
        >
          <img src={icono_enviar} alt="" className="icono-enviar" />
        </button>
      </form>
    </div>
  );
}
