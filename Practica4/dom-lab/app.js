// ========================================
// PARTE A - Leer y actualizar contenido
// ========================================

// 1) Selección de elementos (herramientas DOM)
const titulo = document.querySelector("#titulo");
const nota = document.querySelector("#nota");
const imgNota = document.querySelector("#imgNota");
const idInterno = document.querySelector("#idInterno");

const btnCambiarTitulo = document.querySelector("#btnCambiarTitulo");
const btnToggleDestacado = document.querySelector("#btnToggleDestacado");
const btnCambiarImagen = document.querySelector("#btnCambiarImagen");

// 2) Leer contenido y atributos
idInterno.textContent = nota.dataset.id; // lee data-id
console.log("Título actual:", titulo.textContent);
console.log("Clase actual nota:", nota.className);

// 3) Actualizar contenido
btnCambiarTitulo.addEventListener("click", () => {
  titulo.textContent = "¡Noticias Actualizadas!";
});

// 4) Actualizar características (clases/atributos/estilos)
btnToggleDestacado.addEventListener("click", () => {
  nota.classList.toggle("destacada");
});

// 5) Cambiar atributo src (ejemplo real)
btnCambiarImagen.addEventListener("click", () => {
  const nueva =
    "https://upload.wikimedia.org/wikipedia/commons/4/43/The_Earth_seen_from_Apollo_17_with_transparent_background.png";
  imgNota.setAttribute("src", nueva);
});

// ========================================
// PARTE B - Agregar y eliminar elementos
// ========================================

const formAdd = document.querySelector("#formAdd");
const inpTitulo = document.querySelector("#inpTitulo");
const inpTag = document.querySelector("#inpTag");
const inpBuscar = document.querySelector("#inpBuscar");
const lista = document.querySelector("#lista");
const listaDestacadas = document.querySelector("#listaDestacadas");
const noticiasCount = document.querySelector("#noticiasCount");
const totalCount = document.querySelector("#totalCount");
const highlightedCount = document.querySelector("#highlightedCount");

// Almacenar noticias para persistencia
let noticias = [];

// ID único para cada noticia
let noticiasId = 0;

// Cargar noticias desde localStorage al iniciar
function cargarNoticiasDelStorage() {
  const stored = localStorage.getItem("noticias");
  if (stored) {
    try {
      noticias = JSON.parse(stored);
      // Renderizar las noticias guardadas
      noticias.forEach((noticia) => {
        renderizarItem(noticia);
      });
      // Actualizar el ID para la siguiente noticia
      if (noticias.length > 0) {
        noticiasId = Math.max(...noticias.map((n) => n.id)) + 1;
      }
      actualizarContador();
    } catch (error) {
      console.error("Error al cargar noticias:", error);
    }
  }
}

// Guardar noticias en localStorage
function guardarNoticiasEnStorage() {
  localStorage.setItem("noticias", JSON.stringify(noticias));
}

// Actualizar contador de noticias
function actualizarContador() {
  const visibles = document.querySelectorAll(".item:not(.oculto)").length;
  noticiasCount.textContent = visibles;
  totalCount.textContent = visibles;
}

// Función para obtener imagen aleatoria
function obtenerImagenAleatoria() {
  const imagenes = [
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1503803548695-659540f51ef1?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1439405326854-014607f694d7?w=400&h=300&fit=crop'
  ];
  return imagenes[Math.floor(Math.random() * imagenes.length)];
}


// Crear elemento de lista (agregar nodos)
function crearItem(titulo, tag) {
  const li = document.createElement("li");
  li.className = "item";
  li.dataset.id = noticiasId;

  // Imagen de la noticia
  const img = document.createElement("img");
  img.className = "item__image";
  img.alt = titulo;
  img.src = obtenerImagenAleatoria();

  // Contenedor de contenido
  const divContenido = document.createElement("div");
  divContenido.className = "item__content";

  // Badge de categoría
  const badge = document.createElement("span");
  badge.className = `item__badge ${tag.toLowerCase()}`;
  const badgeText = {
    'IMPORTANTE': '🌊 Acuática',
    'ANUNCIO': '🏐 Deportes',
    'RECOMENDADO': '🎉 Social'
  };
  badge.textContent = badgeText[tag] || tag;

  // Título
  const h3 = document.createElement("h3");
  h3.className = "item__title";
  h3.textContent = titulo;

  // Metadatos (fecha)
  const divMeta = document.createElement("div");
  divMeta.className = "item__meta";
  const spanFecha = document.createElement("span");
  spanFecha.textContent = `📅 ${new Date().toLocaleDateString("es-ES")}, ${new Date().toLocaleTimeString("es-ES", { hour: '2-digit', minute: '2-digit' })}`;
  divMeta.appendChild(spanFecha);

  // Acciones
  const divAcciones = document.createElement("div");
  divAcciones.className = "item__actions";

  const btnToggle = document.createElement("button");
  btnToggle.type = "button";
  btnToggle.dataset.action = "toggle";
  btnToggle.textContent = "✓ Destacar";

  const btnEditar = document.createElement("button");
  btnEditar.type = "button";
  btnEditar.dataset.action = "edit";
  btnEditar.textContent = "✏️ Editar";

  const btnDelete = document.createElement("button");
  btnDelete.type = "button";
  btnDelete.dataset.action = "delete";
  btnDelete.textContent = "🗑️ Eliminar";

  divAcciones.appendChild(btnToggle);
  divAcciones.appendChild(btnEditar);
  divAcciones.appendChild(btnDelete);

  // Armar estructura
  divContenido.appendChild(badge);
  divContenido.appendChild(h3);
  divContenido.appendChild(divMeta);
  divContenido.appendChild(divAcciones);

  li.appendChild(img);
  li.appendChild(divContenido);

  return li;
}

