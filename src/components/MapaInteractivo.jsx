import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const position = [-32.9583896274714, -60.640261876686374];

const MapaInteractivo = () => {
  const iconoPersonalizado = new L.Icon({
    iconUrl: `${process.env.PUBLIC_URL}/25530.webp`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });

  return (
    <MapContainer
      center={position}
      zoom={15}
      style={{ height: "100%", width: "100%" }}
      aria-label="Mapa con la ubicación de Kreta en Cochabamba 1054, Rosario"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <Marker position={position} icon={iconoPersonalizado}>
        <Popup>
          <strong>Kreta</strong> Cochabamba 1054
        </Popup>
      </Marker>
    </MapContainer>
  );
};

export default MapaInteractivo;
