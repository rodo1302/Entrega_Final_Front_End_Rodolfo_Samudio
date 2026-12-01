import { agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

export const renderizarProductos = () => {
  const contenedor = document.getElementById("contenedor-tarjetas");

  fetch("./data/productos.json")
    .then((res) => {
      if (!res.ok) {
        throw new Error("No se pudieron cargar los productos.");
      }
      return res.json();
    })
    .then((data) => {
      data.forEach((prod) => {
        // Crear elementos
        const tarjeta = document.createElement("article");
        const imagen = document.createElement("img");
        const titulo = document.createElement("h3");
        const precio = document.createElement("p");
        const boton = document.createElement("button");

        // Asignar clases
        tarjeta.classList.add("tarjeta");
        titulo.classList.add("tx-titulo");
        boton.classList.add("btn");

        // Asignar contenido y atributos
        imagen.src = prod.imagen;
        imagen.alt = prod.nombre;

        titulo.textContent = prod.nombre;
        precio.textContent = `$${prod.precio.toLocaleString("es-AR")}.-`;
        boton.textContent = "Agregar al Carrito";

        //Accion del boton
        boton.addEventListener("click", () => {
          agregarAlCarrito(prod);
        });

        // Agregar elementos a la tarjeta
        tarjeta.appendChild(imagen);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(boton);

        // Agregar tarjeta al contenedor
        contenedor.appendChild(tarjeta);
      });
    })
    .catch((error) => {
      const contenedor = document.querySelector(".contenedor-tarjetas");

      const mensaje = document.createElement("p");
      mensaje.classList.add("mensaje-error");
      mensaje.textContent =
        "Ocurrió un error al cargar los productos. Intente nuevamente.";

      contenedor.appendChild(mensaje);

      console.error(error);
    });
};

export const renderizarReseñas = () => {
  const contenedor = document.querySelector(".grilla-reseñas");

  fetch("./data/reseñas.json")
    .then((res) => {
      if (!res.ok) {
        throw new Error("No se pudieron cargar las reseñas.");
      }
      return res.json();
    })
    .then((data) => {
      data.forEach((reseña) => {
        // Crear elementos
        const tarjeta = document.createElement("div");
        const contenedorTexto = document.createElement("div");
        const estrellas = document.createElement("div");
        const comentario = document.createElement("p");
        const autor = document.createElement("div");
        const avatar = document.createElement("div");
        const infoAutor = document.createElement("div");
        const nombre = document.createElement("h5");
        const detalle = document.createElement("span");

        // Asignar clases
        tarjeta.classList.add("tarjeta-reseña");
        estrellas.classList.add("estrellas-reseña");
        comentario.classList.add("texto-reseña");
        autor.classList.add("autor-reseña");
        avatar.classList.add("autor-avatar");
        infoAutor.classList.add("autor-info");
        nombre.classList.add("tx-titulo");

        // Generar estrellas
        for (let i = 0; i < reseña.estrellas; i++) {
          const estrella = document.createElement("i");
          estrella.classList.add("fa-solid", "fa-star");
          estrellas.appendChild(estrella);
        }

        // Asignar contenido
        comentario.textContent = `"${reseña.comentario}"`;
        avatar.textContent = reseña.iniciales;
        nombre.textContent = reseña.autor;
        detalle.textContent = reseña.detalle;

        // Construir estructura de la reseña
        contenedorTexto.appendChild(estrellas);
        contenedorTexto.appendChild(comentario);

        infoAutor.appendChild(nombre);
        infoAutor.appendChild(detalle);

        autor.appendChild(avatar);
        autor.appendChild(infoAutor);

        tarjeta.appendChild(contenedorTexto);
        tarjeta.appendChild(autor);

        // Agregar tarjeta al contenedor
        contenedor.appendChild(tarjeta);
      });
    })
    .catch((error) => {
      const mensaje = document.createElement("p");
      mensaje.classList.add("mensaje-error");
      mensaje.textContent =
        "Ocurrió un error al cargar las reseñas. Intente nuevamente.";

      contenedor.appendChild(mensaje);

      console.error(error);
    });
};

document.addEventListener("DOMContentLoaded", () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);
  renderizarProductos();
  renderizarReseñas();
});
