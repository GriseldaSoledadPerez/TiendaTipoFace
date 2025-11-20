const contenedorGaleria = document.querySelector('#galeria');
const inputBuscador = document.querySelector('.buscador input[type="text"]'); 

let todosLosProductos = []; 

//Genero el html
function mostrarProductos(productosAMostrar) {
    let htmlContent = '';

    productosAMostrar.forEach(producto => {
        htmlContent += `
            <div class="imagenes"> 
                <img src="${producto.image}" alt="${producto.name}"> 
                <span>${producto.name}</span>
            </div>`;
    });
    
    contenedorGaleria.innerHTML = htmlContent;
}

//Cargo
fetch("https://devsapihub.com/api-fast-food")
.then(res => res.json())
.then(productosArray => {
    todosLosProductos = productosArray; 
    //Solo 3 productos
    mostrarProductos(todosLosProductos.slice(0, 3)); 
})
.catch(err => console.error("Error al cargar los datos:", err));


//Input
inputBuscador.addEventListener('input', (e) => {
    const textoBusqueda = e.target.value.toLowerCase();
    
    // Si el usuario borra todo, regresamos a mostrar los 3 productos iniciales
    if (textoBusqueda === '') {
        mostrarProductos(todosLosProductos.slice(0, 3)); 
        return; // Salimos de la función
    }

    let productosFiltrados = [];
    
    // Recorremos TODOS los productos
    for (const producto of todosLosProductos) {
        
        // Filtro de a 3 y sale
        if (productosFiltrados.length >= 3) {
            break; 
        }
        
        // Busqueda
        if (producto.name.toLowerCase().includes(textoBusqueda)) {
            
            productosFiltrados.push(producto); 
        }
    }
    
    // Actualizo la galería con el array que tendrá 3 o menos productos
    if (productosFiltrados.length === 0) {
        contenedorGaleria.innerHTML = '<p class="no-results">No se encontraron resultados.</p>';
    } else {
        mostrarProductos(productosFiltrados);
    }
});
