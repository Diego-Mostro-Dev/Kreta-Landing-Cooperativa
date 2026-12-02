import "../assets/css/DetalleFotografia.css";

export default function DetalleFotografia({ titulo, fotografia, texto }) {
  return (
    <article className={`container-fotografia-detalle ${titulo}`}>
      <div className="fotografia-detalle">
        <img
          src={fotografia}
          alt={`Muestra de fotografía ${titulo.toLowerCase()} de Kreta`}
          className={`foto ${titulo}`}
          loading="lazy"
        />
      </div>
      <div className="container-texto-fotografia">
        <h2 className="titulo-fotografia-detalle">{titulo}</h2>
        <div className="texto-fotografia-detalle">
          <p>{texto}</p>
        </div>
      </div>
    </article>
  );
}
