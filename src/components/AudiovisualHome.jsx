import { useEffect, useState } from "react";
import "../assets/css/AudiovisualHome.css";
import ShowAudiovisual from "./ShowAudiovisual";

export default function AudiovisualHome() {
  const [isVisible, setIsVisible] = useState(false);
  const [show, setShow] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= 1024,
  );

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 180);
    const handleResize = () => {
      if (window.innerWidth >= 1024) setShow(true);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section
      className={`containerav ${isVisible ? "visible blur-in-expand" : ""}`}
      aria-labelledby="audiovisual-home-title"
    >
      <div className="audiovisual">
        <h2 id="audiovisual-home-title">Audiovisual</h2>
        <button
          type="button"
          className="vermas-toggle"
          aria-expanded={show}
          aria-controls="detalle-audiovisual-home"
          onClick={() => setShow((visible) => !visible)}
        >
          {show ? "Ver menos" : "Ver más"}
        </button>
        <div
          id="detalle-audiovisual-home"
          className="texto-audiovisual"
          hidden={!show}
        >
          <ShowAudiovisual />
        </div>
      </div>
    </section>
  );
}
