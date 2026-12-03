// 1. Variable vacía que se llena cuando responda la "API simulada"
let productos = [];

// Cargar carrito guardado en localStorage o iniciar vacío
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

const contenedorCatalogo = document.getElementById('contenedor-catalogo');
const listaCarrito = document.getElementById('lista-carrito');
const totalCarrito = document.getElementById('total-carrito');
const contadorCarrito = document.getElementById('contador-carrito');
const btnVaciar = document.getElementById('btn-vaciar');
const btnFinalizar = document.getElementById('btn-finalizar');
const mensajeConfirmacion = document.getElementById('mensaje-confirmacion');

// Variable para controlar el temporizador del mensaje
let temporizadorMensaje;

// 2. Función asíncrona para traer los datos desde el JSON (Simulando API)
async function cargarProductos() {
    try {
        const respuesta = await fetch('/api/vallas.json');

        if (!respuesta.ok) {
            throw new Error(`Error al conectar con el servidor (Código: ${respuesta.status})`);
        }

        productos = await respuesta.json();

        if (productos.length === 0) { 
            contenedorCatalogo.innerHTML = '<p>No hay vallas disponibles en este momento.</p>';
            return;
        }

        agregarProductos();

    } catch (error) {
        console.error('Error técnico:', error);
        contenedorCatalogo.innerHTML = `
            <div class="mensaje-error">
                <p> No se pudieron cargar las vallas. Intente nuevamente más tarde.</p>
                <small>Detalle: ${error.message}</small>
            </div>
        `;
    }
}

// 3. Función que crea una tarjeta de producto con su botón
function crearProducto(producto) {
    const tarjeta = document.createElement('div');
    tarjeta.classList.add('card-producto');

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const nombre = document.createElement('h2');
    nombre.textContent = producto.nombre;

    const codigo = document.createElement('p');
    codigo.textContent = 'Código: ' + producto.codigo;

    const tipo = document.createElement('p');
    tipo.textContent = 'Tipo: ' + producto.tipo;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('p');
    precio.classList.add('precio-producto');
    precio.textContent = '$' + producto.precio.toLocaleString('es-AR');

    const botonAgregar = document.createElement('button');
    botonAgregar.classList.add('btn-agregar');
    botonAgregar.innerHTML = '<i class="fa-solid fa-cart-plus"></i> Agregar al carrito';
    botonAgregar.addEventListener('click', () => agregarAlCarrito(producto.codigo));

    tarjeta.appendChild(imagen);
    tarjeta.appendChild(nombre);
    tarjeta.appendChild(codigo);
    tarjeta.appendChild(tipo);
    tarjeta.appendChild(descripcion);
    tarjeta.appendChild(precio);
    tarjeta.appendChild(botonAgregar);

    return tarjeta;
}

// 4. Renderiza todas las tarjetas en el catálogo
function agregarProductos() {
    productos.forEach(producto => {
        const tarjeta = crearProducto(producto);
        contenedorCatalogo.appendChild(tarjeta);
    });
}

// 5. Lógica del carrito
function agregarAlCarrito(codigo) {
    const itemExistente = carrito.find(item => item.codigo === codigo);

    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        const producto = productos.find(p => p.codigo === codigo);
        if (!producto) return;
        carrito.push({ ...producto, cantidad: 1 });
    }

    // Limpia el cartel al instante si el usuario vuelve a agregar productos
    mensajeConfirmacion.innerHTML = '';
    clearTimeout(temporizadorMensaje);

    actualizarCarrito();
}

function cambiarCantidad(codigo, delta) {
    const item = carrito.find(item => item.codigo === codigo);
    if (!item) return;

    item.cantidad += delta;

    if (item.cantidad <= 0) {
        eliminarDelCarrito(codigo);
    } else {
        actualizarCarrito();
    }
}

function eliminarDelCarrito(codigo) {
    carrito = carrito.filter(item => item.codigo !== codigo);
    actualizarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    actualizarCarrito();
}

function actualizarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    listaCarrito.innerHTML = '';

    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<p class="carrito-vacio">El carrito está vacío. Agrega productos desde el catálogo.</p>';
        totalCarrito.textContent = '0';
        contadorCarrito.textContent = '0';
        return;
    }

    let total = 0;
    let totalUnidades = 0;

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        totalUnidades += item.cantidad;

        const fila = document.createElement('div');
        fila.classList.add('carrito-item');
        fila.innerHTML = `
            <div class="carrito-item-info">
                <img src="${item.imagen}" alt="${item.nombre}">
                <div>
                    <h4>${item.nombre}</h4>
                    <p>$${item.precio.toLocaleString('es-AR')} c/u</p>
                </div>
            </div>
            <div class="carrito-item-controles">
                <button class="btn-cantidad" onclick="cambiarCantidad(${item.codigo}, -1)">-</button>
                <span>${item.cantidad}</span>
                <button class="btn-cantidad" onclick="cambiarCantidad(${item.codigo}, 1)">+</button>
                <span class="carrito-subtotal">$${subtotal.toLocaleString('es-AR')}</span>
                <button class="btn-eliminar" onclick="eliminarDelCarrito(${item.codigo})" title="Eliminar">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;
        listaCarrito.appendChild(fila);
    });

    totalCarrito.textContent = total.toLocaleString('es-AR');
    contadorCarrito.textContent = totalUnidades;
}

// Función auxiliar para mostrar mensajes temporales (se borran a los 5 segundos)
function mostrarMensaje(html) {
    mensajeConfirmacion.innerHTML = html;
    clearTimeout(temporizadorMensaje);
    temporizadorMensaje = setTimeout(() => {
        mensajeConfirmacion.innerHTML = '';
    }, 5000);
}

// Eventos de botones generales del carrito
btnVaciar.addEventListener('click', vaciarCarrito);

btnFinalizar.addEventListener('click', () => {
    if (carrito.length === 0) {
        mostrarMensaje('<p class="alerta-error"> Tu carrito está vacío.</p>');
        return;
    }

    const totalFinal = totalCarrito.textContent;
    const numeroOrden = Math.floor(1000 + Math.random() * 9000);

    mostrarMensaje(`
        <div class="alerta-exito">
            <p>✅ <strong>¡Solicitud confirmada!</strong> (Orden #${numeroOrden})</p>
            <p>Total estimado: $${totalFinal}. Nos pondremos en contacto a la brevedad.</p>
        </div>
    `);

    vaciarCarrito();
});

// Inicializar
cargarProductos();
actualizarCarrito();
