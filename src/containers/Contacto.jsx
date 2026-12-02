import Formulario from "../components/Formulario";
import useSeo from "../hooks/useSeo";
import "../assets/css/Formulario.css";

export default function Contacto() {
  useSeo({
    title: "Contacto",
    description:
      "Escribinos para contar tu proyecto de fotografía o audiovisual. Kreta trabaja en Rosario y la región desde hace más de una década.",
  });

  return (
    <section aria-labelledby="contacto-titulo">
      <h1 className="page-title" id="contacto-titulo">
        Hablemos de tu proyecto
      </h1>
      <Formulario />
    </section>
  );
}
