const lista = document.querySelector('.productos');
const mensaje = document.getElementById('mensajeCarrito');

function agregar(p) {
  const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  carrito.push({ nombre: p.nombre, precio: p.precio });
  localStorage.setItem('carrito', JSON.stringify(carrito));
  mensaje.textContent = `¡"${p.nombre}" fue agregado al carrito!`;
}

async function cargar() {
  try {
    for (const p of await api()) {
      const tarjeta = crear('article', '', 'producto');
      if (p.imagen) {
        const img = crear('img', '', 'producto-imagen-foto');
        img.src = p.imagen;
        img.alt = p.nombre;
        tarjeta.append(img);
      }
      const cuerpo = crear('div', '', 'producto-contenido');
      const boton = crear('button', 'Agregar al carrito', 'boton');
      boton.type = 'button';
      boton.addEventListener('click', () => agregar(p));
      cuerpo.append(crear('h3', p.nombre), crear('p', p.descripcion),
        crear('p', `$${p.precio.toFixed(2)}`, 'precio'), boton);
      tarjeta.append(cuerpo);
      lista.append(tarjeta);
    }
  } catch (e) {
    mensaje.textContent = e.message;
  }
}

document.getElementById('btnVerPedido').addEventListener('click', () => { location.href = 'pedidos.html'; });
cargar();
