// ===== CONFIGURACIÓN =====
const NUMERO_WHATSAPP = "573171366565"; // WhatsApp del local (57 es el código de Colombia)
const PRODUCTOS_POR_PAGINA = 24;

// ===== DATOS =====
// Modelos de iPhone (desde el X) y Samsung (desde el A05). Se pueden agregar más.
const modelosIphone = [
  "iPhone X", "iPhone XR", "iPhone XS", "iPhone XS Max",
  "iPhone 11", "iPhone 11 Pro", "iPhone 11 Pro Max",
  "iPhone 12 mini", "iPhone 12 / 12 Pro", "iPhone 12 Pro Max",
  "iPhone 13 mini", "iPhone 13", "iPhone 13 Pro", "iPhone 13 Pro Max",
  "iPhone 14", "iPhone 14 Plus", "iPhone 14 Pro", "iPhone 14 Pro Max",
  "iPhone 15", "iPhone 15 Plus", "iPhone 15 Pro", "iPhone 15 Pro Max",
  "iPhone 16", "iPhone 16 Plus", "iPhone 16 Pro", "iPhone 16 Pro Max", "iPhone 16e",
  "iPhone 17", "iPhone Air", "iPhone 17 Pro", "iPhone 17 Pro Max"
];

const modelosSamsung = [
  "Galaxy A05", "Galaxy A05s", "Galaxy A06", "Galaxy A07",
  "Galaxy A15", "Galaxy A16", "Galaxy A17",
  "Galaxy A25", "Galaxy A26", "Galaxy A35", "Galaxy A36",
  "Galaxy A55", "Galaxy A56"
];

// Cada modelo tendrá una funda de cada una de estas (precios de ejemplo en COP).
// "imagen" es la foto de ese diseño: se guarda en la carpeta img/fundas/
const tiposFunda = [
  { tipo: "Con diseño", nombre: "Lovely star", precio: 25000, imagen: "img/fundas/lovely-star.jpg" },
  { tipo: "Con diseño", nombre: "Luna", precio: 25000, imagen: "img/fundas/luna.jpg" },
  { tipo: "Con diseño", nombre: "Lavanda", precio: 25000, imagen: "img/fundas/lavanda.jpg" },
  { tipo: "Lisas", nombre: "Negra", precio: 15000, imagen: "img/fundas/negra.jpg" },
  { tipo: "Lisas", nombre: "Azul", precio: 15000, imagen: "img/fundas/azul.jpg" },
  { tipo: "Transparentes", nombre: "Transparente", precio: 18000, imagen: "img/fundas/transparente.jpg" }
];

// Celulares y accesorios de ejemplo (precios inventados, cámbialos por los reales).
// Cada foto va en img/celulares/ o img/accesorios/ con el nombre que dice "imagen".
const otrosProductos = [
  { nombre: "iPhone 16 128 GB", categoria: "Celulares", marca: "Apple", tipo: "", precio: 3800000, imagen: "img/celulares/iphone-16-128gb.jpg" },
  { nombre: "iPhone 15 128 GB", categoria: "Celulares", marca: "Apple", tipo: "", precio: 3200000, imagen: "img/celulares/iphone-15-128gb.jpg" },
  { nombre: "Galaxy A16 128 GB", categoria: "Celulares", marca: "Samsung", tipo: "", precio: 750000, imagen: "img/celulares/galaxy-a16-128gb.jpg" },
  { nombre: "Galaxy A36 256 GB", categoria: "Celulares", marca: "Samsung", tipo: "", precio: 1500000, imagen: "img/celulares/galaxy-a36-256gb.jpg" },
  { nombre: "Bafle Bluetooth portátil", categoria: "Accesorios", marca: "General", tipo: "Bafles", precio: 90000, imagen: "img/accesorios/bafle-bluetooth.jpg" },
  { nombre: "Audífonos con cable", categoria: "Accesorios", marca: "General", tipo: "Audífonos", precio: 30000, imagen: "img/accesorios/audifonos-cable.jpg" },
  { nombre: "Audífonos inalámbricos", categoria: "Accesorios", marca: "General", tipo: "Audífonos", precio: 150000, imagen: "img/accesorios/audifonos-inalambricos.jpg" },
  { nombre: "Cargador original 20W", categoria: "Accesorios", marca: "General", tipo: "Cargadores", precio: 80000, imagen: "img/accesorios/cargador-20w.jpg" },
  { nombre: "Cubo de carga rápida", categoria: "Accesorios", marca: "General", tipo: "Cubos", precio: 45000, imagen: "img/accesorios/cubo-carga-rapida.jpg" },
  { nombre: "Micrófono de solapa", categoria: "Accesorios", marca: "General", tipo: "Micrófonos", precio: 35000, imagen: "img/accesorios/microfono-solapa.jpg" },
  { nombre: "Trípode para celular", categoria: "Accesorios", marca: "General", tipo: "Trípodes", precio: 40000, imagen: "img/accesorios/tripode-celular.jpg" },
  { nombre: "Aro de luz 10 pulgadas", categoria: "Accesorios", marca: "General", tipo: "Aros de luz", precio: 60000, imagen: "img/accesorios/aro-de-luz-10.jpg" }
];

