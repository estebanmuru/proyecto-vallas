# Argevent-Logistics

Proyecto final de Front-End para Argevent-Logistics, una empresa de alquiler y logística de vallas para eventos, obras y delimitación de espacios.

El sitio muestra los servicios de la empresa, tiene una sección de contacto y un catálogo donde se pueden elegir vallas, armar un carrito y simular una solicitud de compra.

## Qué tiene el proyecto

- Varias páginas HTML con estructura semántica y navegación entre ellas (Inicio, Servicios, Catálogo y Contacto).
- Estilos propios en archivos CSS separados del HTML (styles.css y catalogo.css).
- Diseño adaptable a celular, tablet y computadora usando Flexbox, Grid y media queries.
- Carga dinámica de productos en el catálogo desde un archivo JSON local (vallas.json) usando fetch y manejo de errores con try/catch.
- Carrito de compras interactivo hecho con JavaScript: permite agregar vallas, cambiar cantidades, eliminar productos, vaciar el carrito, calcular el total y ver un mensaje de confirmación al finalizar la compra.
- Uso de localStorage para que no se pierdan los productos del carrito al recargar la página.

## Estructura de carpetas

- index.html: página de inicio.
- pages/: contiene servicios.html, catalogo.html y contacto.html.
- css/: archivos de estilos (styles.css y catalogo.css).
- js/: archivo catalogo.js con la lógica del catálogo, carrito y localStorage.
- img/: imágenes del sitio como el logo.
- api/: carpeta donde guardé vallas.json y las fotos de las vallas para simular los datos de una API.

## Tecnologías usadas

- HTML5
- CSS3
- JavaScript
- Font Awesome

## Cómo abrirlo

1. Descargar o clonar el repositorio.
2. Abrir la carpeta en Visual Studio Code.
3. Abrir index.html con Live Server (es necesario para que funcione el fetch al archivo vallas.json).
