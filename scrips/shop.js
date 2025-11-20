document.addEventListener("DOMContentLoaded", () => {
    // Al cargar la página, cargamos los productos desde la API
    fetch('https://devsapihub.com/api-fast-food')
        .then(response => response.json())
        .then(data => {
            const contenedor = document.querySelector("#productos-container");
            contenedor.innerHTML = "";

            data.forEach(producto => {
                const productoCard = `
                    <div class="card">
                        <img src="${producto.image}" alt="${producto.name}">
                        <span>
                            <p class="nombreprod">${producto.name}</p>
                            <p>$${producto.price}</p>
                            <div class="botonesCarrito">
                                <button class="botonAgregar" onclick="agregarAlCarrito(${producto.id}, '${producto.name}', ${producto.price})">
                                    Agregar
                                </button>
                                <button class="botonRemover" onclick="removerDelCarrito(${producto.id})">
                                    Remover
                                </button>
                            </div>
                        </span>
                    </div>
                `;
                contenedor.innerHTML += productoCard;
            });
        })
        .catch(error => {
            document.querySelector("#productos-container").innerHTML =
                `<p style="color:red;">Error al cargar productos. Intente más tarde.</p>`;
        });

    actualizarContadorCarrito();
});



// AGREGAR AL CARRITO

function agregarAlCarrito(id, titulo, precio) {
    let carrito = JSON.parse(localStorage.getItem("carrito"));

    if (!carrito) carrito = [];

    const productoExistente = carrito.find(item => item.id === id);

    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        carrito.push({ id, titulo, precio, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContadorCarrito();

    alert(`"${titulo}" agregado al carrito.`);
}



//  REMOVER DEL CARRITO

function removerDelCarrito(id) {
    let carrito = JSON.parse(localStorage.getItem("carrito"));

    if (!carrito) carrito = [];

    const productoExistente = carrito.find(item => item.id === id);

    if (productoExistente) {
        if (productoExistente.cantidad > 1) {
            productoExistente.cantidad -= 1;
        } else {
            carrito = carrito.filter(item => item.id !== id);
        }

        localStorage.setItem("carrito", JSON.stringify(carrito));
        actualizarContadorCarrito();

        alert("Producto removido del carrito.");
    } else {
        alert("Ese producto no está en el carrito.");
    }
}


//Actualiza contador
function actualizarContadorCarrito() {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    
    const totalProductos = carrito.reduce((acc, item) => acc + item.cantidad, 0);

    document.querySelector("#contador-carrito").textContent =
        `Carrito: ${totalProductos}`;
}