// Si quieres una foto distinta para un producto en particular, agrégala aquí.
// La clave es "nombre|modelo". Ejemplo:
//   "Funda Luna|iPhone 15": "img/fundas/luna-iphone-15.jpg"
// Para celulares y accesorios el modelo va vacío: "Cargador original 20W|"
const imagenesEspeciales = {};

let productos = [];
let carrito = [];
let favoritos = [];
let productosVisibles = PRODUCTOS_POR_PAGINA;

// Construye la lista completa de productos: fundas por modelo + otros
function crearProductos() {
  let id = 1;
  const grupos = [
    { marca: "Apple", modelos: modelosIphone },
    { marca: "Samsung", modelos: modelosSamsung }
  ];

  for (let g = 0; g < grupos.length; g++) {
    for (let m = 0; m < grupos[g].modelos.length; m++) {
      for (let t = 0; t < tiposFunda.length; t++) {
        productos.push({
          id: id,
          nombre: "Funda " + tiposFunda[t].nombre,
          categoria: "Fundas",
          marca: grupos[g].marca,
          modelo: grupos[g].modelos[m],
          tipo: tiposFunda[t].tipo,
          precio: tiposFunda[t].precio,
          imagen: tiposFunda[t].imagen
        });
        id++;
      }
    }
  }

  for (let i = 0; i < otrosProductos.length; i++) {
    productos.push({
      id: id,
      nombre: otrosProductos[i].nombre,
      categoria: otrosProductos[i].categoria,
      marca: otrosProductos[i].marca,
      modelo: "",
      tipo: otrosProductos[i].tipo,
      precio: otrosProductos[i].precio,
      imagen: otrosProductos[i].imagen
    });
    id++;
  }
}

// ===== UTILIDADES =====
function formatearPrecio(valor) {
  return "$" + valor.toLocaleString("es-CO");
}

function buscarProducto(id) {
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].id === id) {
      return productos[i];
    }
  }
  return null;
}

// ===== FILTROS =====
// Muestra solo los filtros que corresponden a la categoría elegida
function mostrarGrupos() {
  const categoria = document.getElementById("filtroCategoria").value;
  document.getElementById("grupoFundas").hidden = categoria !== "Fundas";
  document.getElementById("grupoCelulares").hidden = categoria !== "Celulares";
  document.getElementById("grupoAccesorios").hidden = categoria !== "Accesorios";
}

// Llena el selector de modelos según la marca elegida (solo para fundas)
function llenarModelos() {
  const marca = document.getElementById("filtroMarcaFundas").value;
  let lista = [];
  if (marca === "Apple" || marca === "Todas") { lista = lista.concat(modelosIphone); }
  if (marca === "Samsung" || marca === "Todas") { lista = lista.concat(modelosSamsung); }

  let html = '<option value="Todos">Todos los modelos</option>';
  for (let i = 0; i < lista.length; i++) {
    html += '<option value="' + lista[i] + '">' + lista[i] + '</option>';
  }
  document.getElementById("filtroModelo").innerHTML = html;
}

