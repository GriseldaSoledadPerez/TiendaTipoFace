let productos = [];

// Traer API
fetch("https://devsapihub.com/api-fast-food")
  .then(res => res.json())
  .then(data => {
    productos = data;
    cargarCategorias();        
    mostrarProductos(productos); 
  });


// Cargar categorías SIN MAP / SIN SPREAD
function cargarCategorias() {
  const select = document.getElementById("filtro-categoria");
  let categorias = [];

  // saco categorías sin repetir
  for (let i = 0; i < productos.length; i++) {
    let cat = productos[i].category;

    if (!categorias.includes(cat)) {
      categorias.push(cat);
    }
  }

  // agrego al select
  for (let i = 0; i < categorias.length; i++) {
    let option = document.createElement("option");
    option.value = categorias[i];
    option.textContent = categorias[i];
    select.appendChild(option);
  }

  select.onchange = filtrarPorCategoriaSimple;
}


// Filtrar categoría 
function filtrarPorCategoriaSimple() {
  const categoria = document.getElementById("filtro-categoria").value;

  if (categoria === "todas") {
    mostrarProductos(productos);
    return;
  }

  let filtrados = [];

  for (let i = 0; i < productos.length; i++) {
    if (productos[i].category === categoria) {
      filtrados.push(productos[i]);
    }
  }

  mostrarProductos(filtrados);
}


// Mostrar productos
function mostrarProductos(lista) {
  const contenedor = document.getElementById("contenedorMenu");
  contenedor.innerHTML = "";

  for (let i = 0; i < lista.length; i++) {
    let p = lista[i];

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <p class="nombrePro">${p.name}</p>
      <p>$${p.price}</p>
    `;

    contenedor.appendChild(card);
  }
}
