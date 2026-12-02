import { Link } from 'react-router-dom';
import useSeo from '../hooks/useSeo';
import '../assets/css/NotFound.css';

export default function NotFound() {
  useSeo({
    title: 'Página no encontrada',
    description: 'La página que buscás no existe en Kreta. Volvé al inicio para conocer nuestros servicios de fotografía y audiovisual.',
  });

  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <h1 id="not-found-title">Página no encontrada</h1>
      <p>El enlace puede haber cambiado o la página ya no está disponible.</p>
      <Link className="not-found__link" to="/">
        Volver al inicio
      </Link>
    </section>
  );
}
