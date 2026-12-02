import React, { Suspense, useEffect, useRef, useState } from "react";
import "../assets/css/Ubicacion.css";

const MapaInteractivo = React.lazy(() =>
  import("../components/MapaInteractivo"),
);

export default function Ubicacion() {
  const [showMap, setShowMap] = useState(false);
  const mapRef = useRef(null);

  useEffect(() => {
    const node = mapRef.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setShowMap(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="ubicacion" aria-labelledby="ubicacion-titulo">
      <div className="ubicacion-wraper">
        <p className="texto-descripcion">
          Las oficinas de KRETA funcionan en{" "}
          <a
            href="https://www.instagram.com/teras.ok/?hl=es"
            className="teras-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Teras
          </a>
          , un espacio cultural y multidisciplinario de Cooperativa
          Archipiélago que reúne a trabajadores de la cultura de la ciudad.
        </p>
        <h2 className="titulo-ubicacion" id="ubicacion-titulo">
          Nos encontrás acá
        </h2>
        <address className="direccion">
          Cochabamba 1054 - Rosario, Santa Fe S2000, AR
        </address>
      </div>
      <div className="mapa" ref={mapRef}>
        {showMap ? (
          <Suspense
            fallback={<div className="mapa__placeholder">Cargando mapa…</div>}
          >
            <MapaInteractivo />
          </Suspense>
        ) : (
          <div className="mapa__placeholder">Cargando mapa…</div>
        )}
      </div>
    </section>
  );
}
