import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";
import { eliminarCarrito, vaciarCarrito } from "./funcionesCarrito.js";

document.addEventListener("DOMContentLoaded", () => {
  const botonVaciar = document.getElementById("btn-vaciar-carrito");

  // Registrar el evento una sola vez para evitar acumular listeners.
  botonVaciar.addEventListener("click", async () => {
    const vaciado = await vaciarCarrito();

    if (vaciado) {
      renderizarCarrito();
    }
  });

  renderizarCarrito();
});

const renderizarCarrito = () => {
  const contenedor = document.getElementById("contenedor-carrito");
  const totalCarrito = document.getElementById("total-carrito");
  const mensajeVacio = document.getElementById("carrito-vacio");
  const resumen = document.getElementById("resumen-carrito");
  const carrito = obtenerCarrito();

  // Limpiar tarjetas anteriores antes de volver a renderizar.
  contenedor.replaceChildren();

  // Actualizar contador del NAV
  actualizarContador(carrito);

  // Verificar si el carrito está vacío
  if (carrito.length === 0) {
    mensajeVacio.style.display = "block";
    resumen.style.display = "none";
    return;
  }

  mensajeVacio.style.display = "none";
  resumen.style.display = "flex";
  resumen.style.flexDirection = "column";

  let total = 0;

  carrito.forEach((prod, indice) => {
    // Crear elementos
    const tarjeta = document.createElement("article");
    const imagen = document.createElement("img");
    const info = document.createElement("div");
    const nombre = document.createElement("h3");
    const precio = document.createElement("p");
    const cantidad = document.createElement("p");
    const botonEliminar = document.createElement("button");

    // Asignar clases
    tarjeta.classList.add("item-carrito");
    info.classList.add("info-carrito");
    nombre.classList.add("tx-titulo");
    precio.classList.add("precio-carrito");
    cantidad.classList.add("cantidad-carrito");
    botonEliminar.classList.add("btn", "btn-eliminar");

    // Asignar contenido
    imagen.src = "../" + prod.imagen.replace("./", "");
    imagen.alt = prod.nombre;

    nombre.textContent = prod.nombre;

    precio.textContent = `$${prod.precio.toLocaleString("es-AR")}.-`;
    cantidad.textContent = `Cantidad: ${prod.cantidad ?? 1}`;
    botonEliminar.textContent = "Eliminar";

    // Eliminar producto del carrito
    botonEliminar.addEventListener("click", () => {
      eliminarCarrito(indice);
      renderizarCarrito();
    });

    // Calcular total
    total += prod.precio * (prod.cantidad ?? 1);

    // Construir tarjeta
    info.appendChild(nombre);
    info.appendChild(precio);
    info.appendChild(cantidad);
    info.appendChild(botonEliminar);

    tarjeta.appendChild(imagen);
    tarjeta.appendChild(info);

    contenedor.appendChild(tarjeta);
  });

  // Mostrar total
  totalCarrito.textContent = `$${total.toLocaleString("es-AR")}.-`;
};
