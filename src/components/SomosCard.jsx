import { useState } from "react";
import "../assets/css/SomoCard.css";

function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toLowerCase();
}

export default function SomosCard({ nombre, descripcion, imagen }) {
  const [show, setShow] = useState(false);
  const descriptionId = `bio-${slugify(nombre)}`;

  return (
    <article className="wraper-card">
      <div className="somosCard-container">
        <img
          src={imagen}
          alt={`Retrato de ${nombre}, integrante de Kreta`}
          loading="lazy"
          className="imagen"
        />
        <h3 className="nombre">{nombre}</h3>
        <button
          type="button"
          className="card-toggle"
          aria-expanded={show}
          aria-controls={descriptionId}
          onClick={() => setShow((visible) => !visible)}
        >
          {show ? "Ocultar bio" : "Ver bio"}
        </button>
        <p className="descripcion" id={descriptionId} hidden={!show}>
          {descripcion}
        </p>
      </div>
    </article>
  );
}
