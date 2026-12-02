# Olivo Librería 🌿

Sitio web de una librería de papelería con estética botánica, que ofrece un catálogo de productos, reseñas de clientes y una sección de contacto.

El proyecto fue desarrollado como trabajo práctico para un curso de **Programación Front End**, con el objetivo de poner en práctica los conocimientos de HTML, CSS y JavaScript mediante la creación de un sitio web interactivo y adaptable.

## Tecnologías utilizadas

- **HTML5:** estructura y organización del contenido.
- **CSS3:** diseño, estilos y adaptación a diferentes dispositivos.
- **JavaScript (ES6):** funcionalidades interactivas y manipulación del DOM.
- **SweetAlert2:** notificaciones y mensajes personalizados.
- **LocalStorage:** almacenamiento y persistencia de los datos del carrito en el navegador.
- **Font Awesome:** iconografía.

## Funcionalidades

- Visualización dinámica del catálogo de productos.
- Incorporación de productos al carrito de compras.
- Control de cantidades: si un producto ya existe en el carrito, se incrementa su cantidad en lugar de duplicarlo.
- Eliminación individual de productos.
- Vaciado completo del carrito con confirmación.
- Cálculo automático del total de la compra.
- Actualización del contador de productos en el menú de navegación.
- Persistencia del carrito mediante LocalStorage.
- Notificaciones interactivas mediante SweetAlert2.
- Sección de reseñas y página de contacto.

## Estructura del proyecto

- `index.html`: página principal.
- `pages/`: páginas secundarias (contacto y carrito).
- `css/`: hojas de estilo.
- `js/`: módulos JavaScript para la lógica del sitio, gestión del carrito, almacenamiento y manipulación de la interfaz.
- `data/`: archivos con los datos utilizados por la aplicación.
- `img/`: imágenes y recursos gráficos.

## Cómo ejecutar el proyecto

1. Clonar el repositorio:
   ```bash
   git clone URL_DEL_REPOSITORIO
   ```
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Ejecutar `index.html` utilizando la extensión **Live Server**.
4. Navegar por el sitio y probar las funcionalidades del catálogo y del carrito.

**Nota:** el carrito utiliza LocalStorage, por lo que los productos permanecen guardados en el navegador aunque se cierre o actualice la página. No requiere una base de datos ni un servidor backend.
