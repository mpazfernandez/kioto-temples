import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { obtenerUrlTemplo } from '../utils/googleMaps';

function TarjetaTemplo({ templo }) {
  // Construimos el enlace a Google Maps
  const enlaceGoogleMaps = obtenerUrlTemplo(templo);

  return (
    <article className="tarjeta">
      <img
        src={templo.imagen}
        alt={templo.nombre}
        loading="lazy"
      />

      <div className="contenido-tarjeta">
        <h2>{templo.nombre}</h2>

        <p>Zona: {templo.zona}</p>

        <p>
          Antigüedad aproximada: {templo.antiguedad} años
        </p>

        <p>Ubicación: Kyoto, Japón</p>

        <a
        href={enlaceGoogleMaps}
        target="_blank"
        rel="noopener noreferrer"
        className="enlace-maps"
        >
          <FontAwesomeIcon icon={faLocationDot} aria-hidden="true"/>
          Ver ubicación en Google Maps
        </a>
      </div>
    </article>
  );
}

export default TarjetaTemplo;

