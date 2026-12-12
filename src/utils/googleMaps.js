// Construir un enlace a la ubicación de un templo
export function obtenerUrlTemplo(templo) {
  const parametros = new URLSearchParams({
    api: '1',
    query: `${templo.latitud},${templo.longitud}`
  });

  return `https://www.google.com/maps/search/?${parametros}`;
}

// Construir un enlace a un recorrido de tres templos
export function obtenerUrlRecorrido(templos) {
  if (!Array.isArray(templos) || templos.length !== 3) {
    return null;
  }

  const coordenadas = templos.map(
    (templo) => `${templo.latitud},${templo.longitud}`
  );

  const parametros = new URLSearchParams({
    api: '1',
    origin: coordenadas[0],
    waypoints: coordenadas[1],
    destination: coordenadas[2],
    travelmode: 'walking'
  });

  return `https://www.google.com/maps/dir/?${parametros}`;
}