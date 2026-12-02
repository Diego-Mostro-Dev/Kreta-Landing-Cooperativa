import "../assets/css/Botonwhatsapp.css";

export default function Botonwhatsapp() {
  return (
    <a
      className="boton-flotante"
      href="https://wa.me/5493415598928?text=Hola"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a Kreta por WhatsApp"
    >
      <span className="sr-only">WhatsApp</span>
    </a>
  );
}
