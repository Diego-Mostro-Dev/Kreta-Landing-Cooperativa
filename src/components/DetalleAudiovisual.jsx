import "../assets/css/DetalleAudiovisual.css";
import ReactPlayer from "react-player";

export default function DetalleAudiovisual({ titulo, video, poster, texto }) {
  return (
    <article className={`container-audiovisual-detalle ${titulo}`}>
      <div className={`wraper-audiovisual ${titulo}`}>
        <div className={`video-audiovisual-detalle ${titulo}`}>
          <ReactPlayer
            className="reactplayer"
            url={video}
            width="100%"
            height="100%"
            controls
            playsinline
            config={{ file: { attributes: { preload: "none", poster } } }}
          />
        </div>
        <div className="texto-audiovisual-detalle">
          <h2 className="titulo-audiovisual-detalle">{titulo}</h2>
          <p>{texto}</p>
        </div>
      </div>
    </article>
  );
}
