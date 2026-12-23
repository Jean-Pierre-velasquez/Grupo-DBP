async function api(ruta = '', opciones = {}) {
  let respuesta;
  try {
    respuesta = await fetch('/api/productos' + ruta, {
      headers: { 'Content-Type': 'application/json' }, ...opciones
    });
  } catch {
    throw new Error('No se pudo conectar con el servidor.');
  }
  if (respuesta.status === 204) return null;
  const datos = await respuesta.json();
  if (!respuesta.ok) throw new Error(datos.error);
  return datos;
}

function crear(etiqueta, texto, clase) {
  const e = document.createElement(etiqueta);
  if (texto) e.textContent = texto;
  if (clase) e.className = clase;
  return e;
}
