const form = document.getElementById('formProducto');
const lista = document.getElementById('listaProductos');
const mensaje = document.getElementById('mensaje');
let editando = null;

function limpiarFormulario() {
  editando = null;
  form.reset();
}

async function listar() {
  const productos = await api();
  lista.replaceChildren(...productos.map((p) => {
    const li = crear('li', '', 'item-carrito');
    const editar = crear('button', 'Editar', 'boton');
    const borrar = crear('button', 'Eliminar', 'boton-eliminar');
    editar.addEventListener('click', () => {
      editando = p.id;
      for (const campo of ['nombre', 'descripcion', 'precio', 'imagen']) form.elements[campo].value = p[campo];
      form.elements.nombre.focus();
    });
    borrar.addEventListener('click', () => ejecutar(async () => {
      await api('/' + p.id, { method: 'DELETE' });
      limpiarFormulario();
      return 'Producto eliminado';
    }));
    li.append(crear('span', `${p.nombre} - $${p.precio.toFixed(2)}`), editar, borrar);
    return li;
  }));
}

async function ejecutar(accion) {
  try {
    const texto = await accion();
    await listar();
    mensaje.textContent = texto;
  } catch (e) {
    mensaje.textContent = e.message;
  }
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const datos = Object.fromEntries(new FormData(form));
  datos.precio = Number(datos.precio);
  ejecutar(async () => {
    await api(editando ? '/' + editando : '', {
      method: editando ? 'PUT' : 'POST', body: JSON.stringify(datos)
    });
    limpiarFormulario();
    return 'Producto guardado';
  });
});
document.getElementById('cancelar').addEventListener('click', limpiarFormulario);
ejecutar(async () => '');
