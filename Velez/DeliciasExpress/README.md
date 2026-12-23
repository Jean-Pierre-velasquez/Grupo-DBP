# Delicias Express

Proyecto final de Desarrollo Basado en Plataformas. Aplicación web de comida
rápida con una API REST en Node.js y Express para administrar los productos.

## Integrantes
- IvanRvelez
- Jean-Pierre-velasquez

## Requisitos
- Node.js 18 o superior

## Cómo ejecutarlo
1. Abrir una terminal en la carpeta `Velez/DeliciasExpress`.
2. Instalar las dependencias: `npm install`
3. Encender el servidor: `node server.js`
4. Abrir http://localhost:3000

## Páginas
- Inicio, menú y pedidos
- Administrar (`/admin.html`): registrar, editar y eliminar productos

## API
| Método | Ruta | Descripción |
|---|---|---|
| GET | /api/productos | Lista los productos |
| GET | /api/productos/:id | Obtiene un producto |
| POST | /api/productos | Registra un producto |
| PUT | /api/productos/:id | Actualiza un producto |
| DELETE | /api/productos/:id | Elimina un producto |
