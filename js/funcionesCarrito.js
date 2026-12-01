import {
  obtenerCarrito,
  guardarCarrito,
  vaciarCarritoStorage,
} from "./storage.js";

import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
  const carrito = obtenerCarrito();
  carrito.push(producto);

  guardarCarrito(carrito);
  actualizarContador(carrito);

  mostrarMensaje("Producto agregado al carrito");
};

export const eliminarCarrito = (indice) => {
  const carrito = obtenerCarrito();
  carrito.splice(indice, 1);
  guardarCarrito(carrito);
  actualizarContador(carrito);
  mostrarMensaje("Producto eliminado del carrito");
};

export const vaciarCarrito = () => {
  const confirmacion = confirm(
    "¿Estás seguro de que deseas vaciar el carrito?",
  );
  if (confirmacion) {
    vaciarCarritoStorage();
    actualizarContador([]);
    mostrarMensaje("Carrito vaciado");
    return;
  }
};
