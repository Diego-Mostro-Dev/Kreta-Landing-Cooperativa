import "../assets/css/ShowFotografia.css";
import { Link } from "react-router-dom";
import icono_fotografia from "../assets/statics/camara.webp";

export default function ShowFotografia() {
  return (
    <div className="ocultoF">
      <p className="texto">
        Institucionales, áereas, de producto y publicitarias. Nuestros
        fotógrafos son todoterreno y están listos para hacer clic en el momento
        justo. ¡Mirá nuestro portfolio!
      </p>
      <Link
        to="/fotografia"
        className="vermas"
        aria-label="Ver portfolio de fotografía de Kreta"
      >
        <img
          src={icono_fotografia}
          alt=""
          className="icono-fotografia"
          loading="lazy"
        />
      </Link>
    </div>
  );
}
