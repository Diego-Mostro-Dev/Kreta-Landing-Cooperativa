import "../assets/css/ShowAudiovisual.css";
import icono_audiovisual from "../assets/statics/filmar-con-una-videocamara.webp";
import { Link } from "react-router-dom";

export default function ShowAudiovisual() {
  return (
    <div className="ocultoA">
      <p className="texto">
        Spots, campañas, coberturas, publicidades y videos institucionales.
        <br />
        En KRETA contamos con un equipo audiovisual completo para suplir las
        necesidades de tu empresa, tu negocio o tu cliente.
        <br /> ¡Mirá nuestro portfolio!
      </p>
      <Link
        to="/audiovisual"
        className="vermas"
        aria-label="Ver portfolio audiovisual de Kreta"
      >
        <img
          src={icono_audiovisual}
          alt=""
          className="icono-audiovisual"
          loading="lazy"
        />
      </Link>
    </div>
  );
}
