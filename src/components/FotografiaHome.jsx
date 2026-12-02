import { useEffect, useState } from "react";
import "../assets/css/FotografiaHome.css";
import ShowFotografia from "./ShowFotografia";

export default function FotografiaHome() {
  const [isVisible, setIsVisible] = useState(false);
  const [show, setShow] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= 1024,
  );

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 250);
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
      className={`containerfo ${isVisible ? "visible blur-in-expand" : ""}`}
      aria-labelledby="fotografia-home-title"
    >
      <div className="fotografia">
        <h2 id="fotografia-home-title">Fotografía</h2>
        <button
          type="button"
          className="vermas-toggle"
          aria-expanded={show}
          aria-controls="detalle-fotografia-home"
          onClick={() => setShow((visible) => !visible)}
        >
          {show ? "Ver menos" : "Ver más"}
        </button>
        <div id="detalle-fotografia-home" hidden={!show}>
          <ShowFotografia />
        </div>
      </div>
    </section>
  );
}
