export const actualizarContador = (carrito) => {
  const contador = document.getElementById("contador-carrito");
  let cont = 0;
  if (carrito) {
    carrito.forEach((prod) => {
      cont += prod.cantidad;
    });
    contador.textContent = cont;
  }
};

export const mostrarMensaje = (mensaje, icono = "success") => {
  Swal.fire({
    toast: true,
    position: "top-end",
    icon: icono,
    title: mensaje,
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true,
  });
};
