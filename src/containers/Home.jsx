import React from "react";
import "../assets/css/Home.css";
import Video from "../components/Video";
import AudiovisualHome from "../components/AudiovisualHome";
import FotografiaHome from "../components/FotografiaHome";
import Llamado from "../components/Llamado";
import Somos from "../components/Somos";
import Ubicacion from "../components/Ubicacion";
import Formulario from "../components/Formulario";
import useSeo from "../hooks/useSeo";

export default function Home() {
  const videoId = "dbcc_1t0in4";

  useSeo();

  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <h1 id="home-title">Producción audiovisual y fotografía</h1>
        <p>
          Somos KRETA, una cooperativa de contenidos digitales con más de una
          década de experiencia.
        </p>
      </section>

      <Video videoId={videoId} />

      <div className="llamado">
        <Llamado></Llamado>
      </div>

      <div className="wraper">
        <div className="audiovisual-home">
          <AudiovisualHome></AudiovisualHome>
        </div>
        <div className="fotografia-home">
          <FotografiaHome></FotografiaHome>
        </div>
      </div>

      <div className="somos">
        <Somos></Somos>
      </div>

      <div className="ubicacion">
        <Ubicacion></Ubicacion>
      </div>

      <div className="contacto">
        <Formulario></Formulario>
      </div>
    </>
  );
}