function normalizarBusqueda(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function filtrarProductos() {
  const terminos = normalizarBusqueda(document.getElementById("buscarProductoTexto").value)
    .trim().split(/\s+/).filter(Boolean);
  const categoria = document.getElementById("filtroCategoria").value;
  const orden = document.getElementById("filtroOrden").value;
  const marcaFundas = document.getElementById("filtroMarcaFundas").value;
  const modelo = document.getElementById("filtroModelo").value;
  const tipoFunda = document.getElementById("filtroTipoFunda").value;
  const marcaCelulares = document.getElementById("filtroMarcaCelulares").value;
  const tipoAccesorio = document.getElementById("filtroTipoAccesorio").value;
  let resultado = [];

  for (let i = 0; i < productos.length; i++) {
    const p = productos[i];
    if (categoria !== "Todos" && p.categoria !== categoria) { continue; }

    // Cada categoría usa sus propios filtros
    if (categoria === "Fundas") {
      if (marcaFundas !== "Todas" && p.marca !== marcaFundas) { continue; }
      if (modelo !== "Todos" && p.modelo !== modelo) { continue; }
      if (tipoFunda !== "Todos" && p.tipo !== tipoFunda) { continue; }
    } else if (categoria === "Celulares") {
      if (marcaCelulares !== "Todos" && p.marca !== marcaCelulares) { continue; }
    } else if (categoria === "Accesorios") {
      if (tipoAccesorio !== "Todos" && p.tipo !== tipoAccesorio) { continue; }
    }
    const contenido = normalizarBusqueda([p.nombre, p.modelo, p.marca, p.categoria, p.tipo].join(" "));
    if (terminos.every(termino => contenido.includes(termino))) { resultado.push(p); }
  }

  if (orden === "menor") {
    resultado.sort(function(a, b) { return a.precio - b.precio; });
  } else if (orden === "mayor") {
    resultado.sort(function(a, b) { return b.precio - a.precio; });
  } else {
    // Más nuevo: los últimos productos agregados van primero
    resultado.sort(function(a, b) { return b.id - a.id; });
  }
  return resultado;
}

// ===== CATÁLOGO =====
// Devuelve la foto del producto: primero busca una foto especial y si no, usa la normal
function obtenerImagen(producto) {
  const clave = producto.nombre + "|" + producto.modelo;
  if (imagenesEspeciales[clave]) {
    return imagenesEspeciales[clave];
  }
  return producto.imagen;
}

function crearTarjeta(producto) {
  let html = '<article class="tarjeta">';
  html += '<div class="tarjeta-imagen">';
  html += '<span class="texto-respaldo">' + (producto.modelo !== "" ? producto.modelo : producto.nombre) + '</span>';
  html += '<img src="' + obtenerImagen(producto) + '" alt="' + producto.nombre + '" loading="lazy" onerror="this.remove()">';
  html += '</div>';
  const guardado = favoritos.includes(producto.id);
  html += '<button type="button" class="boton-favorito" data-favorito="' + producto.id
    + '" aria-label="Guardar en favoritos: ' + producto.nombre + '" aria-pressed="' + guardado
    + '">' + (guardado ? '♥' : '♡') + '</button>';
  html += '<div class="tarjeta-cuerpo">';
  html += '<span class="tarjeta-categoria">' + producto.categoria + '</span>';
  html += '<h3>' + producto.nombre + '</h3>';
  if (producto.modelo !== "") {
    html += '<span class="modelo">Para ' + producto.modelo + '</span>';
  }
  html += '<div class="precios">';
  html += '<strong>' + formatearPrecio(producto.precio) + '</strong>';
  html += '</div></div>';
  html += '<button class="boton-agregar" onclick="agregarAlCarrito(' + producto.id + ')">Agregar al carrito</button>';
  html += '</article>';
  return html;
}

function dibujarCatalogo() {
  const lista = filtrarProductos();
  const cantidad = Math.min(productosVisibles, lista.length);
  let html = "";

  for (let i = 0; i < cantidad; i++) {
    html += crearTarjeta(lista[i]);
  }
  if (lista.length === 0) {
    html = '<p class="vacio">No hay productos con estos filtros. Prueba con otro modelo o categoría.</p>';
  }

  document.getElementById("catalogo").innerHTML = html;
  document.getElementById("resumen").textContent = "Mostrando " + cantidad + " de " + lista.length + " productos";
  document.getElementById("botonVerMas").style.display = lista.length > cantidad ? "block" : "none";
}

// Cada vez que cambia un filtro se vuelve a la primera página
function aplicarFiltros() {
  productosVisibles = PRODUCTOS_POR_PAGINA;
  dibujarCatalogo();
}

// ===== CARRITO =====
function cargarCarrito() {
  try {
    const guardado = localStorage.getItem("carritoCasaDelCelular");
    const datos = guardado ? JSON.parse(guardado) : [];
    carrito = Array.isArray(datos) ? datos.filter(item =>
      item && buscarProducto(item.id) && Number.isSafeInteger(item.cantidad) && item.cantidad > 0) : [];
  } catch (error) {
    carrito = [];
  }
}

function guardarCarrito() {
  try {
    localStorage.setItem("carritoCasaDelCelular", JSON.stringify(carrito));
  } catch (error) {
    // Si el navegador no deja guardar, el carrito sigue funcionando en memoria
  }
}

function agregarAlCarrito(id) {
  for (let i = 0; i < carrito.length; i++) {
    if (carrito[i].id === id) {
      carrito[i].cantidad++;
      guardarCarrito();
      dibujarCarrito();
      return;
    }
  }
  carrito.push({ id: id, cantidad: 1 });
  guardarCarrito();
  dibujarCarrito();
}

function cambiarCantidad(id, cambio) {
  for (let i = 0; i < carrito.length; i++) {
    if (carrito[i].id === id) {
      carrito[i].cantidad += cambio;
      if (carrito[i].cantidad <= 0) {
        carrito.splice(i, 1);
      }
      break;
    }
  }
  guardarCarrito();
  dibujarCarrito();
}

function calcularTotal() {
  let total = 0;
  for (let i = 0; i < carrito.length; i++) {
    total += buscarProducto(carrito[i].id).precio * carrito[i].cantidad;
  }
  return total;
}

function dibujarCarrito() {
  let html = "";
  let unidades = 0;

  for (let i = 0; i < carrito.length; i++) {
    const p = buscarProducto(carrito[i].id);
    unidades += carrito[i].cantidad;
    html += '<div class="item-carrito">';
    html += '<p><strong>' + p.nombre + '</strong></p>';
    if (p.modelo !== "") { html += '<p class="modelo">Para ' + p.modelo + '</p>'; }
    html += '<p>' + formatearPrecio(p.precio * carrito[i].cantidad) + '</p>';
    html += '<div class="item-controles">';
    html += '<button onclick="cambiarCantidad(' + p.id + ', -1)" aria-label="Quitar una unidad">-</button>';
    html += '<span>' + carrito[i].cantidad + '</span>';
    html += '<button onclick="cambiarCantidad(' + p.id + ', 1)" aria-label="Agregar una unidad">+</button>';
    html += '</div></div>';
  }

  if (carrito.length === 0) {
    html = '<p>Tu carrito está vacío. Explora el catálogo para agregar productos.</p>';
  }

  document.getElementById("itemsCarrito").innerHTML = html;
  document.getElementById("totalCarrito").textContent = formatearPrecio(calcularTotal());
  document.getElementById("contadorCarrito").textContent = unidades;
}

// Arma el mensaje del pedido y abre WhatsApp con él
function enviarPedido() {
  if (carrito.length === 0) { return; }
  let texto = "Hola, quiero hacer este pedido:\n";
  for (let i = 0; i < carrito.length; i++) {
    const p = buscarProducto(carrito[i].id);
    texto += "- " + p.nombre;
    if (p.modelo !== "") { texto += " (" + p.modelo + ")"; }
    texto += " x" + carrito[i].cantidad + " = " + formatearPrecio(p.precio * carrito[i].cantidad) + "\n";
  }
  texto += "Total: " + formatearPrecio(calcularTotal());
  window.open("https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(texto), "_blank");
}

// ===== EVENTOS E INICIO =====
document.getElementById("filtroCategoria").addEventListener("change", function() {
  mostrarGrupos();
  aplicarFiltros();
});
document.getElementById("filtroMarcaFundas").addEventListener("change", function() {
  llenarModelos();
  aplicarFiltros();
});
document.getElementById("filtroModelo").addEventListener("change", aplicarFiltros);
document.getElementById("filtroTipoFunda").addEventListener("change", aplicarFiltros);
document.getElementById("filtroMarcaCelulares").addEventListener("change", aplicarFiltros);
document.getElementById("filtroTipoAccesorio").addEventListener("change", aplicarFiltros);
document.getElementById("filtroOrden").addEventListener("change", aplicarFiltros);

document.getElementById("botonVerMas").addEventListener("click", function() {
  productosVisibles += PRODUCTOS_POR_PAGINA;
  dibujarCatalogo();
});

const panelCarrito = document.getElementById("panelCarrito");
document.getElementById("botonCarrito").addEventListener("click", () => panelCarrito.showModal());
document.getElementById("cerrarCarrito").addEventListener("click", () => panelCarrito.close());

const campoBusqueda = document.getElementById("buscarProductoTexto");
campoBusqueda.addEventListener("input", aplicarFiltros);
document.querySelectorAll("[data-categoria]").forEach(boton => {
  boton.addEventListener("click", () => {
    campoBusqueda.value = "";
    document.getElementById("filtroCategoria").value = boton.dataset.categoria;
    document.getElementById("filtroMarcaFundas").value = "Todas";
    document.getElementById("filtroTipoFunda").value = "Todos";
    document.getElementById("filtroMarcaCelulares").value = "Todos";
    document.getElementById("filtroTipoAccesorio").value = boton.dataset.tipo || "Todos";
    llenarModelos();
    mostrarGrupos();
    aplicarFiltros();
    document.getElementById("tienda").scrollIntoView();
  });
});

function dibujarFavoritos() {
  const lista = favoritos.map(buscarProducto).filter(Boolean);
  document.getElementById("contadorFavoritos").textContent = lista.length;
  document.getElementById("favoritos").innerHTML = lista.length
    ? lista.map(crearTarjeta).join("")
    : '<p class="vacio">Guarda los productos que te gusten con el botón de corazón.</p>';
}

const vistaFavoritos = document.getElementById("vistaFavoritos");
const botonFavoritos = document.getElementById("botonFavoritos");
botonFavoritos.addEventListener("click", () => {
  vistaFavoritos.hidden = !vistaFavoritos.hidden;
  botonFavoritos.setAttribute("aria-expanded", String(!vistaFavoritos.hidden));
  if (!vistaFavoritos.hidden) { document.getElementById("tituloFavoritos").focus(); }
});

document.querySelectorAll("#catalogo, #favoritos").forEach(contenedor => {
  contenedor.addEventListener("click", evento => {
    const boton = evento.target.closest("[data-favorito]");
    if (!boton) { return; }
    const id = Number(boton.dataset.favorito);
    const agregar = !favoritos.includes(id);
    favoritos = agregar ? [...favoritos, id] : favoritos.filter(favorito => favorito !== id);
    try {
      localStorage.setItem("favoritosCasaDelCelular", JSON.stringify(favoritos));
    } catch {
      // Los favoritos siguen disponibles durante la sesión.
    }
    const botonCatalogo = document.querySelector('#catalogo [data-favorito="' + id + '"]');
    if (botonCatalogo) {
      botonCatalogo.setAttribute("aria-pressed", String(agregar));
      botonCatalogo.textContent = agregar ? "♥" : "♡";
    }
    dibujarFavoritos();
    if (contenedor.id === "favoritos") { document.getElementById("tituloFavoritos").focus(); }
  });
});

document.getElementById("botonVaciar").addEventListener("click", function() {
  carrito = [];
  guardarCarrito();
  dibujarCarrito();
});
document.getElementById("botonPedido").addEventListener("click", enviarPedido);

crearProductos();
try {
  const guardados = JSON.parse(localStorage.getItem("favoritosCasaDelCelular"));
  if (Array.isArray(guardados)) { favoritos = [...new Set(guardados)].filter(buscarProducto); }
} catch {
  favoritos = [];
}
dibujarFavoritos();
cargarCarrito();
mostrarGrupos();
llenarModelos();
dibujarCatalogo();
dibujarCarrito();
