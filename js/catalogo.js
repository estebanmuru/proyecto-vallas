
// 1. Array de productos
const productos = [
    {
        codigo: 1,
        imagen: '/img/vallas/valla_peatonal.jpg',
        nombre: 'Valla peatonal',
        tipo: 'Peatonal',
        descripcion: 'Valla metálica para delimitación de espacios.'
    },
    {
        codigo: 2,
        imagen: '/img/vallas/valla_obra.jpg',
        nombre: 'Valla de obra',
        tipo: 'Obra',
        descripcion: 'Valla para señalización y protección de obras.'
    },
    {
        codigo: 3,
        imagen: '/img/vallas/valla_contencion.jpg',
        nombre: 'Valla de contención',
        tipo: 'Contención',
        descripcion: 'Valla para organizar y delimitar sectores.'
    }
];


// 2. Función que crea una tarjeta
function crearProducto(producto) {

    const tarjeta = document.createElement('div');
    tarjeta.classList.add('card-producto');

    const imagen = document.createElement('img');
    imagen.src =producto.imagen;

    const nombre = document.createElement('h2');
    nombre.textContent = producto.nombre;

    const codigo = document.createElement('p');
    codigo.textContent = 'Código: ' + producto.codigo;

    const tipo = document.createElement('p');
    tipo.textContent = 'Tipo: ' + producto.tipo;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    // Incorporamos los elementos a la tarjeta
    tarjeta.appendChild(imagen);
    tarjeta.appendChild(nombre);
    tarjeta.appendChild(codigo);
    tarjeta.appendChild(tipo);
    tarjeta.appendChild(descripcion);

    return tarjeta;
}


// 3. Función que crea el contenedor y agrega las tarjetas
function agregarProductos() {

    const main = document.querySelector('main');

    const contenedor = document.createElement('div');
    contenedor.classList.add('contenedor-catalogo');

    productos.forEach(producto => {

        const tarjeta = crearProducto(producto);

        contenedor.appendChild(tarjeta);

    });

    main.appendChild(contenedor);
}

// 4. Ejecutamos la función
agregarProductos();

const primera = document.querySelector('.card-producto');



let contador = 0;
while (contador < 10)
    {
    setTimeout(()=>{
    primera.classList.toggle('resaltada');
    },contador*1000);
    contador ++;
}



