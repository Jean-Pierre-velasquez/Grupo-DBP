const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ARCHIVO = path.join(__dirname, 'data', 'productos.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const leer = () => JSON.parse(fs.readFileSync(ARCHIVO, 'utf8'));
const guardar = (datos) => fs.writeFileSync(ARCHIVO, JSON.stringify(datos, null, 2));

function validar({ nombre, descripcion, precio, imagen } = {}) {
  if (typeof nombre !== 'string' || !nombre.trim()) return 'El nombre es obligatorio';
  if (typeof descripcion !== 'string' || !descripcion.trim()) return 'La descripción es obligatoria';
  if (typeof precio !== 'number' || !(precio > 0)) return 'El precio debe ser un número mayor que 0';
  if (imagen && (typeof imagen !== 'string' || !imagen.startsWith('https://'))) return 'La imagen debe ser una URL https';
  return null;
}
const limpiar = (b) => ({
  nombre: b.nombre.trim(), descripcion: b.descripcion.trim(),
  precio: b.precio, imagen: b.imagen || ''
});
const noExiste = (res) => res.status(404).json({ error: 'Producto no encontrado' });

app.get('/api/productos', (req, res) => res.status(200).json(leer()));

app.get('/api/productos/:id', (req, res) => {
  const producto = leer().find((p) => p.id === Number(req.params.id));
  if (!producto) return noExiste(res);
  res.status(200).json(producto);
});

app.post('/api/productos', (req, res) => {
  const error = validar(req.body);
  if (error) return res.status(400).json({ error });
  const productos = leer();
  const nuevo = { id: Math.max(0, ...productos.map((p) => p.id)) + 1, ...limpiar(req.body) };
  productos.push(nuevo);
  guardar(productos);
  res.status(201).json(nuevo);
});

app.put('/api/productos/:id', (req, res) => {
  const productos = leer();
  const i = productos.findIndex((p) => p.id === Number(req.params.id));
  if (i === -1) return noExiste(res);
  const error = validar(req.body);
  if (error) return res.status(400).json({ error });
  productos[i] = { id: productos[i].id, ...limpiar(req.body) };
  guardar(productos);
  res.status(200).json(productos[i]);
});

app.delete('/api/productos/:id', (req, res) => {
  const productos = leer();
  const resto = productos.filter((p) => p.id !== Number(req.params.id));
  if (resto.length === productos.length) return noExiste(res);
  guardar(resto);
  res.status(204).end();
});

app.use((err, req, res, next) => {
  const estado = err.status || 500;
  res.status(estado).json({ error: estado === 400 ? 'JSON no válido' : 'Error del servidor' });
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
