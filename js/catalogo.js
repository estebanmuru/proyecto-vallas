// 1. Array de productos (con precio incluido para calcular el total)
const productos = [
    {
        codigo: 1,
        imagen: '/img/vallas/valla_peatonal.jpg',
        nombre: 'Valla peatonal',
        tipo: 'Peatonal',
        descripcion: 'Valla metálica para delimitación de espacios.',
        precio: 15000
    },
    {
        codigo: 2,
        imagen: '/img/vallas/valla_obra.jpg',
        nombre: 'Valla de obra',
        tipo: 'Obra',
        descripcion: 'Valla para señalización y protección de obras.',
        precio: 18000
    },
    {
        codigo: 3,
        imagen: '/img/vallas/valla_contencion.jpg',
        nombre: 'Valla de contención',
        tipo: 'Contención',
        descripcion: 'Valla para organizar y delimitar sectores.',
        precio: 22000
    }
];

// Cargar carrito guardado en localStorage o iniciar vacío
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];


const contenedorCatalogo = document.getElementById('contenedor-catalogo');
const listaCarrito = document.getElementById('lista-carrito');
const totalCarrito = document.getElementById('total-carrito');
const contadorCarrito = document.getElementById('contador-carrito');
const btnVaciar = document.getElementById('btn-vaciar');
const btnFinalizar = document.getElementById('btn-finalizar');

// 2. Función que crea una tarjeta de producto con su botón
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

// 3. Renderizar todas las tarjetas en el catálogo
function agregarProductos() {
    productos.forEach(producto => {
        const tarjeta = crearProducto(producto);
        contenedorCatalogo.appendChild(tarjeta);
    });
}

// 4. Lógica del carrito
function agregarAlCarrito(codigo) {
    const itemExistente = carrito.find(item => item.codigo === codigo);

    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        const producto = productos.find(p => p.codigo === codigo);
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
agregarProductos();
actualizarCarrito();