// Renderizar un item en la lista
function renderizarItem(noticia) {
  const item = crearItem(noticia.titulo, noticia.tag);
  item.dataset.id = noticia.id;
  
  if (noticia.destacada) {
    item.classList.add("destacada");
  }
  
  lista.prepend(item);
}

// Evento submit (agregar)
formAdd.addEventListener("submit", (e) => {
  e.preventDefault();

  const tituloVal = inpTitulo.value.trim();
  const tagVal = inpTag.value.trim();

  if (!tituloVal || !tagVal) {
    alert("Por favor completa todos los campos");
    return;
  }

  // Crear nueva noticia
  const noticia = {
    id: noticiasId++,
    titulo: tituloVal,
    tag: tagVal,
    fecha: new Date().toLocaleString("es-ES"),
    destacada: false,
  };

  // Agregar a array
  noticias.unshift(noticia);

  // Guardar en localStorage
  guardarNoticiasEnStorage();

  // Renderizar en DOM
  renderizarItem(noticia);

  // Actualizar contador
  actualizarContador();

  // Limpiar formulario
  formAdd.reset();
  inpTitulo.focus();
});

// Delegación de eventos (eliminar, toggle y editar)
lista.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const li = e.target.closest(".item");
  const action = btn.dataset.action;
  const itemId = parseInt(li.dataset.id);

  if (action === "delete") {
    li.remove(); // eliminar nodo del DOM

    // Eliminar del array
    noticias = noticias.filter((n) => n.id !== itemId);
    guardarNoticiasEnStorage();
    actualizarContador();
  }

  if (action === "toggle") {
    li.classList.toggle("destacada");

    // Actualizar en array
    const noticia = noticias.find((n) => n.id === itemId);
    if (noticia) {
      noticia.destacada = !noticia.destacada;
      guardarNoticiasEnStorage();
    }

    // Actualizar texto del botón
    btn.textContent = li.classList.contains("destacada")
      ? "✓ Quitar destacado"
      : "✓ Destacar";
  }

  if (action === "edit") {
    const noticia = noticias.find((n) => n.id === itemId);
    if (noticia) {
      const nuevoTitulo = prompt("Editar título:", noticia.titulo);
      if (nuevoTitulo && nuevoTitulo.trim()) {
        noticia.titulo = nuevoTitulo.trim();
        li.querySelector(".item__title").textContent = nuevoTitulo.trim();
        guardarNoticiasEnStorage();
      }
    }
  }
});

// ========================================
// PARTE C - Búsqueda local (filtrar lista)
// ========================================

inpBuscar.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase().trim();
  const items = document.querySelectorAll(".item");

  items.forEach((item) => {
    const titulo = item.querySelector(".item__title").textContent.toLowerCase();
    const badge = item.querySelector(".item__badge").textContent.toLowerCase();

    // Mostrar/ocultar según coincida con el término de búsqueda
    if (titulo.includes(searchTerm) || badge.includes(searchTerm) || searchTerm === "") {
      item.classList.remove("oculto");
    } else {
      item.classList.add("oculto");
    }
  });

  actualizarContador();
});

// Cargar noticias al iniciar la página
document.addEventListener("DOMContentLoaded", () => {
  cargarNoticiasDelStorage();
  console.log("==== PlayaActividades - Práctica 4 ====");
  console.log("✓ Parte A: Lectura y actualización de contenido");
  console.log("✓ Parte B: Agregar y eliminar elementos");
  console.log("✓ Parte C: Búsqueda local + localStorage");
});
