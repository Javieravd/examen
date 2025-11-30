// Data de Productos (Generada desde un arreglo JS - Requisito)
const productos = [
    { id: 1, nombre: "Reloj Temporal CR-3", precio: 1500, desc: "Reloj de pulsera con visualización de tiempo en 4 dimensiones. Acabado cromado retro.", img: "time_watch.jpg" },
    { id: 2, nombre: "Gafas de Visión Aumentada", precio: 850, desc: "Gafas estilo cyberpunk con filtro de realidad y HUD básico. Batería de 48h.", img: "augmented_glasses.jpg" },
    { id: 3, nombre: "Comunicador de Muñeca (M-2)", precio: 420, desc: "Sistema de comunicación bidireccional, estilo radio de los 80s, con alcance global.", img: "wrist_comm.jpg" },
    { id: 4, nombre: "Teclado Holográfico H-90", precio: 680, desc: "Proyector de teclado compacto. Tipeo satisfactorio con feedback táctil simulado.", img: "holographic_keyboard.jpg" }
    // Podrías añadir más productos si lo deseas
];

// --- Funciones de Carrito ---

// Inicializa o recupera el carrito de localStorage
const getCarrito = () => JSON.parse(localStorage.getItem('carrito')) || [];

// Guarda el carrito en localStorage
const saveCarrito = (carrito) => {
    localStorage.setItem('carrito', JSON.stringify(carrito));
};

// Actualiza el contador de ítems en la Navbar (Requisito)
const actualizarContadorCarrito = () => {
    const carrito = getCarrito();
    // Suma la cantidad total de productos (contando duplicados)
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);

    const badge = document.querySelector('#carritoContador');
    if (badge) {
        badge.textContent = totalItems;
        // Ocultar si está vacío para mejor UX
        badge.classList.toggle('d-none', totalItems === 0);
    }
};

// Lógica de agregar producto al carrito
const agregarProducto = (productoId) => {
    const carrito = getCarrito();
    const productoEncontrado = productos.find(p => p.id === parseInt(productoId));

    if (productoEncontrado) {
        const itemExistente = carrito.find(item => item.id === productoId);
        
        if (itemExistente) {
            itemExistente.cantidad += 1; // Si existe, aumenta la cantidad
        } else {
            carrito.push({ ...productoEncontrado, cantidad: 1 }); // Si no, agrega el nuevo ítem
        }

        saveCarrito(carrito);
        actualizarContadorCarrito();
        console.log(`Producto ${productoId} agregado. Total: ${carrito.length} ítems.`);
        
        // Alerta simple para feedback de UX
        alert(`"${productoEncontrado.nombre}" agregado al carrito.`);
    }
};

// --- Renderizado y Eventos ---

// Renderiza las cards de producto en index.html
const renderizarProductos = () => {
    const contenedor = document.querySelector('#productos-grid');
    if (!contenedor) return; // Solo ejecutar en index.html

    let htmlCards = '';
    productos.forEach(producto => {
        htmlCards += `
        <article class="col-12 col-md-6 col-lg-3 mb-4">
            <div class="card h-100 shadow-sm border-0">
                <img src="images/${producto.img}" class="card-img-top" alt="${producto.nombre}" style="height: 200px; object-fit: cover;">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${producto.nombre}</h5>
                    <p class="card-text text-success fw-bold">$${producto.precio.toLocaleString('es-CL')}</p>
                    <div class="mt-auto">
                        <a href="detalle.html?id=${producto.id}" class="btn btn-outline-secondary btn-sm me-2">Ver Más</a>
                        <button class="btn btn-primary btn-sm agregar-carrito" data-id="${producto.id}">
                            Agregar al Carrito
                        </button>
                    </div>
                </div>
            </div>
        </article>
        `;
    });
    contenedor.innerHTML = htmlCards;

    // Asignar eventos a los botones de "Agregar al Carrito"
    document.querySelectorAll('.agregar-carrito').forEach(button => {
        button.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            agregarProducto(id);
        });
    });
};

// Lógica de la página de Detalle
const cargarDetalleProducto = () => {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));

    if (isNaN(id)) return; // Si no hay ID, salir

    const producto = productos.find(p => p.id === id);

    if (producto) {
        document.querySelector('#detalle-imagen').src = `images/${producto.img}`;
        document.querySelector('#detalle-titulo').textContent = producto.nombre;
        document.querySelector('#detalle-precio').textContent = `$${producto.precio.toLocaleString('es-CL')}`;
        document.querySelector('#detalle-descripcion').textContent = producto.desc;

        // Asignar evento al botón "Agregar" de la página de detalle
        document.querySelector('#btn-agregar-detalle').addEventListener('click', () => {
             agregarProducto(producto.id);
        });
    }
};

// Lógica de la página de Carrito (Simulación)
const renderizarCarrito = () => {
    const carrito = getCarrito();
    const lista = document.querySelector('#carrito-lista');
    const totalElement = document.querySelector('#carrito-total');
    
    if (!lista || !totalElement) return;

    if (carrito.length === 0) {
        lista.innerHTML = '<p class="text-center text-muted">El carrito está vacío. ¡Explora nuestra tecnología!</p>';
        totalElement.textContent = '$0';
        return;
    }

    let htmlLista = '';
    let totalPagar = 0;
    
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        totalPagar += subtotal;
        
        htmlLista += `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <h6 class="mb-0">${item.nombre}</h6>
                    <small class="text-muted">Precio: $${item.precio.toLocaleString('es-CL')}</small>
                </div>
                <div class="d-flex align-items-center">
                    <span class="badge bg-secondary me-3">${item.cantidad} unidad(es)</span>
                    <span class="fw-bold">$${subtotal.toLocaleString('es-CL')}</span>
                </div>
            </li>
        `;
    });

    lista.innerHTML = `<ul class="list-group">${htmlLista}</ul>`;
    totalElement.textContent = `$${totalPagar.toLocaleString('es-CL')}`;
};


// Ejecución al cargar el DOM en todas las páginas
document.addEventListener('DOMContentLoaded', () => {
    // Esto se ejecuta en todas las páginas para mantener el contador actualizado
    actualizarContadorCarrito();
    
    // Ejecutar funciones específicas de cada página
    if (document.querySelector('#productos-grid')) {
        renderizarProductos();
    }
    if (document.querySelector('#detalle-producto-card')) {
        cargarDetalleProducto();
    }
     if (document.querySelector('#carrito-lista')) {
        renderizarCarrito();
    }
});