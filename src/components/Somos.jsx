import "../assets/css/Somos.css";
import SomosCard from "../components/SomosCard";
import staff from "../dataStaff";

export default function Somos() {
  const staffList = staff.map((persona) => (
    <SomosCard
      key={persona.nombre}
      nombre={persona.nombre}
      descripcion={persona.descripcion}
      imagen={persona.imagen}
    />
  ));

  const halfLength = Math.ceil(staffList.length / 2);
  const firstColumn = staffList.slice(0, halfLength);
  const secondColumn = staffList.slice(halfLength);

  return (
    <section className="container-somos" aria-labelledby="Somos-Kreta">
      <h2 className="titulo" id="Somos-Kreta">
        Somos KRETA
      </h2>
      <div className="container-bio">
        <div className="bio">
          <div className="column1">{firstColumn}</div>
          <div className="column1">{secondColumn}</div>
        </div>
      </div>
    </section>
  );
}
