import "../assets/css/Llamado.css";
import icono_contacto from "../assets/statics/chat.webp";
import { Link } from "react-router-dom";

export default function Llamado() {
  return (
    <section className="container-llamado" aria-labelledby="llamado-titulo">
      <h2 className="sr-only" id="llamado-titulo">
        Sobre Kreta
      </h2>
      <p className="texto-llamado">
        Somos una empresa dedicada a la producción, gestión y coordinación de
        contenidos digitales. Nos especializamos en la comunicación audiovisual
        con más de una década de experiencia en el mercado, trabajando juntos.
      </p>
      <Link
        to="/formulario"
        className="Link-Contactanos"
        aria-label="Ir al formulario de contacto"
      >
        <img src={icono_contacto} alt="" className="icono-contacto" />
      </Link>
    </section>
  );
}
