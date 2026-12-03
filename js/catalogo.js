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

// 2. Función asíncrona para traer los datos desde el JSON (Simulando API)
async function cargarProductos() {
    try {
        const respuesta = await fetch('/api/vallas.json');

        // Condicional IF para capturar errores HTTP (ej. 404 archivo no encontrado)
        if (!respuesta.ok) {
            throw new Error(`Error al conectar con el servidor (Código: ${respuesta.status})`);
        }

        // Guardo los datos 
        productos = await respuesta.json();

        // Si el JSON viene vacío
        if (productos.length === 0) { 
            contenedorCatalogo.innerHTML = '<p>No hay vallas disponibles en este momento.</p>';
            return;
        }

        // Si todo esta ok arma las tarjetas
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

// 4. Renderizar todas las tarjetas en el catálogo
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
        if (!producto) return; // Seguridad extra por si aún no cargó
        carrito.push({ ...producto, cantidad: 1 });
    }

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

// Eventos de botones generales del carrito
btnVaciar.addEventListener('click', vaciarCarrito);

btnFinalizar.addEventListener('click', () => {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío.');
        return;
    }
    alert('¡Solicitud enviada! Total estimado: $' + totalCarrito.textContent);
    vaciarCarrito();
});

// Inicializar
cargarProductos();
actualizarCarrito();
