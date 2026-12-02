import "../assets/css/Audiovisual.css";
import DetalleAudiovisual from "../components/DetalleAudiovisual";
import DataAudiovisual from "../DataAudiovisual";
import useSeo from "../hooks/useSeo";

export default function Audiovisual() {
  useSeo({
    title: "Audiovisual",
    description:
      "Spots, campañas, coberturas y videos institucionales en Rosario. Descubrí la producción audiovisual de Kreta.",
  });

  const dataAudiovisualList = DataAudiovisual.map((data) => (
    <DetalleAudiovisual
      key={data.titulo}
      titulo={data.titulo}
      video={data.video}
      poster={data.poster}
      texto={data.texto}
    />
  ));

  return (
    <>
      <h1 className="page-title">Audiovisual</h1>
      <div className="container-detalle-audiovisual">
        {dataAudiovisualList}
      </div>
    </>
  );
}
