import {
  obtenerCarrito,
  guardarCarrito,
  vaciarCarritoStorage,
} from "./storage.js";

import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
  const carrito = obtenerCarrito();

  // Buscar si el producto ya existe
  const productoExistente = carrito.find((prod) => prod.id === producto.id);

  if (productoExistente) {
    // Si existe, incrementar cantidad
    productoExistente.cantidad++;
  } else {
    // Si no existe, agregarlo con cantidad inicial 1
    carrito.push({
      ...producto,
      cantidad: 1,
    });
  }

  guardarCarrito(carrito);

  actualizarContador(carrito);
  mostrarMensaje("Producto agregado al carrito");
};

export const eliminarCarrito = (indice) => {
  const carrito = obtenerCarrito();
  carrito.splice(indice, 1);
  guardarCarrito(carrito);
  actualizarContador(carrito);
  mostrarMensaje("Producto eliminado del carrito", "info");
};

export const vaciarCarrito = async () => {
  const resultado = await Swal.fire({
    title: "¿Vaciar carrito?",
    text: "Se eliminarán todos los productos.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#6b8e23",
    cancelButtonColor: "#999",
    confirmButtonText: "Sí, vaciar",
    cancelButtonText: "Cancelar",
  });

  if (resultado.isConfirmed) {
    vaciarCarritoStorage();
    actualizarContador([]);
    mostrarMensaje("Carrito vaciado", "info");
    return true;
  }
  return false;
};
