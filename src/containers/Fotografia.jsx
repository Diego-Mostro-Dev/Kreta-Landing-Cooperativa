import "../assets/css/Fotografia.css";
import DetalleFotografia from "../components/DetalleFotografia";
import DataFotografia from "../DataFotografia";
import useSeo from "../hooks/useSeo";

export default function Fotografia() {
  useSeo({
    title: "Fotografía",
    description:
      "Fotografía institucional, publicitaria, de producto, aérea y coberturas de eventos en Rosario. Conocé el portfolio de Kreta.",
  });

  const dataFotografiaList = DataFotografia.map((data) => (
    <DetalleFotografia
      key={data.titulo}
      titulo={data.titulo}
      fotografia={data.fotografia}
      texto={data.texto}
    />
  ));

  return (
    <>
      <h1 className="page-title">Fotografía</h1>
      <div className="container-detalle-fotografia">{dataFotografiaList}</div>
    </>
  );
}
